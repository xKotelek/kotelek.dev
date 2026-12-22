"use client";
import { useEffect, useRef, useState } from "react";

const FILL = 0.9926;

const ring = (word, times) => `${word} • `.repeat(times).trim();

const LABELS = {
  en: {
    hover: ring("HOVER ME", 8),
    tap: ring("CLICK ME", 8),
    skills: ring("MY SKILLS", 8),
  },
  pl: {
    hover: ring("NAJEDŹ TU", 8),
    tap: ring("KLIKNIJ TU", 7),
    skills: ring("UMIEJĘTNOŚCI", 6),
  },
};

export default function HoverMeSVG({ staticLabel = false, lang = "en" }) {
  const label = LABELS[lang] ?? LABELS.en;
  const [isTouch, setIsTouch] = useState(false);
  const svgRef = useRef(null);
  const actionSize = isTouch ? 16.9 : 15.6;

  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (pointer: coarse)");
    const sync = () => setIsTouch(mq.matches);

    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    let cancelled = false;

    const fit = () => {
      if (cancelled) return;
      const total = svg.querySelector("path").getTotalLength();
      svg.querySelectorAll("text").forEach((text) => {
        const base = Number(text.dataset.size);
        text.setAttribute("font-size", String(base));
        const length = text.getComputedTextLength();
        if (length > 0) text.setAttribute("font-size", ((base * total * FILL) / length).toFixed(2));
      });
    };

    fit();
    document.fonts?.ready.then(fit);
    return () => {
      cancelled = true;
    };
  }, [isTouch, lang]);

  return (
    <span className="hover-ring absolute inset-0 animate-spin-slow" aria-hidden="true">
      <svg ref={svgRef} viewBox="0 0 300 300" className="absolute inset-0 h-full w-full">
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
          data-size={actionSize}
          fill="#a46bff"
          fontSize={actionSize}
          fontWeight="bold"
        >
          <textPath href="#circlePath" startOffset="0%">
            {isTouch ? label.tap : label.hover}
          </textPath>
        </text>
        <text
          className="hover-ring-label"
          data-active={staticLabel}
          data-size="15.6"
          fill="#a46bff"
          fontSize="15.6"
          fontWeight="bold"
        >
          <textPath href="#circlePath" startOffset="0%">
            {label.skills}
          </textPath>
        </text>
      </svg>
    </span>
  );
}
