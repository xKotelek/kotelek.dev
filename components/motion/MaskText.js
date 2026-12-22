"use client";
import { motion } from "motion/react";
import { EASE_IN_OUT } from "@/lib/motion";
import useReveal from "@/components/motion/useReveal";

const WORD = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.53, ease: EASE_IN_OUT } },
};

export default function MaskText({
  text,
  as = "span",
  className = "",
  wordClassName = "",
  delay = 0,
  stagger = 0.04,
  ...rest
}) {
  const Tag = motion[as];
  const words = text.split(" ");
  const [ref, shown] = useReveal({ amount: 0.5 });

  return (
    <Tag
      ref={ref}
      className={className}
      initial="hidden"
      animate={shown ? "show" : "hidden"}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...rest}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden="true">
          <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
            <motion.span variants={WORD} className={`inline-block ${wordClassName}`}>
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
