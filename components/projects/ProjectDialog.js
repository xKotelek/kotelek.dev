"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { PROJECTS_BY_SLUG } from "@/lib/projects";
import ProjectModal from "@/components/projects/ProjectModal";

const ProjectDialogContext = createContext(null);
const PARAM = "project";

export function useProjectDialog() {
  return useContext(ProjectDialogContext);
}

function slugFromUrl() {
  const slug = new URLSearchParams(window.location.search).get(PARAM);
  return slug && PROJECTS_BY_SLUG[slug] ? slug : null;
}

function measure(el) {
  if (!el || !document.contains(el)) return null;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  const r = el.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  if (r.bottom <= 0 || r.top >= vh || r.width === 0) return null;
  return {
    top: Math.round(r.top),
    right: Math.round(vw - r.right),
    bottom: Math.round(vh - r.bottom),
    left: Math.round(r.left),
  };
}

export default function ProjectDialogProvider({ children }) {
  const [state, setState] = useState({ slug: null, shot: 0, origin: null });
  const pushedEntry = useRef(false);
  const returnFocus = useRef(null);
  const originEl = useRef(null);

  useEffect(() => {
    const sync = () => {
      const slug = slugFromUrl();
      if (!slug) pushedEntry.current = false;
      setState((prev) => {
        if (slug === prev.slug) return prev;
        if (slug) {
          originEl.current = null;
          return { slug, shot: 0, origin: null };
        }
        return { ...prev, slug: null, origin: measure(originEl.current) };
      });
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const open = useCallback((slug, shot = 0, trigger = null) => {
    returnFocus.current = trigger ?? document.activeElement;
    originEl.current = trigger?.closest?.(".project-card") ?? null;
    setState({ slug, shot, origin: measure(originEl.current) });
    const url = new URL(window.location.href);
    url.searchParams.set(PARAM, slug);
    window.history.pushState(null, "", url);
    pushedEntry.current = true;
  }, []);

  const close = useCallback(() => {
    if (pushedEntry.current) {
      pushedEntry.current = false;
      window.history.back();
      return;
    }
    setState((prev) => (prev.slug ? { ...prev, slug: null, origin: measure(originEl.current) } : prev));
    const url = new URL(window.location.href);
    url.searchParams.delete(PARAM);
    window.history.replaceState(null, "", url);
  }, []);

  const restoreFocus = useCallback(() => {
    const el = returnFocus.current;
    returnFocus.current = null;
    if (el && document.contains(el)) el.focus({ preventScroll: true });
  }, []);

  const value = useMemo(() => ({ open, close, selected: state.slug }), [open, close, state.slug]);

  const project = state.slug ? PROJECTS_BY_SLUG[state.slug] : null;

  return (
    <ProjectDialogContext.Provider value={value}>
      {children}
      <AnimatePresence custom={state.origin}>
        {project && (
          <ProjectModal
            key={project.slug}
            project={project}
            initialShot={state.shot}
            origin={state.origin}
            onClose={close}
            onUnmount={restoreFocus}
          />
        )}
      </AnimatePresence>
    </ProjectDialogContext.Provider>
  );
}
