"use client";
import { MotionConfig } from "motion/react";
import { TRANSITION } from "@/lib/motion";

export default function Providers({ children }) {
  return (
    <MotionConfig reducedMotion="user" transition={TRANSITION}>
      {children}
    </MotionConfig>
  );
}
