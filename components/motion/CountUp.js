"use client";
import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { EASE_IN_OUT } from "@/lib/motion";
import { useIntroReady } from "@/components/motion/useReveal";

export default function CountUp({ value, duration = 0.87, delay = 0, amount = 0.8, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount });
  const reduced = useReducedMotion();
  const ready = useIntroReady();

  useEffect(() => {
    if (!inView || !ready || reduced || !ref.current) return;
    const node = ref.current;
    node.textContent = "0";
    const controls = animate(0, value, {
      duration,
      delay,
      ease: EASE_IN_OUT,
      onUpdate: (v) => {
        node.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, ready, reduced, value, duration, delay]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
}
