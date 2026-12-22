"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import ProjectMark from "@/components/projects/ProjectMark";
import { PROJECTS_BY_SLUG } from "@/lib/projects";

const MAX_TILT = 3.5;

export default function WorkCard({ slug, href, hrefLang, description, alt }) {
  const project = PROJECTS_BY_SLUG[slug];
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = useReducedMotion();
  const active = hovered || focused;
  const shot = project.shots[0];

  const trackPointer = (e) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    const el = cardRef.current;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (!reduced) {
      el.style.setProperty("--ry", `${((x / r.width - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${((y / r.height - 0.5) * -2 * MAX_TILT * 0.6).toFixed(2)}deg`);
    }
  };

  const resetTilt = () => {
    cardRef.current?.style.setProperty("--rx", "0deg");
    cardRef.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <Link
      ref={cardRef}
      href={href}
      hrefLang={hrefLang}
      data-active={active}
      data-cursor="soft"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        trackPointer(e);
        setHovered(true);
      }}
      onPointerMove={trackPointer}
      onPointerLeave={() => {
        setHovered(false);
        resetTilt();
      }}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{ borderRadius: 24, "--accent": project.accent }}
      className="project-card group relative block h-[470px] w-full overflow-hidden sm:h-[480px]"
    >
      <span className="card-tint" aria-hidden="true" />
      <span className="card-spotlight" aria-hidden="true" />

      <div className="relative z-10 flex flex-col p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <ProjectMark project={project} size={40} />
          <h3 className="w-fit truncate text-2xl font-semibold tracking-[-0.03em] sm:text-[26px]">{project.name}</h3>
          <span
            aria-hidden="true"
            className="card-arrow ml-auto grid size-9 shrink-0 place-items-center rounded-full bg-white/[0.04] text-muted shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]"
          >
            <ArrowUpRight className="size-[18px]" />
          </span>
        </div>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted sm:text-base">{description}</p>
      </div>

      <div className="pointer-events-none absolute inset-x-5 bottom-5 top-[206px] sm:inset-x-7 sm:bottom-7 sm:top-[192px]">
        <div className="card-frame-inner h-full">
          <div className="browser-frame flex h-full flex-col">
            <div className="browser-bar" aria-hidden="true">
              <span className="browser-dot" />
              <span className="browser-dot" />
              <span className="browser-dot" />
              <span className="browser-url">{project.domain}</span>
              <span className="w-[38px]" />
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden bg-surface-2">
              <Image
                src={shot.src}
                alt={alt}
                fill
                sizes="(min-width: 1024px) 560px, (min-width: 768px) 46vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
