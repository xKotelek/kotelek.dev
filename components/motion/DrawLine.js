"use client";
import { useRevealRef } from "@/components/motion/useReveal";

export default function DrawLine({ className = "eyebrow-line", delay = 0.1 }) {
  const ref = useRevealRef();
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-draw=""
      className={className}
      style={{ "--rd": `${Math.round(delay * 1000)}ms` }}
    />
  );
}
