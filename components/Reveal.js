"use client";
import { motion } from "motion/react";
import { EASE_IN_OUT } from "@/lib/motion";
import useReveal from "@/components/motion/useReveal";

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
  const [ref, shown] = useReveal({ amount, margin: "0px 0px -8% 0px" });
  return (
    <Component
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.5, ease: EASE_IN_OUT, delay }}
      {...rest}
    >
      {children}
    </Component>
  );
}
