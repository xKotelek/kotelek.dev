"use client";
import { motion } from "motion/react";
import { EASE_IN_OUT } from "@/lib/motion";

export default function Reveal({
  as = "div",
  delay = 0,
  y = 18,
  amount = 0.2,
  className,
  children,
  ...rest
}) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.5, ease: EASE_IN_OUT, delay }}
      {...rest}
    >
      {children}
    </Component>
  );
}
