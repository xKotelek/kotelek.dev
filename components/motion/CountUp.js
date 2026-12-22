"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import { EASE_IN_OUT } from "@/lib/motion";
import { revealOnce, useIntroReady } from "@/components/motion/useReveal";

export default function CountUp({ value, duration = 0.6, delay = 0, amount, className = "" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(null);
  const reduced = useReducedMotion();
  const ready = useIntroReady();

  useEffect(() => revealOnce(ref.current, (instant) => setSeen(instant ? "instant" : "animate")), []);

  useEffect(() => {
    const node = ref.current;
    if (seen !== "animate" || !ready || reduced || !node) return;
    let shown = 0;
    node.textContent = "0";
    const controls = animate(0, value, {
      duration,
      delay,
      ease: EASE_IN_OUT,
      onUpdate: (v) => {
        const next = Math.round(v);
        if (next === shown) return;
        shown = next;
        node.textContent = String(next);
      },
    });
    return () => {
      controls.stop();
      node.textContent = String(value);
    };
  }, [seen, ready, reduced, value, duration, delay]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
}
