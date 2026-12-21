"use client";
import { easeInOut, motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export default function Parallax({ children, className = "", distance = 80, fade = false, range = 700 }) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, range], [0, -distance], { ease: easeInOut, clamp: true });
  const opacity = useTransform(scrollY, [0, range * 0.85], [1, fade ? 0 : 1], { ease: easeInOut, clamp: true });

  return (
    <motion.div className={className} style={reduced ? undefined : { y, opacity }}>
      {children}
    </motion.div>
  );
}
