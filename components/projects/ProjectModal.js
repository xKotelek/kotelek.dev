"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useIsPresent } from "motion/react";
import { ArrowUpRight, Check, X } from "lucide-react";
import Gallery from "@/components/projects/Gallery";
import PhoneFan from "@/components/projects/PhoneFan";
import ProjectMark from "@/components/projects/ProjectMark";
import TechChip from "@/components/TechChip";
import { EASE, EASE_IN_OUT } from "@/lib/motion";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const FULL = "inset(0px 0px 0px 0px round 0px)";
const clipFrom = (o) => `inset(${o.top}px ${o.right}px ${o.bottom}px ${o.left}px round 24px)`;

const STAGE = {
  hidden: (o) => ({ clipPath: o ? clipFrom(o) : FULL }),
  shown: { clipPath: FULL, transition: { duration: 0.55, ease: EASE } },
  gone: (o) => ({
    clipPath: o ? clipFrom(o) : FULL,
    transition: { duration: o ? 0.42 : 0.01, ease: EASE_IN_OUT },
  }),
};

const PANEL = {
  hidden: (o) => (o ? { opacity: 1, y: 0, scale: 0.97 } : { opacity: 0, y: 36, scale: 0.97 }),
  shown: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: EASE } },
  gone: (o) =>
    o
      ? {
          opacity: 0,
          scale: 0.97,
          transition: {
            scale: { duration: 0.42, ease: EASE_IN_OUT },
            opacity: { duration: 0.14, ease: EASE, delay: 0.3 },
          },
        }
      : { opacity: 0, y: 24, scale: 0.98, transition: { duration: 0.26, ease: EASE_IN_OUT } },
};

function fade(delay = 0, fromCard = true) {
  return {
    initial: { opacity: 0, y: 18 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.42, ease: EASE, delay: (fromCard ? 0.16 : 0.08) + delay },
    },
    exit: { opacity: 0, y: 0, transition: { duration: 0.12, ease: EASE } },
  };
}

export default function ProjectModal({ project, initialShot = 0, origin = null, onClose, onUnmount }) {
  const { slug } = project;
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const pressStartedOnBackdrop = useRef(false);
  const isPresent = useIsPresent();
  const [shot, setShot] = useState(Math.min(initialShot, project.shots.length - 1));
  const titleId = `project-title-${slug}`;
  const isApp = project.platform === "mobile";
  const label = project.kind === "product" ? "Own product" : isApp ? "Client app" : "Client website";
  const extraLinks = isApp ? [] : project.links ?? [];

  const closeRefFn = useRef(onClose);
  closeRefFn.current = onClose;
  const unmountRef = useRef(onUnmount);
  unmountRef.current = onUnmount;
  const presentRef = useRef(isPresent);
  presentRef.current = isPresent;
  const shotCount = isApp ? 1 : project.shots.length;
  const stepRef = useRef(null);
  stepRef.current = shotCount > 1 ? (delta) => setShot((s) => (s + delta + shotCount) % shotCount) : null;

  useEffect(() => {
    const html = document.documentElement;
    const root = document.getElementById("site-root");
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    root?.setAttribute("inert", "");

    const frame = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));

    const onKeyDown = (event) => {
      if (!presentRef.current) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeRefFn.current();
        return;
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        if (!stepRef.current || event.altKey || event.metaKey || event.ctrlKey) return;
        event.preventDefault();
        stepRef.current(event.key === "ArrowLeft" ? -1 : 1);
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const nodes = [...panelRef.current.querySelectorAll(FOCUSABLE)];
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && (document.activeElement === first || !panelRef.current.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      html.style.overflow = previousOverflow;
      root?.removeAttribute("inert");
      unmountRef.current?.();
    };
  }, []);

  const requestClose = () => {
    if (presentRef.current) closeRefFn.current();
  };

  const visitLabel = project.shortName ?? project.name;
  const fadeIn = (delay) => fade(delay, Boolean(origin));

  return createPortal(
    <div className="fixed inset-0 z-[100]">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-[#050507]/[0.86]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.4, ease: EASE } }}
        exit={{ opacity: 0, transition: { duration: 0.4, ease: EASE_IN_OUT } }}
      />

      <motion.div
        custom={origin}
        variants={STAGE}
        initial="hidden"
        animate="shown"
        exit="gone"
        className="absolute inset-0 flex items-end justify-center px-2 pb-2 pt-12 sm:items-center sm:p-6 lg:p-10"
        onPointerDown={(e) => {
          pressStartedOnBackdrop.current = e.target === e.currentTarget;
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget && pressStartedOnBackdrop.current) requestClose();
        }}
      >
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          custom={origin}
          variants={PANEL}
          style={{ borderRadius: 28, "--accent": project.accent }}
          className="relative isolate flex max-h-full w-full max-w-[1120px] flex-col overflow-hidden bg-surface shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1),0_40px_120px_-30px_rgb(0_0_0/0.9)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(60%_60%_at_80%_0%,color-mix(in_oklab,var(--accent)_16%,transparent),transparent_70%)]"
          />

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <motion.div
              {...fadeIn(0)}
              className="modal-bar sticky top-0 z-20 flex items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-4"
            >
              <p className="eyebrow truncate">
                <span className="eyebrow-line" aria-hidden="true" />
                {label}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm hidden sm:inline-flex"
                >
                  {isApp ? "App Store" : "Visit site"}
                  <ArrowUpRight className="btn-arrow btn-arrow-diag size-4" aria-hidden="true" />
                </a>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={requestClose}
                  className="icon-btn"
                  aria-label="Close project details"
                >
                  <X className="size-[18px]" aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            <div className="px-4 pb-8 pt-3 sm:px-10 sm:pb-14 sm:pt-4">
              <div className="flex items-center gap-4 sm:gap-5">
                <motion.div {...fadeIn(0.02)}>
                  <ProjectMark project={project} size={52} />
                </motion.div>
                <motion.h2
                  id={titleId}
                  {...fadeIn(0.03)}
                  className="text-[clamp(2.1rem,6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.045em]"
                >
                  {project.name}
                </motion.h2>
              </div>
              <motion.p {...fadeIn(0.06)} className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
                {project.tagline}
              </motion.p>

              <motion.div {...fadeIn(0.1)} className="mt-8 sm:mt-10">
                {isApp ? (
                  <PhoneFan shots={project.shots} layout="row" priority />
                ) : (
                  <Gallery
                    slug={slug}
                    shots={project.shots}
                    index={shot}
                    onChange={setShot}
                    domain={project.domain}
                    sizes="(min-width: 1120px) 1040px, 100vw"
                  />
                )}
              </motion.div>

              <motion.div {...fadeIn(0.18)} className="mt-12 grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
                <div>
                  <h3 className="eyebrow">Overview</h3>
                  <p className="mt-4 text-[17px] leading-[1.75] text-fg/85">{project.overview}</p>

                  <h3 className="eyebrow mt-12">Key features</h3>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {project.features.map((feature, i) => (
                      <motion.li
                        key={feature}
                        {...fadeIn(0.22 + i * 0.04)}
                        className="flex items-start gap-3 rounded-2xl bg-white/[0.02] p-4 text-[15px] leading-snug text-fg/85 shadow-[inset_0_0_0_1px_var(--color-line)]"
                      >
                        <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-soft">
                          <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <aside className="flex flex-col gap-8 lg:border-l lg:border-line lg:pl-12">
                  <dl className="grid gap-7">
                    <div>
                      <dt className="eyebrow">Type</dt>
                      <dd className="mt-2 text-[15px]">{label}</dd>
                    </div>
                    {project.client && (
                      <div>
                        <dt className="eyebrow">Client</dt>
                        <dd className="mt-2 text-[15px]">{project.client}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="eyebrow">{isApp ? "Available on" : "Website"}</dt>
                      <dd className="mt-2 flex flex-col items-start gap-1.5">
                        {(isApp ? project.links : [{ label: project.domain, href: project.url }, ...extraLinks]).map(
                          (link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex items-center gap-1 text-[15px] text-accent-soft transition-colors hover:text-white"
                            >
                              {link.label}
                              <ArrowUpRight className="btn-arrow btn-arrow-diag size-4" aria-hidden="true" />
                            </a>
                          )
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt className="eyebrow">Stack</dt>
                      <dd className="mt-3 flex flex-wrap gap-2">
                        {project.stack.map((id) => (
                          <TechChip key={id} id={id} size="sm" />
                        ))}
                      </dd>
                    </div>
                  </dl>
                  {isApp ? (
                    <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                      {project.links.map((link, i) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`btn ${i === 0 ? "btn-primary" : "btn-secondary"} w-full sm:w-auto lg:w-full`}
                        >
                          {link.label}
                          <ArrowUpRight className="btn-arrow btn-arrow-diag size-4" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary w-full sm:w-auto lg:w-full"
                    >
                      Open {visitLabel}
                      <ArrowUpRight className="btn-arrow btn-arrow-diag size-4" aria-hidden="true" />
                    </a>
                  )}
                </aside>
              </motion.div>
            </div>

            <motion.div {...fadeIn(0.3)} className="modal-cta sticky bottom-0 z-20 flex gap-2 px-4 pb-4 pt-6 sm:hidden">
              {(isApp ? project.links : [{ label: `Open ${visitLabel}`, href: project.url }]).map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${i === 0 ? "btn-primary" : "btn-secondary"} flex-1`}
                >
                  {link.label}
                  <ArrowUpRight className="btn-arrow btn-arrow-diag size-4" aria-hidden="true" />
                </a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>,
    document.body
  );
}
