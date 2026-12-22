"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { projectFor } from "@/lib/projects";
import { caseStudyPath } from "@/lib/paths";
import { useProjectCard, useProjectDialog } from "@/components/projects/ProjectDialog";
import BrowserFrame from "@/components/projects/BrowserFrame";
import PhoneFan from "@/components/projects/PhoneFan";
import ProjectMark from "@/components/projects/ProjectMark";
import StoreButtons from "@/components/projects/StoreButtons";
import { warmImages } from "@/components/projects/morph";
import { fanItems, projectUi } from "@/components/projects/ui";
import TechChip from "@/components/TechChip";
import useMediaQuery from "@/components/useMediaQuery";

const MAX_TILT = 3.5;
const SLIDE_MS = 1400;
const PREVIEW_SHOTS = 4;

const VARIANTS = {
  default: {
    card: "h-[470px] sm:h-[480px]",
    content: "p-6 sm:p-8",
    frame: "inset-x-5 bottom-5 top-[206px] sm:inset-x-7 sm:bottom-7 sm:top-[192px]",
    sizes: "(min-width: 1024px) 700px, (min-width: 768px) 60vw, 100vw",
  },
  feature: {
    card: "h-[480px] sm:h-[520px] md:h-[500px]",
    content: "p-6 sm:p-8 md:max-w-[44%] md:p-10",
    frame:
      "inset-x-5 bottom-5 top-[262px] sm:inset-x-7 sm:bottom-7 sm:top-[236px] md:left-[47%] md:right-8 md:top-8 md:bottom-8",
    sizes: "(min-width: 1024px) 680px, (min-width: 768px) 55vw, 100vw",
  },
  compact: {
    card: "h-[300px]",
    content: "p-5",
    frame: "inset-x-3.5 bottom-3.5 top-[108px]",
    sizes: "(min-width: 1024px) 300px, (min-width: 640px) 34vw, 100vw",
  },
  app: {
    card: "h-[540px] sm:h-[510px] md:h-[550px] lg:h-[510px]",
    content: "p-6 sm:p-8",
    frame:
      "inset-x-5 bottom-5 top-[300px] sm:inset-x-7 sm:bottom-7 sm:top-[262px] md:top-[306px] lg:top-[262px]",
    sizes: "(min-width: 1024px) 700px, (min-width: 768px) 60vw, 100vw",
  },
};

export default function ProjectCard({ slug, variant = "default", priority = false, className = "", lang }) {
  const dialog = useProjectDialog();
  const { open } = dialog;
  const { isOpen, returned } = useProjectCard(slug);
  const locale = lang ?? dialog.lang ?? "en";
  const t = projectUi(locale);
  const project = projectFor(slug, locale);
  const cardRef = useRef(null);
  const linkRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [centered, setCentered] = useState(false);
  const [shot, setShot] = useState(0);
  const [primed, setPrimed] = useState(false);
  const touch = useMediaQuery("(hover: none)");
  const reduced = useReducedMotion();
  const isApp = project.platform === "mobile";
  const v = VARIANTS[isApp && variant === "default" ? "app" : variant];
  const active = !isOpen && (hovered || focused || (touch && centered));
  const phones = isApp || project.phones ? fanItems(project) : null;
  const shots = project.shots;
  const count = phones ? 1 : Math.min(shots.length, PREVIEW_SHOTS);
  const playing = active && count > 1 && !reduced;

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      if (!document.hidden) setShot((s) => (s + 1) % count);
    }, SLIDE_MS);
    return () => clearInterval(interval);
  }, [playing, count]);

  useEffect(() => {
    if (active) setPrimed(true);
  }, [active]);

  useEffect(() => {
    if (returned?.slug === slug && !phones) setShot(Math.min(returned.shot, shots.length - 1));
  }, [returned, slug, phones, shots.length]);

  useEffect(() => {
    if (active || isOpen) return;
    const t = setTimeout(() => setShot(0), 1600);
    return () => clearTimeout(t);
  }, [active, isOpen]);

  useEffect(() => {
    if (!touch || !cardRef.current) return;
    const io = new IntersectionObserver(([entry]) => setCentered(entry.isIntersecting), {
      rootMargin: "-38% 0px -38% 0px",
    });
    io.observe(cardRef.current);
    return () => io.disconnect();
  }, [touch]);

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

  const warmUp = () =>
    warmImages([project.icon, ...(phones ? phones.map((s) => s.src) : [shots[shot]?.src])]);

  const name = project.shortName && variant === "compact" ? project.shortName : project.name;
  const progress = (
    <div className="ql-progress">
      {shots.slice(0, count).map((s, i) => (
        <span key={s.src} data-state={i < shot ? "done" : i === shot ? (playing ? "active" : "idle") : "next"}>
          <span key={i === shot ? `${shot}-${playing}` : "bar"} />
        </span>
      ))}
    </div>
  );
  const titleSize =
    variant === "compact" ? "text-lg" : variant === "feature" ? "text-[28px] sm:text-[32px]" : "text-2xl sm:text-[26px]";

  return (
    <article
      ref={cardRef}
      data-active={active}
      data-open={isOpen || undefined}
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
      style={{
        borderRadius: 24,
        "--accent": project.accent,
        "--slide": `${SLIDE_MS}ms`,
      }}
      className={`project-card group relative w-full ${v.card} ${className}`}
    >
      <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
        <span className="card-tint" aria-hidden="true" />
        <span className="card-spotlight" aria-hidden="true" />

        <div className={`relative flex flex-col ${isApp ? "" : "z-10"} ${v.content}`}>
          <div className="flex items-center gap-3">
            <ProjectMark project={project} size={variant === "compact" ? 34 : 40} data-morph="mark" />
            <div className="min-w-0">
              <h3 data-morph="title" className={`w-fit truncate font-semibold tracking-[-0.03em] ${titleSize}`}>{name}</h3>
              {variant === "compact" && (
                <p className="card-fade truncate font-mono text-xs text-subtle">{project.domain}</p>
              )}
              {isApp && variant !== "compact" && (
                <div className="card-fade mt-1.5 flex flex-wrap gap-1.5">
                  <TechChip id="ios" size="sm" />
                  <TechChip id="android" size="sm" />
                </div>
              )}
            </div>
            <span
              aria-hidden="true"
              className="card-arrow card-fade ml-auto grid size-9 shrink-0 place-items-center rounded-full bg-white/[0.04] text-muted shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]"
            >
              <ArrowUpRight className="size-[18px]" />
            </span>
          </div>

          {isApp && variant !== "compact" && (
            <div className="pointer-events-none relative z-30 mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <StoreButtons project={project} lang={locale} size="sm" itemClassName="pointer-events-auto" />
              {project.downloads && <p className="text-[13px] text-muted">{project.downloads}</p>}
            </div>
          )}

          {variant !== "compact" && (
            <p data-morph="text" className="card-fade mt-4 max-w-md text-[15px] leading-relaxed text-muted sm:text-base">
              {project.summary}
            </p>
          )}

          {variant === "feature" && (
            <>
              <div className="card-fade mt-5 flex flex-wrap gap-1.5">
                {project.stack.map((id) => (
                  <TechChip key={id} id={id} size="sm" />
                ))}
              </div>
              <ul className="card-highlights mt-7 hidden flex-col gap-2.5 md:flex" aria-hidden="true">
                {project.highlights.map((item, i) => (
                  <li key={item} style={{ "--i": i }} className="flex items-center gap-2.5 text-[15px] text-fg/85">
                    <span className="grid size-5 place-items-center rounded-full bg-accent/15 text-accent-soft">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {variant === "feature" && (
          <p className="card-fade absolute bottom-10 left-10 z-10 hidden items-center gap-2 text-sm text-subtle md:flex">
            <span className="size-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]" />
            {project.domain}
          </p>
        )}

        <div data-morph="frame" className={`pointer-events-none absolute ${v.frame}`}>
          {phones ? (
            <div className="app-stage">
              <PhoneFan shots={phones} decorative="rest" priority={priority} on={active} paused={isOpen} />
            </div>
          ) : (
            <div className="card-frame-inner h-full">
              <BrowserFrame
                shots={shots}
                index={shot}
                load={primed ? count : 1}
                domain={project.domain}
                sizes={v.sizes}
                priority={priority}
                instant={isOpen}
                fill
              />
            </div>
          )}
        </div>

        {touch ? (
          count > 1 && (
            <div className="touch-progress" data-variant={variant} aria-hidden="true">
              {progress}
            </div>
          )
        ) : (
          <div
            className={`quick-look ${variant === "feature" ? "md:hidden" : ""}`}
            data-variant={variant}
            aria-hidden="true"
          >
            {count > 1 && progress}
            <ul className="ql-highlights">
              {project.highlights.map((item, i) => (
                <li key={item} style={{ "--i": i }}>
                  <Check className="size-3.5 shrink-0 text-accent-soft" strokeWidth={2.6} />
                  {item}
                </li>
              ))}
            </ul>
            {variant !== "compact" && (
              <div className="ql-foot">
                <div className="flex min-w-0 flex-wrap gap-1.5">
                  {project.stack.slice(0, 3).map((id) => (
                    <TechChip key={id} id={id} size="sm" />
                  ))}
                  {project.stack.length > 3 && (
                    <span className="tech-chip tech-chip-sm">+{project.stack.length - 3}</span>
                  )}
                </div>
                <span className="ql-open">
                  {t.details}
                  <ArrowUpRight className="size-3.5" />
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      <a
        ref={linkRef}
        href={caseStudyPath(slug, locale)}
        aria-haspopup="dialog"
        aria-label={t.viewDetails(project.name)}
        data-cursor="soft"
        onClick={(e) => {
          if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          open(slug, shot, linkRef.current);
        }}
        onPointerEnter={warmUp}
        onPointerDown={warmUp}
        onFocus={(e) => {
          warmUp();
          if (e.currentTarget.matches(":focus-visible")) setFocused(true);
        }}
        onBlur={() => setFocused(false)}
        className="absolute inset-0 z-20 rounded-[24px]"
      >
        <span className="sr-only">{project.name}</span>
      </a>
    </article>
  );
}
