"use client";

import { useEffect, useState } from "react";

const TOP = 2410;
const DROP = 1120;

/** A quiet altimeter: the page is a descent. Decorative only. */
export default function Altitude() {
  const [alt, setAlt] = useState(TOP);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setAlt(Math.round((TOP - progress * DROP) / 5) * 5);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-5 right-5 z-30 hidden select-none items-baseline gap-2 md:flex"
    >
      <span className="t-mono text-muted">ALT</span>
      <span className="t-mono tabular-nums text-text">{alt.toLocaleString("en-US")} m</span>
    </div>
  );
}
