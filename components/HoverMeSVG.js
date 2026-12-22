"use client";
import { useEffect, useState } from "react";

const LABELS = {
  en: {
    hover: "HOVER ME • ".repeat(8).trim(),
    tap: "CLICK ME • ".repeat(8).trim(),
    skills: "MY SKILLS • ".repeat(9),
  },
  pl: {
    hover: "NAJEDŹ TU • ".repeat(7).trim(),
    tap: "KLIKNIJ TU • ".repeat(7).trim(),
    skills: "UMIEJĘTNOŚCI • ".repeat(7),
  },
};

export default function HoverMeSVG({ staticLabel = false, lang = "en" }) {
  const label = LABELS[lang] ?? LABELS.en;
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (pointer: coarse)");
    const sync = () => setIsTouch(mq.matches);

    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <svg
      viewBox="0 0 300 300"
      className="hover-ring absolute w-full h-full animate-spin-slow"
      aria-hidden="true"
    >
      <defs>
        <path
          id="circlePath"
          d="M 150, 150
             m -120, 0
             a 120,120 0 1,1 240,0
             a 120,120 0 1,1 -240,0"
        />
      </defs>
      <text
        className="hover-ring-label"
        data-active={!staticLabel}
        fill="#a46bff"
        fontSize={isTouch ? "16.9" : "15.6"}
        fontWeight="bold"
      >
        <textPath href="#circlePath" startOffset="0%">
          {isTouch ? label.tap : label.hover}
        </textPath>
      </text>
      <text
        className="hover-ring-label"
        data-active={staticLabel}
        fill="#a46bff"
        fontSize={isTouch ? "16.9" : "15.6"}
        fontWeight="bold"
      >
        <textPath href="#circlePath" startOffset="0%">
          {label.skills}
        </textPath>
      </text>
    </svg>
  );
}
