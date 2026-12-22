"use client";
import { motion } from "motion/react";
import { EASE_IN_OUT } from "@/lib/motion";
import useReveal from "@/components/motion/useReveal";

const ITEM = {
  hidden: { opacity: 0, y: 12, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.34, ease: EASE_IN_OUT } },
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
  return (
    <Tag variants={ITEM} className={className} {...rest}>
      {children}
    </Tag>
  );
}
