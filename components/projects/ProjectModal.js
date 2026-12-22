"use client";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { animate, usePresence } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import Gallery from "@/components/projects/Gallery";
import PhoneFan, { DeviceGhost } from "@/components/projects/PhoneFan";
import ProjectMark from "@/components/projects/ProjectMark";
import StoreButtons from "@/components/projects/StoreButtons";
import TechChip from "@/components/TechChip";
import { applyMorph, canMorph, clearMorph, hideTargets, measureMorph, settleImages } from "@/components/projects/morph";
import { fanItems, kindOf, projectUi } from "@/components/projects/ui";
import { caseStudyPath } from "@/lib/paths";
import { EASE, EASE_IN_OUT } from "@/lib/motion";
import { localizeProject } from "@/lib/projects";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const OPEN_S = 0.36;
const CLOSE_S = 0.3;
const FADE_S = 0.2;

const holds = new Set();
let restoreOverflow = "";

function hold(key) {
  const html = document.documentElement;
  if (!holds.size) restoreOverflow = html.style.overflow;
  holds.add(key);
  html.style.overflow = "hidden";
}

function seal(key) {
  if (holds.has(key)) document.getElementById("site-root")?.setAttribute("inert", "");
}

function release(key) {
  if (!holds.delete(key) || holds.size) return;
  document.documentElement.style.overflow = restoreOverflow;
  document.getElementById("site-root")?.removeAttribute("inert");
}

function phonesOf(project) {
  return project.platform === "mobile" || project.phones ? fanItems(project) : null;
}

function ghostFor(project, shot) {
  const phones = phonesOf(project);
  if (phones) return { kind: "app", items: phones };
  return { kind: "web", src: project.shots[shot]?.src ?? project.shots[0].src };
}

export default function ProjectModal({ project: source, lang = "en", initialShot = 0, originRef, onShotChange, onClose, onUnmount }) {
  const project = useMemo(() => localizeProject(source, lang), [source, lang]);
  const t = projectUi(lang);
  const { slug } = project;
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const shellRef = useRef(null);
  const layerRef = useRef(null);
  const rootRef = useRef(null);
  const backdropRef = useRef(null);
  const bgRef = useRef(null);
  const clonesRef = useRef(null);
  const scrollerRef = useRef(null);
  const lockKey = useRef(null);
  const morphRef = useRef(null);
  const progress = useRef(0);
  const pressStartedOnBackdrop = useRef(false);
  const [isPresent, safeToRemove] = usePresence();
  const [shot, setShotState] = useState(Math.min(initialShot, project.shots.length - 1));
  const [fromCard] = useState(() => canMorph(originRef?.current));
  const ghost = fromCard ? ghostFor(project, shot) : null;
  const running = useRef(null);
  const titleId = `project-title-${slug}`;
  const isApp = project.platform === "mobile";
  const phones = useMemo(() => phonesOf(project), [project]);
  const label = t.kind[kindOf(project)];
  const extraLinks = isApp ? [] : project.links ?? [];

  const closeRefFn = useRef(onClose);
  closeRefFn.current = onClose;
  const unmountRef = useRef(onUnmount);
  unmountRef.current = onUnmount;
  const presentRef = useRef(isPresent);
  presentRef.current = isPresent;
  const shotCount = isApp ? 1 : project.shots.length;
  const shotChangeRef = useRef(onShotChange);
  shotChangeRef.current = onShotChange;
  const setShot = useCallback((next) => {
    setShotState((prev) => {
      const value = typeof next === "function" ? next(prev) : next;
      shotChangeRef.current?.(value);
      return value;
    });
  }, []);
  const stepRef = useRef(null);
  stepRef.current = shotCount > 1 ? (delta) => setShot((s) => (s + delta + shotCount) % shotCount) : null;

  useEffect(() => {
    const card = originRef?.current;
    const key = {};
    lockKey.current = key;
    hold(key);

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
      release(key);
      if (card) card.style.opacity = "";
      unmountRef.current?.();
    };
  }, []);

  const morphRefs = (dir) => ({
    dir,
    card: originRef?.current,
    panel: panelRef.current,
    shell: shellRef.current,
    layer: layerRef.current,
    clones: clonesRef.current,
    backdrop: backdropRef.current,
    bg: bgRef.current,
    scroller: scrollerRef.current,
    isApp: Boolean(phones),
  });

  const runMorph = (g, from, to, duration, ease, done) => {
    rootRef.current?.setAttribute("data-morphing", "");
    hideTargets(g, true);
    applyMorph(g, from);
    progress.current = from;
    morphRef.current = g;
    running.current = animate(from, to, {
      duration,
      ease,
      onUpdate: (v) => {
        progress.current = v;
        applyMorph(g, v);
      },
      onComplete: () => {
        running.current = null;
        morphRef.current = null;
        done(g);
      },
    });
  };

  const settled = () => {
    const key = lockKey.current;
    if (!presentRef.current || !key) return;
    const run = () => presentRef.current && seal(key);
    if (window.requestIdleCallback) window.requestIdleCallback(run, { timeout: 400 });
    else setTimeout(run, 50);
  };

  const reveal = () => {
    progress.current = 1;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    animate(backdropRef.current, { opacity: [0, 1] }, { duration: 0.3, ease: EASE_IN_OUT });
    animate(panelRef.current, reduced ? { opacity: [0, 1] } : { opacity: [0, 1], y: [24, 0], scale: [0.98, 1] }, {
      duration: 0.3,
      ease: EASE,
    }).then(settled);
  };

  useLayoutEffect(() => {
    const root = rootRef.current;
    backdropRef.current.style.opacity = "0";
    if (!fromCard) {
      reveal();
      return;
    }
    root.style.visibility = "hidden";
    let cancelled = false;
    const images = [
      ...layerRef.current.querySelectorAll("img"),
      ...panelRef.current.querySelectorAll("[data-gallery-frame] img.is-active, .phone-row img, [data-morph] img"),
    ];
    settleImages(images, 140).then(() =>
      requestAnimationFrame(() => {
        if (cancelled || !presentRef.current) return;
        root.style.visibility = "";
        closeRef.current?.focus({ preventScroll: true });
        const g = measureMorph(morphRefs("open"));
        if (!g) {
          reveal();
          return;
        }
        runMorph(g, 0, 1, OPEN_S, EASE_IN_OUT, (m) => {
          clearMorph(m, true);
          rootRef.current?.removeAttribute("data-morphing");
          settled();
        });
      })
    );
    return () => {
      cancelled = true;
      running.current?.stop();
    };
  }, []);

  useLayoutEffect(() => {
    if (isPresent) return;
    const from = progress.current;
    running.current?.stop();
    running.current = null;
    const interrupted = morphRef.current;
    if (interrupted) {
      clearMorph(interrupted);
      morphRef.current = null;
    }
    if (from <= 0) {
      safeToRemove();
      return;
    }
    const g = fromCard ? measureMorph(morphRefs("close")) : null;
    if (!g) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      animate(backdropRef.current, { opacity: 0 }, { duration: FADE_S, ease: EASE_IN_OUT });
      animate(panelRef.current, reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }, {
        duration: FADE_S,
        ease: EASE_IN_OUT,
      }).then(() => safeToRemove());
      return;
    }
    runMorph(g, from, 0, Math.max(0.16, CLOSE_S * from), EASE, (m) => {
      if (rootRef.current) rootRef.current.style.visibility = "hidden";
      clearMorph(m);
      safeToRemove();
    });
  }, [isPresent]);

  const requestClose = useCallback(() => {
    if (presentRef.current) closeRefFn.current();
  }, []);

  const visitLabel = project.shortName ?? project.name;

  const body = useMemo(
    () => (
      <>
        <div
          data-morph-in="0"
          className="modal-bar sticky top-0 z-20 flex items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-4"
        >
          <p className="eyebrow truncate">
            <span className="eyebrow-line" aria-hidden="true" />
            {label}
          </p>
          <div className="flex shrink-0 items-center gap-2">
            {isApp ? (
              <StoreButtons project={project} lang={lang} size="sm" className="hidden sm:flex" />
            ) : (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm hidden sm:inline-flex"
              >
                {t.visitSite}
                <ArrowUpRight className="btn-arrow btn-arrow-diag size-4" aria-hidden="true" />
              </a>
            )}
            <button
              ref={closeRef}
              type="button"
              onClick={requestClose}
              className="icon-btn"
              aria-label={t.close}
            >
              <X className="size-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="px-4 pb-8 pt-3 sm:px-10 sm:pb-14 sm:pt-4">
          <div className="flex items-center gap-4 sm:gap-5">
            <ProjectMark project={project} size={52} data-morph="mark" />
            <h2
              id={titleId}
              data-morph="title"
              className="text-[clamp(2.1rem,6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.045em]"
            >
              {project.name}
            </h2>
          </div>
          <p data-morph="text" className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {project.tagline}
          </p>
          {isApp && (
            <div data-morph-in="1" className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <div className="flex gap-1.5">
                <TechChip id="ios" size="sm" />
                <TechChip id="android" size="sm" />
              </div>
              {project.downloads && <p className="text-[14px] text-muted">{project.downloads}</p>}
            </div>
          )}

          <div className="mt-8 sm:mt-10">
            {phones ? (
              <PhoneFan
                shots={phones}
                layout="row"
                priority
                labels={isApp && project.androidShots?.length ? { iphone: t.iphone, android: t.android } : null}
              />
            ) : (
              <Gallery
                shots={project.shots}
                index={shot}
                onChange={setShot}
                domain={project.domain}
                lang={lang}
                sizes="(min-width: 1120px) 1040px, 100vw"
              />
            )}
            {phones && !isApp && (
              <div data-morph-in="2" className="mt-8 sm:mt-10">
                <Gallery
                  shots={project.shots}
                  index={shot}
                  onChange={setShot}
                  domain={project.domain}
                  lang={lang}
                  sizes="(min-width: 1120px) 1040px, 100vw"
                  fadeIn={null}
                />
              </div>
            )}
          </div>

          <div data-morph-in="3" className="mt-12 grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
            <div>
              <h3 className="eyebrow">{t.overview}</h3>
              <p className="mt-4 text-[17px] leading-[1.75] text-fg/85">{project.overview}</p>

              <h3 className="eyebrow mt-12">{t.features}</h3>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-2xl bg-white/[0.02] p-4 text-[15px] leading-snug text-fg/85 shadow-[inset_0_0_0_1px_var(--color-line)]"
                  >
                    <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-soft">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="flex flex-col gap-8 lg:border-l lg:border-line lg:pl-12">
              <dl className="grid gap-7">
                <div>
                  <dt className="eyebrow">{t.type}</dt>
                  <dd className="mt-2 text-[15px]">{label}</dd>
                </div>
                {project.client && (
                  <div>
                    <dt className="eyebrow">{t.client}</dt>
                    <dd className="mt-2 text-[15px]">{project.client}</dd>
                  </div>
                )}
                <div>
                  <dt className="eyebrow">{isApp ? t.availableOn : t.website}</dt>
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
                  <dt className="eyebrow">{t.stack}</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((id) => (
                      <TechChip key={id} id={id} size="sm" />
                    ))}
                  </dd>
                </div>
              </dl>
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:flex-col">
                {isApp ? (
                  <StoreButtons
                    project={project}
                    lang={lang}
                    className="flex-col sm:flex-row lg:flex-col"
                    itemClassName="w-full justify-center sm:w-auto lg:w-full"
                  />
                ) : (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary w-full sm:w-auto lg:w-full"
                  >
                    {t.open(visitLabel)}
                    <ArrowUpRight className="btn-arrow btn-arrow-diag size-4" aria-hidden="true" />
                  </a>
                )}
                <Link href={caseStudyPath(slug, lang)} className="btn btn-secondary w-full sm:w-auto lg:w-full">
                  {t.caseStudy}
                  <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>

        <div data-morph-in="3" className="modal-cta sticky bottom-0 z-20 flex gap-2 px-4 pb-4 pt-6 sm:hidden">
          {isApp ? (
            <StoreButtons
              project={project}
              lang={lang}
              className="w-full flex-nowrap"
              itemClassName="min-w-0 flex-1 justify-center"
            />
          ) : (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary flex-1">
              {t.open(visitLabel)}
              <ArrowUpRight className="btn-arrow btn-arrow-diag size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </>
    ),
    [project, lang, shot, setShot, phones, requestClose]
  );

  return createPortal(
    <div ref={rootRef} className="project-modal fixed inset-0 z-[100]" style={{ "--accent": project.accent }}>
      <div ref={backdropRef} aria-hidden="true" className="absolute inset-0 bg-[#050507]/[0.86]" />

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
          className="relative isolate flex max-h-full w-full max-w-[1120px] flex-col overflow-hidden shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1),0_40px_120px_-30px_rgb(0_0_0/0.9)]"
        >
          <div ref={bgRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-surface">
            <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_80%_0%,color-mix(in_oklab,var(--accent)_16%,transparent),transparent_70%)]" />
          </div>
          <div ref={clonesRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-30" />

          <div ref={scrollerRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {body}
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
              <img src={ghost.src} alt="" decoding="sync" draggable={false} className="absolute inset-0 size-full object-cover object-top" />
            </div>
          </div>
        )}
        {ghost?.kind === "app" && (
          <>
            <div data-ghost-stage className="morph-stage absolute left-0 top-0" />
            {ghost.items.map((item) => (
              <DeviceGhost
                key={item.src}
                shot={item}
                device={item.device}
                data-ghost-phone=""
                data-src={item.src}
                className="absolute left-0 top-0 will-change-transform"
              />
            ))}
            <div data-ghost-shade className="morph-shade absolute left-0 top-0" />
          </>
        )}
      </div>
    </div>,
    document.body
  );
}
