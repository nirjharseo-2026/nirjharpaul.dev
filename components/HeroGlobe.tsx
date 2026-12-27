"use client";

import { useEffect, useRef } from "react";

type LonLat = [number, number];
type Point = { x: number; y: number; z: number };

const RAD = Math.PI / 180;
const DHAKA: LonLat = [90.41, 23.81];
const VIEW = { lon: 15, lat: 48 };

// Second value bends the route left or right on the way to Dhaka.
const ROUTES: [LonLat, number][] = [
  [[88.46, 26.33], 0.16],
  [[89.25, 25.75], 0.14],
  [[88.6, 24.37], 0.12],
  [[91.87, 24.9], -0.14],
  [[89.21, 23.17], -0.16],
  [[89.56, 22.82], -0.14],
  [[90.35, 22.7], -0.12],
  [[91.18, 23.46], 0.1],
  [[91.8, 22.35], 0.1],
  [[91.98, 21.44], -0.1],
];

const CITIES: { at: LonLat; label?: string; side?: "left" | "right" }[] = [
  { at: [-0.12, 51.5], label: "UK", side: "left" },
  { at: [-74, 40.7], label: "US", side: "right" },
  { at: [-79.4, 43.7] },
  { at: [-123.1, 49.3], label: "Canada", side: "right" },
  { at: [-87.6, 41.9] },
];

const DOT_COLORS = [
  [0xd9, 0xd5, 0xcb],
  [0xa7, 0xac, 0xb3],
  [0x6f, 0x75, 0x7d],
];
const ACCENT = "#f2c230";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

const toVector = ([lon, lat]: LonLat) => {
  const l = lon * RAD;
  const p = lat * RAD;
  return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)];
};

const mercator = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * RAD) / 2));
const MAP = { left: 88.01, right: 92.67, top: mercator(26.63), bottom: mercator(20.6) };
const MAP_HEIGHT = MAP.top - MAP.bottom;
const MAP_ASPECT = ((MAP.right - MAP.left) * RAD) / MAP_HEIGHT;

// Position on the flat map, in units of map height from its centre.
const toMap = ([lon, lat]: LonLat): [number, number] => [
  ((lon - MAP.left) / (MAP.right - MAP.left) - 0.5) * MAP_ASPECT,
  (MAP.top - mercator(lat)) / MAP_HEIGHT - 0.5,
];

function buildRoute([from, bend]: [LonLat, number]) {
  const [ax, ay] = toMap(from);
  const [bx, by] = toMap(DHAKA);
  const cx = (ax + bx) / 2 - (by - ay) * bend;
  const cy = (ay + by) / 2 + (bx - ax) * bend;
  return Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    const u = 1 - t;
    return [u * u * ax + 2 * u * t * cx + t * t * bx, u * u * ay + 2 * u * t * cy + t * t * by];
  });
}

function buildArc(to: LonLat) {
  const a = toVector(DHAKA);
  const b = toVector(to);
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  return Array.from({ length: 61 }, (_, i) => {
    const t = i / 60;
    const ka = Math.sin((1 - t) * angle) / Math.sin(angle);
    const kb = Math.sin(t * angle) / Math.sin(angle);
    const lift = 1 + Math.sin(Math.PI * t) * angle * 0.13;
    return a.map((v, k) => (v * ka + b[k] * kb) * lift);
  });
}

function decodeDots(buffer: ArrayBuffer) {
  const raw = new DataView(buffer);
  const count = buffer.byteLength / 8;
  const [hubX, hubY] = toMap(DHAKA);
  const map = new Float32Array(count * 2);
  const globe = new Float32Array(count * 3);
  const delay = new Float32Array(count);
  const tone = new Uint8Array(count);
  for (let i = 0; i < count; i++) {
    const at = (k: number) => raw.getUint16(i * 8 + k * 2, true) / 65535;
    const [x, y] = toMap([88 + at(0) * 5, 20 + at(1) * 7]);
    map[i * 2] = x;
    map[i * 2 + 1] = y;
    globe.set(toVector([at(2) * 360 - 180, at(3) * 180 - 90]), i * 3);
    const noise = ((i * 7919) % 1009) / 1009;
    // Dots furthest from Dhaka lift off first.
    delay[i] = clamp01(1 - Math.hypot(x - hubX, y - hubY) / 0.65) * 0.75 + noise * 0.25;
    tone[i] = noise < 0.5 ? 0 : noise < 0.82 ? 1 : 2;
  }
  return { count, map, globe, delay, tone };
}

const PHASES = 4;

// Antialiased dot shapes, one per quarter-pixel offset, as coverage from 0 to 1.
function dotStamps(diameter: number) {
  const width = Math.ceil(diameter) + 2;
  const stamps: Float32Array[] = [];
  for (let py = 0; py < PHASES; py++) {
    for (let px = 0; px < PHASES; px++) {
      const stamp = new Float32Array(width * width);
      const cx = width / 2 + px / PHASES;
      const cy = width / 2 + py / PHASES;
      for (let i = 0; i < stamp.length; i++) {
        const distance = Math.hypot((i % width) + 0.5 - cx, Math.floor(i / width) + 0.5 - cy);
        stamp[i] = clamp01(diameter / 2 - distance + 0.5);
      }
      stamps.push(stamp);
    }
  }
  return { width, stamps };
}

export default function HeroGlobe() {
  const track = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pulseCanvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const trackEl = track.current;
    const el = canvas.current;
    const pulseEl = pulseCanvas.current;
    const discEl = disc.current;
    const ctx = el?.getContext("2d");
    const pulseCtx = pulseEl?.getContext("2d");
    if (!trackEl || !el || !pulseEl || !discEl || !ctx || !pulseCtx) return;

    let cancelled = false;
    const cleanups: (() => void)[] = [];

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }, buffer] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        fetch("/globe-dots.bin").then((r) => {
          if (!r.ok) throw new Error(`globe-dots.bin: ${r.status}`);
          return r.arrayBuffer();
        }),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const dots = decodeDots(buffer);
      const routes = ROUTES.map(buildRoute);
      const arcs = CITIES.map((c) => buildArc(c.at));
      const cityVectors = CITIES.map((c) => toVector(c.at));
      const hubVector = toVector(DHAKA);
      const hubMap = toMap(DHAKA);
      const font = getComputedStyle(document.documentElement).getPropertyValue("--head");
      const state = { intro: 0, morph: 0 };

      let size = 0;
      let scale = 1;
      let image: ImageData;
      let pixels: Uint32Array;
      let stamp = dotStamps(2);
      let paths: { points: (Point | null)[]; length: number }[] = [];
      let hub: Point = { x: 0, y: 0, z: 1 };
      let drawn = "";

      const resize = () => {
        size = el.clientWidth;
        scale = Math.min(window.devicePixelRatio || 1, 2);
        const px = Math.max(1, Math.round(size * scale));
        el.width = el.height = pulseEl.width = pulseEl.height = px;
        image = ctx.createImageData(px, px);
        pixels = new Uint32Array(image.data.buffer);
        stamp = dotStamps(Math.max(1.5, size / 215) * scale);
        drawn = "";
      };

      const line = (
        c: CanvasRenderingContext2D,
        points: (Point | null)[],
        from: number,
        to: number,
      ) => {
        const last = points.length - 1;
        const at = (u: number) => {
          const i = Math.min(last - 1, Math.floor(u * last));
          const a = points[i];
          const b = points[i + 1];
          if (!a || !b) return null;
          const f = u * last - i;
          return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
        };
        c.beginPath();
        let drawing = false;
        const steps = Math.max(2, Math.ceil((to - from) * last));
        for (let s = 0; s <= steps; s++) {
          const p = at(from + ((to - from) * s) / steps);
          if (p) {
            if (drawing) c.lineTo(p.x, p.y);
            else c.moveTo(p.x, p.y);
          }
          drawing = Boolean(p);
        }
        c.stroke();
      };

      const fades = () => ({
        map: clamp01(1 - state.morph / 0.18) * clamp01((state.intro - 0.7) / 0.3),
        globe: clamp01((state.morph - 0.7) / 0.3),
      });

      // The dots, routes and labels. Costly, so it only runs when they change.
      const drawScene = () => {
        const { morph, intro } = state;
        const key = `${morph.toFixed(4)} ${intro.toFixed(3)}`;
        if (key === drawn) return;
        drawn = key;

        const mid = size / 2;
        const mapHeight = size * 0.97;
        const radius = size * 0.43;
        const spin = (VIEW.lon + (1 - morph) * 50) * RAD;
        const cosL = Math.cos(spin);
        const sinL = Math.sin(spin);
        const cosP = Math.cos(VIEW.lat * RAD);
        const sinP = Math.sin(VIEW.lat * RAD);
        const project = (v: number[]): Point => {
          const depth = v[0] * sinL + v[2] * cosL;
          return {
            x: mid + (v[0] * cosL - v[2] * sinL) * radius,
            y: mid - (v[1] * cosP - depth * sinP) * radius,
            z: v[1] * sinP + depth * cosP,
          };
        };
        const onMap = (p: number[]): Point => ({
          x: mid + p[0] * mapHeight,
          y: mid + p[1] * mapHeight,
          z: 1,
        });
        const onGlobe = (v: number[]): Point | null => {
          const p = project(v);
          return p.z < 0 && Math.hypot(p.x - mid, p.y - mid) < radius ? null : p;
        };
        const fade = fades();
        discEl.style.opacity = String(fade.globe);

        pixels.fill(0);
        const bytes = image.data;
        const width = image.width;
        const { width: box, stamps } = stamp;
        const { map, globe, delay, tone } = dots;
        for (let i = 0; i < dots.count; i++) {
          const appear = clamp01(intro * 1.7 - (1 - delay[i]) * 0.7);
          if (appear === 0) continue;
          const t = ease(clamp01(morph * 1.5 - delay[i] * 0.5));
          let x = mid + map[i * 2] * mapHeight;
          let y = mid + map[i * 2 + 1] * mapHeight;
          let alpha = appear;
          if (t > 0) {
            const vx = globe[i * 3];
            const vy = globe[i * 3 + 1];
            const vz = globe[i * 3 + 2];
            const depth = vx * sinL + vz * cosL;
            const z = vy * sinP + depth * cosP;
            const dx = mid + (vx * cosL - vz * sinL) * radius - x;
            const dy = mid - (vy * cosP - depth * sinP) * radius - y;
            const curl = Math.sin(Math.PI * t) * 0.28;
            x += dx * t - dy * curl;
            y += dy * t + dx * curl;
            const shade = z < 0 ? 0.1 : 0.45 + 0.55 * Math.min(1, z * 1.8);
            alpha *= 1 + (shade - 1) * t;
          }
          const left = x * scale - box / 2;
          const top = y * scale - box / 2;
          const px = Math.floor(left);
          const py = Math.floor(top);
          if (px < 0 || py < 0 || px + box > width || py + box > width) continue;
          const mask =
            stamps[
              Math.floor((top - py) * PHASES) * PHASES + Math.floor((left - px) * PHASES)
            ];
          const color = DOT_COLORS[tone[i]];
          const strength = alpha * 255;
          for (let k = 0; k < mask.length; k++) {
            if (mask[k] === 0) continue;
            const at = ((py + Math.floor(k / box)) * width + px + (k % box)) * 4;
            const a = mask[k] * strength;
            if (a <= bytes[at + 3]) continue;
            bytes[at] = color[0];
            bytes[at + 1] = color[1];
            bytes[at + 2] = color[2];
            bytes[at + 3] = a;
          }
        }
        ctx.putImageData(image, 0, 0);

        const visible =
          fade.map > 0
            ? routes.map((r) => r.map(onMap))
            : fade.globe > 0
              ? arcs.map((a) => a.map(onGlobe))
              : [];
        paths = visible.map((points) => ({
          points,
          length: points.reduce((sum, p, i) => {
            const q = points[i - 1];
            return p && q ? sum + Math.hypot(p.x - q.x, p.y - q.y) : sum;
          }, 0),
        }));
        hub = fade.globe > 0 ? project(hubVector) : onMap(hubMap);

        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        ctx.strokeStyle = ACCENT;
        ctx.lineCap = "round";
        ctx.lineWidth = 1;
        ctx.globalAlpha = Math.max(fade.map, fade.globe) * 0.55;
        ctx.setLineDash([0.5, 3.5]);
        paths.forEach((p) => line(ctx, p.points, 0, 1));
        ctx.setLineDash([]);

        if (fade.globe > 0) {
          ctx.globalAlpha = fade.globe;
          ctx.font = `700 ${Math.max(13, size / 34)}px ${font}`;
          ctx.textBaseline = "middle";
          ctx.lineJoin = "round";
          ctx.lineWidth = 5;
          ctx.strokeStyle = "#17191c";
          CITIES.forEach((c, i) => {
            const p = project(cityVectors[i]);
            ctx.fillStyle = ACCENT;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fill();
            if (!c.label) return;
            const x = p.x + (c.side === "left" ? -10 : 10);
            const y = p.y + (c.label === "US" ? 14 : 0);
            ctx.textAlign = c.side === "left" ? "right" : "left";
            ctx.strokeText(c.label, x, y);
            ctx.fillStyle = "#ffffff";
            ctx.fillText(c.label, x, y);
          });
        }
        ctx.globalAlpha = 1;
      };

      // The moving dashes sit on their own canvas, so they never redraw the dots.
      const drawPulses = (time: number) => {
        const fade = fades();
        const alpha = Math.max(fade.map, fade.globe);
        const c = pulseCtx;
        c.setTransform(scale, 0, 0, scale, 0, 0);
        c.clearRect(0, 0, size, size);
        if (alpha === 0) return;

        const pace = fade.globe > 0 ? 0.154 : 0.22;
        c.strokeStyle = c.fillStyle = ACCENT;
        c.lineCap = "round";
        c.lineWidth = Math.max(3, size / 105);
        c.globalAlpha = alpha;
        paths.forEach(({ points, length }, i) => {
          const dash = Math.min(0.3, (size * 0.02) / Math.max(1, length));
          const pulses = length > size * 0.2 ? 2 : 1;
          for (let k = 0; k < pulses; k++) {
            const u = ((time * pace + i * 0.37 + k / pulses) % 1) * (1 - dash);
            line(c, points, u, u + dash);
          }
        });

        const ring = (time * 0.6) % 1;
        c.beginPath();
        c.arc(hub.x, hub.y, 5, 0, Math.PI * 2);
        c.fill();
        c.lineWidth = 1.5;
        c.globalAlpha = alpha * (1 - ring);
        c.beginPath();
        c.arc(hub.x, hub.y, 5 + ring * 14, 0, Math.PI * 2);
        c.stroke();
        c.globalAlpha = 1;
      };

      resize();

      const cards = trackEl.querySelectorAll<HTMLElement>(".globe-card");
      const media = gsap.matchMedia();
      cleanups.push(() => media.revert());

      media.add("(prefers-reduced-motion: reduce)", () => {
        state.intro = 1;
        state.morph = 0;
        gsap.set(cards[0], { autoAlpha: 1 });
        drawScene();
        drawPulses(0.4);
        const ro = new ResizeObserver(() => {
          resize();
          drawScene();
          drawPulses(0.4);
        });
        ro.observe(el);
        return () => ro.disconnect();
      });

      media.add(
        {
          pinned: "(min-width: 961px) and (min-height: 560px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { pinned, motion } = context.conditions as { pinned: boolean; motion: boolean };
          if (!motion) return;

          gsap.to(state, { intro: 1, duration: 1.6, ease: "power2.out" });
          gsap.fromTo(
            cards[0],
            { autoAlpha: 0, y: 10 },
            { autoAlpha: 1, y: 0, duration: 0.5, delay: 1.1 },
          );

          const stage = trackEl.closest(".hero-stage");
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: pinned
                ? { trigger: stage, start: 0, end: "bottom bottom", scrub: 0.25 }
                : { trigger: trackEl, start: "clamp(top 45%)", end: "bottom 72%", scrub: 0.25 },
            })
            .fromTo(state, { morph: 0 }, { morph: 1, duration: 0.8 }, 0)
            .fromTo(
              cards[0].firstElementChild,
              { opacity: 1 },
              { opacity: 0, duration: 0.12, immediateRender: false },
              0.02,
            )
            .fromTo(cards[1], { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.7)
            .to({}, { duration: 0.18 });

          let onScreen = false;
          let lastPulse = 0;
          const tick = (time: number) => {
            if (!onScreen) return;
            drawScene();
            if (time - lastPulse < 1 / 32) return;
            lastPulse = time;
            drawPulses(time);
          };
          gsap.ticker.add(tick);
          const io = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
          });
          io.observe(el);
          const ro = new ResizeObserver(resize);
          ro.observe(el);
          return () => {
            gsap.ticker.remove(tick);
            io.disconnect();
            ro.disconnect();
          };
        },
      );
    };

    start().catch((error) => console.error("Hero globe did not load", error));

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="globe-track" ref={track}>
      <div className="globe">
        <div className="globe-disc" ref={disc} />
        <canvas
          ref={canvas}
          role="img"
          aria-label="Dotted map of Bangladesh that turns into a globe, with lines running from Dhaka to the UK, the US and Canada"
        />
        <canvas className="globe-pulses" ref={pulseCanvas} aria-hidden="true" />
        <div className="globe-card globe-card-map">
          <p>
            <strong>Nirjhar Paul</strong>
            Based in Bangladesh
          </p>
        </div>
        <div className="globe-card globe-card-world">
          <p>
            <strong>Working with clients</strong>
            in the US, Canada and the UK
          </p>
        </div>
      </div>
    </div>
  );
}
