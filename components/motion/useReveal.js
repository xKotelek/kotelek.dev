"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

export const REVEAL_MARGIN = "0px 0px -10% 0px";

const pools = new Map();

function pool(margin) {
  let entry = pools.get(margin);
  if (entry) return entry;
  const targets = new Map();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        targets.get(entry.target)?.forEach((fn) => fn(entry));
      }
    },
    { rootMargin: margin, threshold: 0 }
  );
  entry = { io, targets };
  pools.set(margin, entry);
  return entry;
}

export function watch(node, fn, margin = REVEAL_MARGIN) {
  if (!node || typeof IntersectionObserver === "undefined") return () => {};
  const { io, targets } = pool(margin);
  let list = targets.get(node);
  if (!list) {
    list = new Set();
    targets.set(node, list);
    io.observe(node);
  }
  list.add(fn);
  return () => {
    list.delete(fn);
    if (list.size) return;
    targets.delete(node);
    io.unobserve(node);
  };
}

const pending = new Set();
let sweeping = false;

function sweep() {
  const limit = window.innerHeight * 0.9;
  for (const item of [...pending]) {
    const rect = item.node.getBoundingClientRect();
    if (!rect.width && !rect.height) continue;
    if (rect.bottom <= 0) item.show(true);
    else if (rect.top < limit) item.show(false);
  }
}

function listen() {
  if (sweeping) return;
  sweeping = true;
  if ("onscrollend" in window) {
    window.addEventListener("scrollend", sweep, { passive: true });
    return;
  }
  let timer = 0;
  window.addEventListener(
    "scroll",
    () => {
      clearTimeout(timer);
      timer = setTimeout(sweep, 160);
    },
    { passive: true }
  );
}

export function revealOnce(node, onShow, margin = REVEAL_MARGIN) {
  if (!node) return () => {};
  if (typeof IntersectionObserver === "undefined") {
    onShow(true);
    return () => {};
  }
  const item = { node, show: null };
  const stop = watch(
    node,
    (entry) => {
      const box = entry.boundingClientRect;
      const above = !entry.isIntersecting && (box.width > 0 || box.height > 0) && box.bottom <= 0;
      if (entry.isIntersecting || above) item.show(above);
    },
    margin
  );
  const finish = () => {
    pending.delete(item);
    stop();
  };
  item.show = (instant) => {
    if (!pending.has(item)) return;
    finish();
    onShow(instant);
  };
  pending.add(item);
  listen();
  return finish;
}

export function markShown(node, instant) {
  if (instant) node.setAttribute("data-instant", "");
  node.setAttribute("data-shown", "");
}

export function useRevealRef() {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || node.hasAttribute("data-shown")) return;
    return revealOnce(node, (instant) => markShown(node, instant));
  }, []);
  return ref;
}

const subscribeIntro = (notify) => {
  document.addEventListener("xk:intro", notify);
  return () => document.removeEventListener("xk:intro", notify);
};
const introSnapshot = () => document.documentElement.getAttribute("data-intro") !== "play";
const introServerSnapshot = () => false;

export function useIntroReady() {
  return useSyncExternalStore(subscribeIntro, introSnapshot, introServerSnapshot);
}

export default function useReveal({ margin = REVEAL_MARGIN } = {}) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  const ready = useIntroReady();
  useEffect(() => revealOnce(ref.current, () => setSeen(true), margin), [margin]);
  return [ref, seen && ready];
}
