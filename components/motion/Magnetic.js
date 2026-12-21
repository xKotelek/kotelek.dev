"use client";
import { useRef } from "react";

const STRENGTH = 0.22;
const MAX = 8;

export default function Magnetic({ children, className = "" }) {
  const ref = useRef(null);

  const move = (e) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = Math.max(-MAX, Math.min(MAX, (e.clientX - (r.left + r.width / 2)) * STRENGTH));
    const y = Math.max(-MAX, Math.min(MAX, (e.clientY - (r.top + r.height / 2)) * STRENGTH));
    ref.current.style.setProperty("--mag-x", `${x.toFixed(1)}px`);
    ref.current.style.setProperty("--mag-y", `${y.toFixed(1)}px`);
  };

  const reset = () => {
    ref.current?.style.setProperty("--mag-x", "0px");
    ref.current?.style.setProperty("--mag-y", "0px");
  };

  return (
    <span ref={ref} className={`magnetic ${className}`} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </span>
  );
}
