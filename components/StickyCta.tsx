"use client";

import { useEffect, useState } from "react";

export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const ids = ["hero", "audit", "book", "contact"];
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        setShow(visible.size === 0);
      },
      { threshold: 0.05 },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return (
    <a href="#audit" className={`sticky-cta${show ? " is-on" : ""}`} tabIndex={show ? 0 : -1}>
      Get a free website audit
    </a>
  );
}
