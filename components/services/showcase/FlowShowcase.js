"use client";
import { useEffect, useId, useRef, useState } from "react";
import {
  BadgeCheck,
  Braces,
  Calculator,
  CreditCard,
  Layers,
  Repeat,
  Server,
  ShoppingBag,
  User,
  Warehouse,
  Webhook,
} from "lucide-react";
import { PlayToggle, StackedPanels, rovingKeys, runHops, useShowcase } from "@/components/services/showcase/shared";

const ICONS = {
  user: User,
  card: CreditCard,
  billing: Repeat,
  webhook: Webhook,
  access: BadgeCheck,
  store: ShoppingBag,
  api: Braces,
  queue: Layers,
  warehouse: Warehouse,
  accounting: Calculator,
};

const LAYOUTS = {
  line: {
    box: "h-[118px] sm:h-[150px]",
    positions: [
      [10, 26],
      [30, 26],
      [50, 26],
      [70, 26],
      [90, 26],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  hub: {
    box: "h-[214px] sm:h-[250px]",
    positions: [
      [10, 40],
      [36, 40],
      [62, 40],
      [89, 13],
      [89, 67],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
    ],
  },
};

const STEP_MS = 4600;

const STATUS_TONE = {
  queued: "text-muted ring-white/15",
  running: "text-accent-soft ring-accent/40 bg-accent/10",
  retry: "text-warning ring-warning/35 bg-warning/10",
  done: "text-success ring-success/35 bg-success/10",
};

function usesEdge(path, [a, b]) {
  for (let k = 1; k < path.length; k += 1) {
    const x = path[k - 1];
    const y = path[k];
    if ((x === a && y === b) || (x === b && y === a)) return true;
  }
  return false;
}

function Node({ node, x, y, onPath, lit, glowRef }) {
  const Icon = ICONS[node.icon] ?? Server;
  return (
    <div
      className="absolute z-10 flex w-[66px] -translate-x-1/2 -translate-y-5 flex-col items-center text-center sm:w-[112px] sm:-translate-y-6"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <span className="relative grid size-10 place-items-center rounded-xl bg-surface text-muted ring-1 ring-white/10 sm:size-12">
        <span
          ref={glowRef}
          aria-hidden="true"
          className={`absolute inset-0 rounded-xl bg-accent/15 shadow-[0_0_28px_-6px_rgb(164_107_255/0.8)] ring-1 ring-accent/60 transition-opacity duration-200 ease-in-out ${
            lit ? "opacity-100" : "opacity-0"
          }`}
        />
        <Icon className={`relative size-[18px] sm:size-5 ${onPath ? "text-accent-soft" : ""}`} aria-hidden="true" />
      </span>
      <span className={`mt-2 text-[10.5px] font-medium leading-tight sm:text-[13px] ${onPath ? "text-fg" : "text-muted"}`}>
        {node.label}
      </span>
      <span className="mt-1 hidden text-[11.5px] leading-snug text-subtle sm:block">{node.sub}</span>
    </div>
  );
}

function Jobs({ jobs, statuses, label }) {
  return (
    <div className="mt-4 rounded-xl bg-black/40 p-3 ring-1 ring-white/[0.06] sm:p-4">
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">{label}</p>
      <ul className="mt-2 grid gap-1.5">
        {jobs.map((job) => (
          <li key={job.name} className="flex items-center justify-between gap-3 font-mono text-[12px]">
            <span className="min-w-0 truncate text-fg/90">{job.name}</span>
            <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] ring-1 ${STATUS_TONE[job.status]}`}>
              {statuses[job.status]}
              {job.note ? ` · ${job.note}` : ""}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FlowShowcase({ copy, ui }) {
  const uid = useId();
  const layout = LAYOUTS[copy.layout] ?? LAYOUTS.line;
  const { ref, active, reduced } = useShowcase(0.35);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(null);
  const [run, setRun] = useState(0);
  const packet = useRef(null);
  const warn = useRef(null);
  const bar = useRef(null);
  const glows = useRef([]);
  const was = useRef(false);
  const count = copy.steps.length;
  const wanted = playing ?? !reduced;
  const current = copy.steps[step];

  useEffect(() => {
    if (active && !was.current && wanted) setStep(0);
    was.current = active;
  }, [active, wanted]);

  useEffect(() => {
    if (!active || !reduced || !wanted) return undefined;
    const id = setTimeout(() => setStep((s) => (s + 1) % count), 4200);
    return () => clearTimeout(id);
  }, [active, reduced, wanted, step, count]);

  useEffect(() => {
    if (!active || reduced) return undefined;
    return runHops({
      packet: packet.current,
      warn: warn.current,
      glows: glows.current,
      bar: wanted ? bar.current : null,
      positions: layout.positions,
      path: current.path,
      fail: current.fail ?? -1,
      keep: !wanted,
      min: wanted ? STEP_MS : 0,
      onDone: wanted ? () => setStep((s) => (s + 1) % count) : undefined,
    });
  }, [active, reduced, wanted, step, run, current, layout, count]);

  const go = (i) => {
    setPlaying(false);
    setStep(i);
    setRun((r) => r + 1);
  };

  const onPath = new Set(current.path);

  return (
    <div ref={ref} className="panel overflow-hidden p-4 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">{copy.label}</p>
        <PlayToggle playing={wanted} onToggle={() => setPlaying(!wanted)} labels={ui} />
      </div>

      <div className={`relative mt-6 ${layout.box}`} role="img" aria-label={copy.diagramLabel}>
        <svg className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
          {layout.edges.map((edge) => {
            const [a, b] = edge;
            const [x1, y1] = layout.positions[a];
            const [x2, y2] = layout.positions[b];
            const lit = usesEdge(current.path, edge);
            return (
              <g key={`${a}-${b}`}>
                <line x1={`${x1}%`} y1={`${y1}%`} x2={`${x2}%`} y2={`${y2}%`} stroke="rgb(255 255 255 / 0.08)" strokeWidth="2" />
                <line
                  x1={`${x1}%`}
                  y1={`${y1}%`}
                  x2={`${x2}%`}
                  y2={`${y2}%`}
                  stroke="rgb(164 107 255 / 0.55)"
                  strokeWidth="2"
                  className={`transition-opacity duration-300 ease-in-out ${lit ? "opacity-100" : "opacity-0"}`}
                />
              </g>
            );
          })}
        </svg>
        {!reduced && (
          <div ref={packet} aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 will-change-transform">
            <span className="absolute left-0 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#efe4ff] shadow-[0_0_14px_3px_rgb(164_107_255/0.75)]" />
            <span
              ref={warn}
              className="absolute left-0 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-warning opacity-0 shadow-[0_0_14px_3px_rgb(251_191_36/0.6)]"
            />
          </div>
        )}
        {copy.nodes.map((node, i) => (
          <Node
            key={node.label}
            node={node}
            x={layout.positions[i][0]}
            y={layout.positions[i][1]}
            onPath={onPath.has(i)}
            lit={reduced && onPath.has(i)}
            glowRef={(el) => {
              glows.current[i] = el;
            }}
          />
        ))}
      </div>

      <div className="mt-6 grid gap-5 border-t border-line pt-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-8">
        <div
          role="tablist"
          aria-label={copy.stepsLabel}
          aria-orientation="vertical"
          className="grid grid-cols-[repeat(var(--n),minmax(0,1fr))] gap-1.5 lg:grid-cols-1"
          style={{ "--n": count }}
        >
          {copy.steps.map((item, i) => {
            const on = i === step;
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                id={`${uid}-tab-${i}`}
                aria-selected={on}
                aria-controls={`${uid}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => go(i)}
                onKeyDown={(event) => rovingKeys(event, i, count, go, true)}
                className={`relative flex h-10 items-center justify-center gap-3 overflow-hidden rounded-xl px-2 text-left text-[13.5px] transition-colors duration-200 ease-in-out lg:h-11 lg:justify-start lg:px-3.5 ${
                  on ? "bg-white/[0.06] text-fg ring-1 ring-white/12" : "text-muted hover:bg-white/[0.03] hover:text-fg"
                }`}
              >
                <span className={`font-mono text-[12px] ${on ? "text-accent-soft" : "text-subtle"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="sr-only lg:not-sr-only lg:truncate">{item.title}</span>
                {on && wanted && !reduced && (
                  <span
                    ref={bar}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent/70"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${step}`} className="min-w-0">
          <StackedPanels
            active={step}
            items={copy.steps.map((item) => (
              <div key={item.title}>
                <h3 className="text-[18px] font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>
                {item.jobs ? (
                  <Jobs jobs={item.jobs} statuses={copy.statuses} label={copy.queueLabel} />
                ) : (
                  <pre className="mt-4 whitespace-pre-wrap rounded-xl [overflow-wrap:anywhere] bg-black/40 p-4 font-mono text-[12px] leading-relaxed text-accent-soft/90 ring-1 ring-white/[0.06]">
                    <code>{item.code.join("\n")}</code>
                  </pre>
                )}
              </div>
            ))}
          />
        </div>
      </div>
    </div>
  );
}
