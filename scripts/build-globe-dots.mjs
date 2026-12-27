// Rebuilds public/globe-dots.bin, the dot positions used by components/HeroGlobe.tsx.
// Run: npm i --no-save world-atlas topojson-client && node scripts/build-globe-dots.mjs
//
// Each dot is four little-endian uint16 values: its lon/lat inside Bangladesh
// (scaled to the 88-93E, 20-27N box) and its lon/lat on the world map.
// Borders come from Natural Earth (public domain).
import { readFileSync, writeFileSync } from "node:fs";
import { feature } from "topojson-client";

const COUNT = 6400;
const BOX = { lon: 88, lat: 20, w: 5, h: 7 };
const VIEW = { lon: 15, lat: 48 };
const DHAKA = [90.41, 23.81];
const rad = Math.PI / 180;

let seed = 7;
const random = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const load = (name) =>
  JSON.parse(readFileSync(new URL(`../node_modules/world-atlas/${name}`, import.meta.url)));

const polygonsOf = (geometry) =>
  geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;

const contains = (polygons, x, y) =>
  polygons.some((rings) => {
    let inside = false;
    for (const ring of rings) {
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [xi, yi] = ring[i];
        const [xj, yj] = ring[j];
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
      }
    }
    return inside;
  });

const countries = load("countries-10m.json");
const bangladesh = polygonsOf(
  feature(
    countries,
    countries.objects.countries.geometries.find((g) => g.id === "050"),
  ).geometry,
);
const landTopo = load("land-110m.json");
const landFeature = feature(landTopo, landTopo.objects.land);
const land = (landFeature.features ?? [landFeature]).flatMap((f) => polygonsOf(f.geometry));

function bangladeshDots() {
  const squash = Math.cos(23.7 * rad);
  const dots = [];
  let gap = 0.06;
  let misses = 0;
  while (dots.length < COUNT) {
    const lon = BOX.lon + random() * BOX.w;
    const lat = BOX.lat + random() * BOX.h;
    if (!contains(bangladesh, lon, lat)) continue;
    if (dots.some(([a, b]) => Math.hypot((a - lon) * squash, b - lat) < gap)) {
      if (++misses > 3000) {
        gap *= 0.96;
        misses = 0;
      }
      continue;
    }
    dots.push([lon, lat]);
  }
  return dots;
}

function worldDots() {
  const sphere = (total) => {
    const dots = [];
    for (let i = 0; i < total; i++) {
      const lat = Math.asin(1 - (2 * (i + 0.5)) / total) / rad + (random() - 0.5) * 0.9;
      const lon = ((i * 137.50776 + (random() - 0.5) * 0.9) % 360) - 180;
      if (contains(land, lon, lat)) dots.push([lon, lat]);
    }
    return dots;
  };
  let total = COUNT * 3.4;
  let dots = sphere(Math.round(total));
  while (dots.length < COUNT) dots = sphere(Math.round((total *= 1.02)));
  while (dots.length > COUNT) dots.splice(Math.floor(random() * dots.length), 1);
  return dots;
}

// Pair dots that sit in roughly the same part of the picture, so the map
// unfolds into the globe instead of scattering.
function byScreenPosition(dots, project) {
  const columns = 40;
  const size = COUNT / columns;
  const placed = dots.map((d) => ({ d, p: project(d) })).sort((a, b) => a.p[0] - b.p[0]);
  return Array.from({ length: columns }, (_, c) =>
    placed.slice(c * size, (c + 1) * size).sort((a, b) => a.p[1] - b.p[1]),
  )
    .flat()
    .map((o) => o.d);
}

const from = byScreenPosition(bangladeshDots(), (d) => d);
const to = byScreenPosition(worldDots(), ([lon, lat]) => {
  const l = (lon - VIEW.lon) * rad;
  const p = lat * rad;
  return [
    Math.cos(p) * Math.sin(l),
    Math.sin(p) * Math.cos(VIEW.lat * rad) - Math.cos(p) * Math.sin(VIEW.lat * rad) * Math.cos(l),
  ];
});

const out = Buffer.alloc(COUNT * 8);
const unit = (v) => Math.round(Math.min(1, Math.max(0, v)) * 65535);
from.forEach(([lon, lat], i) => {
  out.writeUInt16LE(unit((lon - BOX.lon) / BOX.w), i * 8);
  out.writeUInt16LE(unit((lat - BOX.lat) / BOX.h), i * 8 + 2);
  out.writeUInt16LE(unit((to[i][0] + 180) / 360), i * 8 + 4);
  out.writeUInt16LE(unit((to[i][1] + 90) / 180), i * 8 + 6);
});
if (!contains(bangladesh, ...DHAKA)) throw new Error("Bangladesh outline looks wrong");
writeFileSync(new URL("../public/globe-dots.bin", import.meta.url), out);
console.log(`${COUNT} dots, ${out.length} bytes`);
