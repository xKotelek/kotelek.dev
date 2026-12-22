"use client";
import { useId } from "react";
import { motion } from "motion/react";
import {
  Braces,
  Clock,
  CreditCard,
  Database,
  Landmark,
  Monitor,
  PackageCheck,
  Server,
  User,
  Webhook,
  Zap,
} from "lucide-react";
import { EASE_IN_OUT } from "@/lib/motion";
import { PlayToggle, StackedPanels, rovingKeys, useAutoplay, useShowcase } from "@/components/services/showcase/shared";

const ICONS = {
  user: User,
  card: CreditCard,
  bank: Landmark,
  server: Server,
  webhook: Webhook,
  package: PackageCheck,
  browser: Monitor,
  api: Braces,
  cache: Zap,
  database: Database,
  job: Clock,
};

const HOP = 0.75;
const INTERVAL = 5200;

function Connector({ index, step, hops, reduced }) {
  const order = hops.findIndex(([a, b]) => Math.min(a, b) === index);
  const live = order !== -1;
  const forward = live && hops[order][1] > hops[order][0];
  return (
    <div className="relative mt-[19px] h-[2px] min-w-2 flex-1 overflow-hidden rounded-full bg-white/[0.08] sm:mt-[23px]">
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-full bg-accent/50 transition-opacity duration-300 ease-in-out ${live ? "opacity-100" : "opacity-0"}`}
      />
      {live && !reduced && (
        <motion.span
          key={`${step}-${index}`}
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-[linear-gradient(90deg,transparent,#efe4ff,transparent)]"
          initial={{ x: forward ? "-100%" : "200%" }}
          animate={{ x: forward ? "200%" : "-100%" }}
          transition={{
            duration: HOP,
            delay: order * HOP,
            ease: EASE_IN_OUT,
            repeat: Infinity,
            repeatDelay: (hops.length - 1) * HOP + 0.5,
          }}
        />
      )}
    </div>
  );
}

function Node({ node, active }) {
  const Icon = ICONS[node.icon] ?? Server;
  return (
    <div className="flex w-[52px] shrink-0 flex-col items-center text-center sm:w-[92px]">
      <span
        className={`grid size-10 place-items-center rounded-xl ring-1 transition-[background-color,box-shadow,color,transform] duration-300 ease-in-out sm:size-12 ${
          active
            ? "scale-105 bg-accent/15 text-accent-soft shadow-[0_0_28px_-6px_rgb(164_107_255/0.8)] ring-accent/60"
            : "bg-white/[0.03] text-muted ring-white/10"
        }`}
      >
        <Icon className="size-[18px] sm:size-5" aria-hidden="true" />
      </span>
      <span className={`mt-2 text-[10.5px] font-medium leading-tight sm:text-[13px] ${active ? "text-fg" : "text-muted"}`}>
        {node.label}
      </span>
      <span className="mt-1 hidden text-[11.5px] leading-snug text-subtle sm:block">{node.sub}</span>
    </div>
  );
}

export default function FlowShowcase({ copy, ui }) {
  const uid = useId();
  const { ref, inView, reduced } = useShowcase(0.35);
  const { step, go, playing, running, toggle } = useAutoplay({
    count: copy.steps.length,
    interval: INTERVAL,
    active: inView,
    reduced,
  });
  const current = copy.steps[step];
  const lit = new Set(current.hops.flat());

  return (
    <div ref={ref} className="panel overflow-hidden p-4 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">{copy.label}</p>
        <PlayToggle playing={playing} onToggle={toggle} labels={ui} />
      </div>

      <div className="mt-7 flex items-start" role="img" aria-label={copy.diagramLabel}>
        {copy.nodes.map((node, i) => (
          <div key={node.label} className={`flex items-start ${i < copy.nodes.length - 1 ? "flex-1" : ""}`}>
            <Node node={node} active={lit.has(i)} />
            {i < copy.nodes.length - 1 && <Connector index={i} step={step} hops={current.hops} reduced={reduced} />}
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-5 border-t border-line pt-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-8">
        <div
          role="tablist"
          aria-label={copy.stepsLabel}
          aria-orientation="vertical"
          className="grid grid-cols-[repeat(var(--n),minmax(0,1fr))] gap-1.5 lg:grid-cols-1"
          style={{ "--n": copy.steps.length }}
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
                onKeyDown={(event) => rovingKeys(event, i, copy.steps.length, go, true)}
                className={`relative flex h-10 items-center justify-center gap-3 overflow-hidden rounded-xl px-2 text-left text-[13.5px] transition-colors duration-200 ease-in-out lg:h-11 lg:justify-start lg:px-3.5 ${
                  on ? "bg-white/[0.06] text-fg ring-1 ring-white/12" : "text-muted hover:bg-white/[0.03] hover:text-fg"
                }`}
              >
                <span className={`font-mono text-[12px] ${on ? "text-accent-soft" : "text-subtle"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="sr-only lg:not-sr-only lg:truncate">{item.title}</span>
                {on && running && (
                  <motion.span
                    key={`p-${step}`}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent/70"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: INTERVAL / 1000, ease: EASE_IN_OUT }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${step}`}>
          <StackedPanels
            active={step}
            items={copy.steps.map((item) => (
              <div key={item.title}>
                <h3 className="text-[18px] font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>
                <pre className="mt-4 whitespace-pre-wrap break-words rounded-xl bg-black/40 p-4 font-mono text-[12px] leading-relaxed text-accent-soft/90 ring-1 ring-white/[0.06]">
                  <code>{item.code.join("\n")}</code>
                </pre>
              </div>
            ))}
          />
        </div>
      </div>
    </div>
  );
}
