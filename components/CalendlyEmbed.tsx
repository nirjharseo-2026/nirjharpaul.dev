"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

const SCRIPT = "https://assets.calendly.com/assets/external/widget.js";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void;
    };
  }
}

export default function CalendlyEmbed() {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"waiting" | "loading" | "ready" | "failed">("waiting");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const url = `${site.calendly}?hide_gdpr_banner=1&background_color=ffffff&text_color=16171a&primary_color=c9940a`;

    const start = () => {
      setState("loading");
      const init = () => {
        if (!window.Calendly) return setState("failed");
        el.innerHTML = "";
        window.Calendly.initInlineWidget({ url, parentElement: el });
        setState("ready");
      };
      if (window.Calendly) return init();
      const s = document.createElement("script");
      s.src = SCRIPT;
      s.async = true;
      s.onload = init;
      s.onerror = () => setState("failed");
      document.body.appendChild(s);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          start();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="calendly-shell">
      <div ref={box} className="calendly-box" aria-busy={state === "loading"} />
      {state !== "ready" && (
        <div className="calendly-fallback">
          <p>{state === "failed" ? "The calendar didn't load here." : "Loading the calendar..."}</p>
          <a className="btn btn-primary" href={site.calendly} target="_blank" rel="noopener">
            Open my calendar on Calendly
          </a>
        </div>
      )}
    </div>
  );
}
