"use client";
import { motion, useReducedMotion } from "motion/react";
import { BLUR_EASE, EASE_IN_OUT, blurPulse } from "@/lib/motion";
import useReveal from "@/components/motion/useReveal";

const WORD = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.53, ease: EASE_IN_OUT } },
};

const WORD_BLUR = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    filter: blurPulse(0.09, "em"),
    transitionEnd: { filter: "none" },
    transition: { duration: 0.53, ease: EASE_IN_OUT, filter: { duration: 0.53, ease: BLUR_EASE } },
  },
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
  const word = useReducedMotion() ? WORD : WORD_BLUR;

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
            <motion.span variants={word} className={`inline-block ${wordClassName}`}>
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
