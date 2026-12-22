"use client";
import { motion, useReducedMotion } from "motion/react";
import { BLUR_EASE, EASE_IN_OUT, blurPulse } from "@/lib/motion";
import useReveal from "@/components/motion/useReveal";

const ITEM = {
  hidden: { opacity: 0, y: 12, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.34, ease: EASE_IN_OUT } },
};

const ITEM_BLUR = {
  hidden: ITEM.hidden,
  show: {
    ...ITEM.show,
    filter: blurPulse(4),
    transitionEnd: { filter: "none" },
    transition: { duration: 0.34, ease: EASE_IN_OUT, filter: { duration: 0.34, ease: BLUR_EASE } },
  },
};

export function Stagger({ as = "div", stagger = 0.03, delay = 0, amount = 0.3, className = "", children, ...rest }) {
  const Tag = motion[as];
  const [ref, shown] = useReveal({ amount, margin: "0px 0px -6% 0px" });
  return (
    <Tag
      ref={ref}
      className={className}
      initial="hidden"
      animate={shown ? "show" : "hidden"}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({ as = "div", className = "", children, ...rest }) {
  const Tag = motion[as];
  const reduced = useReducedMotion();
  return (
    <Tag variants={reduced ? ITEM : ITEM_BLUR} className={className} {...rest}>
      {children}
    </Tag>
  );
}
