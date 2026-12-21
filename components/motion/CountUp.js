"use client";
import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { EASE_IN_OUT } from "@/lib/motion";

export default function CountUp({ value, duration = 0.87, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView || reduced || !ref.current) return;
    const node = ref.current;
    const introDelay = document.documentElement.getAttribute("data-intro") === "play" ? 1.2 : 0;
    node.textContent = "0";
    const controls = animate(0, value, {
      duration,
      delay: delay + introDelay,
      ease: EASE_IN_OUT,
      onUpdate: (v) => {
        node.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value, duration, delay]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
}
