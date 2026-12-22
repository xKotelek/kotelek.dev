"use client";
import { useRef, useSyncExternalStore } from "react";
import { useInView } from "motion/react";
import { Pause, Play } from "lucide-react";

const REDUCE = "(prefers-reduced-motion: reduce)";

function subscribeReduced(callback) {
  const query = window.matchMedia(REDUCE);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function useReduced() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCE).matches,
    () => false,
  );
}

function subscribeVisible(callback) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

export function usePageVisible() {
  return useSyncExternalStore(
    subscribeVisible,
    () => document.visibilityState === "visible",
    () => true,
  );
}

export function useShowcase(amount = 0.3) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount });
  const reduced = useReduced();
  const visible = usePageVisible();
  return { ref, inView, reduced, active: inView && visible };
}

export const HOP_MS = 560;
const HOLD_MS = 160;
const FADE_MS = 180;
const TRAVEL = "ease-in-out";

export function hopSchedule(path, { hop = HOP_MS, hold = HOLD_MS, tail = 1100, min = 0 } = {}) {
  const depart = [];
  const arrive = [FADE_MS];
  let t = FADE_MS;
  for (let k = 1; k < path.length; k += 1) {
    if (k > 1) t += hold;
    depart.push(t);
    t += hop;
    arrive.push(t);
  }
  return { depart, arrive, end: t, total: Math.max(t + tail, min) };
}

const at = (positions, node) => `translate(${positions[node][0]}%, ${positions[node][1]}%)`;

export function runHops({ packet, warn, glows = [], bar, positions, path, fail = -1, keep = true, onDone, ...timing }) {
  if (!packet || typeof packet.animate !== "function") return () => {};
  const { depart, arrive, end, total } = hopSchedule(path, timing);
  const o = (ms) => Math.min(1, ms / total);
  const frames = [
    { offset: 0, transform: at(positions, path[0]), opacity: 0 },
    { offset: o(FADE_MS), transform: at(positions, path[0]), opacity: 1 },
  ];
  depart.forEach((d, k) => {
    frames.push({ offset: o(d), transform: at(positions, path[k]), opacity: 1, easing: TRAVEL });
    frames.push({ offset: o(arrive[k + 1]), transform: at(positions, path[k + 1]), opacity: 1 });
  });
  frames.push({ offset: o(end + FADE_MS), transform: at(positions, path[path.length - 1]), opacity: 0 });
  frames.push({ offset: 1, transform: at(positions, path[path.length - 1]), opacity: 0 });

  const anims = [packet.animate(frames, { duration: total, fill: "both" })];

  if (warn && fail >= 0 && fail < depart.length) {
    anims.push(
      warn.animate(
        [
          { offset: 0, opacity: 0 },
          { offset: o(depart[fail]), opacity: 0 },
          { offset: o(depart[fail] + FADE_MS), opacity: 1 },
          { offset: o(end), opacity: 1 },
          { offset: 1, opacity: 1 },
        ],
        { duration: total, fill: "both" },
      ),
    );
  }

  const first = new Map();
  path.forEach((node, k) => {
    if (!first.has(node)) first.set(node, k === 0 ? 0 : arrive[k]);
  });
  first.forEach((time, node) => {
    const el = glows[node];
    if (!el) return;
    const on = o(time + FADE_MS);
    anims.push(
      el.animate(
        [
          { offset: 0, opacity: 0 },
          { offset: o(time), opacity: 0 },
          { offset: on, opacity: 1 },
          { offset: keep ? 1 : Math.max(on, o(total - 240)), opacity: 1 },
          { offset: 1, opacity: keep ? 1 : 0 },
        ],
        { duration: total, fill: "both" },
      ),
    );
  });

  if (bar) {
    anims.push(bar.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: total, easing: TRAVEL, fill: "both" }));
  }

  const start = document.timeline.currentTime;
  anims.forEach((anim) => {
    anim.startTime = start;
  });

  let live = true;
  anims[0].onfinish = () => {
    if (live && onDone) onDone();
  };

  return () => {
    live = false;
    anims.forEach((anim) => anim.cancel());
  };
}

export function rovingKeys(event, index, count, onMove, vertical = false) {
  const prev = vertical ? "ArrowUp" : "ArrowLeft";
  const next = vertical ? "ArrowDown" : "ArrowRight";
  let target = null;
  if (event.key === next || (!vertical && event.key === "ArrowDown") || (vertical && event.key === "ArrowRight")) {
    target = (index + 1) % count;
  } else if (event.key === prev || (!vertical && event.key === "ArrowUp") || (vertical && event.key === "ArrowLeft")) {
    target = (index - 1 + count) % count;
  } else if (event.key === "Home") {
    target = 0;
  } else if (event.key === "End") {
    target = count - 1;
  }
  if (target === null) return;
  event.preventDefault();
  onMove(target);
  const list = event.currentTarget.parentElement;
  const buttons = list ? list.querySelectorAll("[role='tab']") : [];
  buttons[target]?.focus();
}

export function SampleBadge({ children }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted ring-1 ring-white/10">
      <span className="size-1.5 rounded-full bg-accent-soft" aria-hidden="true" />
      {children}
    </span>
  );
}

export function PlayToggle({ playing, onToggle, labels }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={!playing}
      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white/[0.04] px-3 text-[12.5px] text-muted ring-1 ring-white/10 transition-colors duration-200 ease-in-out hover:text-fg hover:ring-white/20"
    >
      {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
      {playing ? labels.pause : labels.play}
    </button>
  );
}

export function Segmented({ options, value, onChange, label, size = "md" }) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-full bg-white/[0.03] p-1 ring-1 ring-white/10">
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={`relative inline-flex items-center gap-1.5 rounded-full font-medium transition-colors duration-200 ease-in-out ${
              size === "sm" ? "h-7 px-3 text-[12.5px]" : "h-8 px-3.5 text-[13px]"
            } ${active ? "bg-white/[0.09] text-fg shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]" : "text-muted hover:text-fg"}`}
          >
            {option.icon}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function StackedPanels({ active, items, className = "" }) {
  return (
    <div className={`grid ${className}`}>
      {items.map((item, i) => {
        const on = i === active;
        return (
          <div
            key={i}
            aria-hidden={!on}
            inert={!on}
            className={`min-w-0 [grid-area:1/1] transition-[opacity,translate] ease-in-out motion-reduce:transition-none ${
              on ? "opacity-100 delay-75 duration-300" : "pointer-events-none translate-y-1 opacity-0 duration-200 motion-reduce:translate-y-0"
            }`}
          >
            {item}
          </div>
        );
      })}
    </div>
  );
}
