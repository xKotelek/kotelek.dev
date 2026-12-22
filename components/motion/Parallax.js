"use client";
import { useEffect, useRef } from "react";
import { easeInOut } from "motion/react";

export default function Parallax({ children, className = "", distance = 80, fade = false, range = 700 }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || CSS.supports?.("animation-timeline: scroll()")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = -1;
    const paint = () => {
      frame = 0;
      const t = Math.min(1, Math.max(0, window.scrollY / range));
      if (t === last) return;
      last = t;
      node.style.transform = `translate3d(0, ${(-distance * easeInOut(t)).toFixed(2)}px, 0)`;
      if (fade) node.style.opacity = String(1 - easeInOut(Math.min(1, t / 0.85)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, [distance, fade, range]);

  return (
    <div
      ref={ref}
      className={`parallax ${className}`}
      data-fade={fade ? "" : undefined}
      style={{ "--px-dist": `${-distance}px`, "--px-range": `${range}px` }}
    >
      {children}
    </div>
  );
}
