"use client";
import { useEffect, useRef } from "react";
import { markShown, revealOnce } from "@/components/motion/useReveal";

const DURATION = 0.55;
const BUDGET = 0.9;
const STEP_MIN = 0.04;
const STEP_MAX = 0.07;

const ms = (s) => `${Math.round(s * 1000)}ms`;

export function Stagger({ as: Tag = "div", stagger = 0.05, delay = 0, amount, className = "", children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || node.hasAttribute("data-shown")) return;
    const items = [...node.querySelectorAll("[data-stagger-item]")].filter(
      (item) => item.parentElement?.closest("[data-stagger]") === node
    );
    const room = Math.max(0, BUDGET - DURATION - delay);
    const fit = items.length > 1 ? room / (items.length - 1) : STEP_MAX;
    const step = Math.max(STEP_MIN, Math.min(stagger, STEP_MAX, fit));
    items.forEach((item, i) => item.style.setProperty("--sd", ms(delay + Math.min(i * step, room))));
    return revealOnce(node, (instant) => markShown(node, instant));
  }, [stagger, delay]);

  return (
    <Tag ref={ref} data-stagger="" className={className} {...rest}>
      {children}
    </Tag>
  );
}

export function StaggerItem({ as: Tag = "div", className = "", children, ...rest }) {
  return (
    <Tag data-stagger-item="" className={className} {...rest}>
      {children}
    </Tag>
  );
}
