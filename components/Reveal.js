"use client";
import { useRevealRef } from "@/components/motion/useReveal";

const ms = (s) => `${Math.round(s * 1000)}ms`;

export default function Reveal({
  as: Tag = "div",
  delay = 0,
  y = 18,
  scale = 1,
  amount,
  className,
  style,
  children,
  ...rest
}) {
  const ref = useRevealRef();
  const vars = { "--rd": ms(delay) };
  if (y !== 18) vars["--ry"] = `${y}px`;
  if (scale !== 1) vars["--rs"] = scale;
  return (
    <Tag ref={ref} data-reveal="" className={className} style={{ ...vars, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
