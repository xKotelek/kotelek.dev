"use client";
import { useRevealRef } from "@/components/motion/useReveal";

const ms = (s) => `${Math.round(s * 1000)}ms`;

export default function MaskText({
  text,
  as: Tag = "span",
  className = "",
  wordClassName = "",
  delay = 0,
  stagger = 0.04,
  style,
  ...rest
}) {
  const ref = useRevealRef();
  const words = text.split(" ");

  return (
    <Tag ref={ref} data-mask="" className={className} style={{ "--md": ms(delay), "--ms": ms(stagger), ...style }} {...rest}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
            <span className={`mask-word inline-block ${wordClassName}`} style={{ "--wi": i }}>
              {word}
            </span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}
