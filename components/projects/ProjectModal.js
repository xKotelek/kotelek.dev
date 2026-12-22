"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { animate, motion, usePresence } from "motion/react";
import { ArrowUpRight, Check, X } from "lucide-react";
import Gallery from "@/components/projects/Gallery";
import PhoneFan from "@/components/projects/PhoneFan";
import ProjectMark from "@/components/projects/ProjectMark";
import TechChip from "@/components/TechChip";
import { applyMorph, canMorph, clearMorph, hideTargets, measureMorph } from "@/components/projects/morph";
import { EASE, EASE_IN_OUT } from "@/lib/motion";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const OPEN_S = 0.62;
const CLOSE_S = 0.52;

function fade(delay = 0, fromCard = true) {
  return {
    initial: { opacity: 0, y: 18 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.42, ease: EASE, delay: (fromCard ? 0.3 : 0.08) + delay },
    },
    exit: { opacity: 0, y: 0, transition: { duration: 0.12, ease: EASE } },
  };
}

function ghostFor(project, shot) {
  if (project.platform === "mobile") return { kind: "app", srcs: project.shots.slice(0, 3).map((s) => s.src) };
  return { kind: "web", src: project.shots[shot]?.src ?? project.shots[0].src };
}

export default function ProjectModal({ project, initialShot = 0, originRef, onShotChange, onClose, onUnmount }) {
  const { slug } = project;
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const shellRef = useRef(null);
  const layerRef = useRef(null);
  const rootRef = useRef(null);
  const pressStartedOnBackdrop = useRef(false);
  const [isPresent, safeToRemove] = usePresence();
  const [shot, setShotState] = useState(Math.min(initialShot, project.shots.length - 1));
  const [fromCard] = useState(() => canMorph(originRef?.current));
  const [ghost, setGhost] = useState(() => (fromCard ? ghostFor(project, Math.min(initialShot, project.shots.length - 1)) : null));
  const [closing, setClosing] = useState(false);
  const running = useRef(null);
  const shotRef = useRef(shot);
  shotRef.current = shot;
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
  const setShot = (next) => {
    setShotState((prev) => {
      const value = typeof next === "function" ? next(prev) : next;
      onShotChange?.(value);
      return value;
    });
  };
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

  const morphRefs = () => ({
    card: originRef?.current,
    panel: panelRef.current,
    shell: shellRef.current,
    layer: layerRef.current,
    isApp,
  });

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const g = fromCard ? measureMorph(morphRefs()) : null;
    if (!g) {
      setGhost(null);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      animate(panel, reduced ? { opacity: [0, 1] } : { opacity: [0, 1], y: [28, 0], scale: [0.98, 1] }, {
        duration: 0.42,
        ease: EASE,
      });
      return;
    }
    rootRef.current?.setAttribute("data-morphing", "");
    hideTargets(g, true);
    applyMorph(g, 0);
    running.current = animate(0, 1, {
      duration: OPEN_S,
      ease: EASE_IN_OUT,
      onUpdate: (v) => applyMorph(g, v),
      onComplete: () => {
        clearMorph(g);
        rootRef.current?.removeAttribute("data-morphing");
        running.current = null;
        setGhost(null);
      },
    });
    return () => running.current?.stop();
  }, []);

  useEffect(() => {
    if (isPresent) return;
    running.current?.stop();
    if (canMorph(originRef?.current)) {
      setGhost(ghostFor(project, shotRef.current));
      setClosing(true);
      return;
    }
    animate(panelRef.current, { opacity: 0, y: 16 }, { duration: 0.24, ease: EASE_IN_OUT }).then(() => safeToRemove());
  }, [isPresent]);

  useLayoutEffect(() => {
    if (!closing) return;
    const g = measureMorph(morphRefs());
    if (!g) {
      safeToRemove();
      return;
    }
    rootRef.current?.setAttribute("data-morphing", "");
    hideTargets(g, true);
    applyMorph(g, 1);
    const anim = animate(1, 0, {
      duration: CLOSE_S,
      ease: EASE_IN_OUT,
      onUpdate: (v) => applyMorph(g, v),
      onComplete: () => safeToRemove(),
    });
    return () => anim.stop();
  }, [closing]);

  const requestClose = () => {
    if (presentRef.current) closeRefFn.current();
  };

  const visitLabel = project.shortName ?? project.name;
  const fadeIn = (delay) => fade(delay, fromCard);

  return createPortal(
    <div ref={rootRef} className="project-modal fixed inset-0 z-[100]" style={{ "--accent": project.accent }}>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-[#050507]/[0.86]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: OPEN_S, ease: EASE_IN_OUT } }}
        exit={{ opacity: 0, transition: { duration: CLOSE_S, ease: EASE_IN_OUT } }}
      />

      <div
        className="absolute inset-0 flex items-end justify-center px-2 pb-2 pt-12 sm:items-center sm:p-6 lg:p-10"
        onPointerDown={(e) => {
          pressStartedOnBackdrop.current = e.target === e.currentTarget;
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget && pressStartedOnBackdrop.current) requestClose();
        }}
      >
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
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

              <div className="mt-8 sm:mt-10">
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
              </div>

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
        </div>
      </div>

      <div
        ref={shellRef}
        aria-hidden="true"
        className="morph-shell pointer-events-none fixed left-0 top-0"
        style={{ display: "none" }}
      />

      <div
        ref={layerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2]"
        style={{ visibility: "hidden" }}
      >
        {ghost?.kind === "web" && (
          <div data-ghost-web className="browser-frame absolute left-0 top-0 flex flex-col will-change-transform">
            <div className="browser-bar">
              <span className="browser-dot" />
              <span className="browser-dot" />
              <span className="browser-dot" />
              <span className="browser-url">{project.domain}</span>
              <span className="w-[38px]" />
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden bg-surface-2">
              <img src={ghost.src} alt="" draggable={false} className="absolute inset-0 size-full object-cover object-top" />
            </div>
          </div>
        )}
        {ghost?.kind === "app" &&
          ghost.srcs.map((src) => (
            <div key={src} data-ghost-phone data-src={src} className="phone-shot absolute left-0 top-0 will-change-transform">
              <img src={src} alt="" draggable={false} className="absolute inset-0 size-full object-cover" />
            </div>
          ))}
      </div>
    </div>,
    document.body
  );
}
