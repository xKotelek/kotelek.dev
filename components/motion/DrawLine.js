"use client";
import { motion } from "motion/react";
import { EASE_IN_OUT } from "@/lib/motion";

export default function DrawLine({ className = "eyebrow-line", delay = 0.1 }) {
  return (
    <motion.span
      aria-hidden="true"
      className={className}
      style={{ originX: 0 }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: EASE_IN_OUT, delay }}
    />
  );
}
