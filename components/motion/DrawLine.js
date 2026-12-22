"use client";
import { motion } from "motion/react";
import { EASE_IN_OUT } from "@/lib/motion";
import useReveal from "@/components/motion/useReveal";

export default function DrawLine({ className = "eyebrow-line", delay = 0.1 }) {
  const [ref, shown] = useReveal({ amount: 0 });
  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{ originX: 0 }}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: shown ? 1 : 0 }}
      transition={{ duration: 0.5, ease: EASE_IN_OUT, delay }}
    />
  );
}
