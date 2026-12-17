"use client";

import { useEffect, useState } from "react";

/**
 * A contour line down the left gutter that draws itself as you descend.
 * Decorative, so it is hidden from assistive tech and from reduced-motion users.
 */
export default function ContourProgress() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setVisible(true);

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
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

  const path =
    "M20 0 C27 55 13 95 21 150 C29 205 12 245 19 300 C26 355 14 395 22 450 C30 505 12 545 20 600 C28 655 14 695 21 750 C28 805 15 845 20 900";

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-full w-10 lg:block"
    >
      <svg
        viewBox="0 0 40 900"
        preserveAspectRatio="none"
        className="h-full w-full"
        fill="none"
      >
        <defs>
          <clipPath id="contour-progress-clip">
            <rect x="0" y="0" width="40" height={progress * 900} />
          </clipPath>
        </defs>
        <path d={path} stroke="var(--line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path
          d={path}
          stroke="var(--ember)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          opacity={0.8}
          clipPath="url(#contour-progress-clip)"
        />
      </svg>
    </div>
  );
}
