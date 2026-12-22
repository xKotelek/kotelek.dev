"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence } from "motion/react";
import { PROJECTS_BY_SLUG } from "@/lib/projects";
import ProjectModal from "@/components/projects/ProjectModal";

const ProjectDialogContext = createContext(null);
const PARAM = "project";
const IDLE = { selected: null, exiting: [], returned: null };

function createStore() {
  let snap = IDLE;
  const subs = new Set();
  return {
    get: () => snap,
    set: (next) => {
      snap = next;
      subs.forEach((fn) => fn());
    },
    subscribe: (fn) => {
      subs.add(fn);
      return () => subs.delete(fn);
    },
  };
}

export function useProjectDialog() {
  return useContext(ProjectDialogContext);
}

export function useProjectCard(slug) {
  const { store } = useContext(ProjectDialogContext);
  const isOpen = useSyncExternalStore(
    store.subscribe,
    () => {
      const s = store.get();
      return s.selected === slug || s.exiting.includes(slug);
    },
    () => false
  );
  const returned = useSyncExternalStore(
    store.subscribe,
    () => {
      const r = store.get().returned;
      return r?.slug === slug ? r : null;
    },
    () => null
  );
  return { isOpen, returned };
}

function slugFromUrl() {
  const slug = new URLSearchParams(window.location.search).get(PARAM);
  return slug && PROJECTS_BY_SLUG[slug] ? slug : null;
}

export default function ProjectDialogProvider({ children, lang = "en" }) {
  const [state, setState] = useState({ slug: null, shot: 0, returned: null });
  const [exiting, setExiting] = useState([]);
  const [store] = useState(createStore);
  const slugRef = useRef(null);
  slugRef.current = state.slug;
  const pushedEntry = useRef(false);
  const pendingUrl = useRef(null);
  const markExiting = useCallback((slug) => {
    if (slug) setExiting((list) => (list.includes(slug) ? list : [...list, slug]));
  }, []);
  const returnFocus = useRef(null);
  const originEl = useRef(null);
  const liveShot = useRef(0);

  useEffect(() => {
    const sync = () => {
      const slug = slugFromUrl();
      if (!slug) {
        pushedEntry.current = false;
        pendingUrl.current = null;
        markExiting(slugRef.current);
      }
      setState((prev) => {
        if (slug === prev.slug) return prev;
        if (slug) {
          originEl.current = null;
          liveShot.current = 0;
          return { slug, shot: 0, returned: null };
        }
        return { ...prev, slug: null, returned: { slug: prev.slug, shot: liveShot.current } };
      });
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const open = useCallback((slug, shot = 0, trigger = null) => {
    returnFocus.current = trigger ?? document.activeElement;
    originEl.current = trigger?.closest?.(".project-card") ?? null;
    liveShot.current = shot;
    setState({ slug, shot, returned: null });
    const url = new URL(window.location.href);
    url.searchParams.set(PARAM, slug);
    const pending = pendingUrl.current;
    pendingUrl.current = null;
    if (pending) {
      window.history.replaceState(null, "", url);
      pushedEntry.current = pending === "back";
      return;
    }
    window.history.pushState(null, "", url);
    pushedEntry.current = true;
  }, []);

  const close = useCallback(() => {
    markExiting(slugRef.current);
    setState((prev) =>
      prev.slug ? { ...prev, slug: null, returned: { slug: prev.slug, shot: liveShot.current } } : prev
    );
    if (slugFromUrl()) pendingUrl.current = pushedEntry.current ? "back" : "strip";
    pushedEntry.current = false;
  }, []);

  const settle = useCallback(() => {
    setExiting([]);
    const pending = pendingUrl.current;
    pendingUrl.current = null;
    if (pending === "back") {
      window.history.back();
      return;
    }
    if (pending === "strip") {
      const url = new URL(window.location.href);
      url.searchParams.delete(PARAM);
      window.history.replaceState(null, "", url);
    }
  }, []);

  const restoreFocus = useCallback(() => {
    const el = returnFocus.current;
    returnFocus.current = null;
    if (el && document.contains(el)) el.focus({ preventScroll: true });
  }, []);

  const trackShot = useCallback((value) => {
    liveShot.current = value;
  }, []);

  useLayoutEffect(() => {
    store.set({ selected: state.slug, exiting, returned: state.returned });
  }, [store, state.slug, exiting, state.returned]);

  const value = useMemo(() => ({ open, close, lang, store }), [open, close, lang, store]);

  const project = state.slug ? PROJECTS_BY_SLUG[state.slug] : null;

  return (
    <ProjectDialogContext.Provider value={value}>
      {children}
      <AnimatePresence onExitComplete={settle}>
        {project && (
          <ProjectModal
            key={project.slug}
            project={project}
            lang={lang}
            initialShot={state.shot}
            originRef={originEl}
            onShotChange={trackShot}
            onClose={close}
            onUnmount={restoreFocus}
          />
        )}
      </AnimatePresence>
    </ProjectDialogContext.Provider>
  );
}
