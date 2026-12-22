"use client";
import { motion, useReducedMotion } from "motion/react";
import { BLUR_EASE, EASE_IN_OUT, blurPulse } from "@/lib/motion";
import useReveal from "@/components/motion/useReveal";

export default function Reveal({
  as = "div",
  delay = 0,
  y = 18,
  scale = 1,
  amount = 0.2,
  className,
  children,
  ...rest
}) {
  const Component = motion[as];
  const [ref, shown] = useReveal({ amount, margin: "0px 0px -8% 0px" });
  const reduced = useReducedMotion();
  const depth = !reduced && scale !== 1;
  const hidden = depth ? { opacity: 0, y, scale } : { opacity: 0, y };
  const enter = reduced
    ? { opacity: 1, y: 0 }
    : { opacity: 1, y: 0, ...(depth ? { scale: 1 } : null), filter: blurPulse(6), transitionEnd: { filter: "none" } };
  return (
    <Component
      ref={ref}
      className={className}
      initial={hidden}
      animate={shown ? enter : hidden}
      transition={{ duration: 0.5, ease: EASE_IN_OUT, delay, filter: { duration: 0.5, ease: BLUR_EASE, delay } }}
      {...rest}
    >
      {children}
    </Component>
  );
}
