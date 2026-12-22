"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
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

export function useShowcase(amount = 0.3) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount });
  const reduced = useReduced();
  return { ref, inView, reduced };
}

export function useAutoplay({ count, interval, active, reduced }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(null);
  const wanted = playing ?? !reduced;
  const running = wanted && active;

  useEffect(() => {
    if (!running) return undefined;
    const id = setTimeout(() => setStep((s) => (s + 1) % count), interval);
    return () => clearTimeout(id);
  }, [running, step, count, interval]);

  const go = useCallback((next) => {
    setPlaying(false);
    setStep(next);
  }, []);

  const toggle = useCallback(() => setPlaying(!wanted), [wanted]);

  return { step, setStep, go, playing: wanted, running, toggle };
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
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted ring-1 ring-white/10">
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
            className={`[grid-area:1/1] transition-[opacity,translate,filter] duration-300 ease-in-out motion-reduce:transition-none ${
              on ? "opacity-100" : "pointer-events-none translate-y-1 opacity-0 blur-[2px] motion-reduce:translate-y-0 motion-reduce:blur-none"
            }`}
          >
            {item}
          </div>
        );
      })}
    </div>
  );
}
