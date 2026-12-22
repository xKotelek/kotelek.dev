"use client";
import { useEffect, useRef } from "react";

const STRENGTH = 0.22;
const MAX = 8;

export default function Magnetic({ children, className = "" }) {
  const ref = useRef(null);
  const center = useRef(null);
  const offset = useRef({ x: 0, y: 0 });
  const point = useRef(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const write = (x, y) => {
    offset.current = { x, y };
    ref.current?.style.setProperty("--mag-x", `${x.toFixed(1)}px`);
    ref.current?.style.setProperty("--mag-y", `${y.toFixed(1)}px`);
  };

  const paint = () => {
    frame.current = 0;
    const node = ref.current;
    const p = point.current;
    if (!node || !p) return;
    if (!center.current) {
      const r = node.getBoundingClientRect();
      center.current = {
        x: r.left + r.width / 2 - offset.current.x,
        y: r.top + r.height / 2 - offset.current.y,
        scroll: window.scrollY,
      };
    }
    const c = center.current;
    const dy = window.scrollY - c.scroll;
    write(
      Math.max(-MAX, Math.min(MAX, (p.x - c.x) * STRENGTH)),
      Math.max(-MAX, Math.min(MAX, (p.y - (c.y - dy)) * STRENGTH))
    );
  };

  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    point.current = { x: e.clientX, y: e.clientY };
    if (!frame.current) frame.current = requestAnimationFrame(paint);
  };

  const reset = () => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    point.current = null;
    center.current = null;
    write(0, 0);
  };

  return (
    <span ref={ref} className={`magnetic ${className}`} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </span>
  );
}
