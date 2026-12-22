"use client";
import { useId, useState } from "react";
import { rovingKeys } from "@/components/services/showcase/shared";

export default function ServiceFinder({ label, items, panels }) {
  const uid = useId();
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-8">
      <div role="tablist" aria-label={label} aria-orientation="vertical" className="flex flex-wrap gap-2 lg:flex-col lg:gap-1.5">
        {items.map((item, i) => {
          const on = i === active;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              id={`${uid}-tab-${i}`}
              aria-selected={on}
              aria-controls={`${uid}-panel-${i}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(event) => rovingKeys(event, i, items.length, setActive, true)}
              className={`group relative flex items-center gap-3 rounded-full px-4 py-2.5 text-left text-[14px] ring-1 transition-[background-color,color,box-shadow] duration-200 ease-in-out lg:rounded-2xl lg:px-5 lg:py-4 lg:text-[16px] ${
                on
                  ? "bg-accent/[0.12] text-fg ring-accent/50 shadow-[0_10px_40px_-20px_rgb(164_107_255/0.9)]"
                  : "bg-white/[0.02] text-muted ring-white/[0.08] hover:bg-white/[0.04] hover:text-fg"
              }`}
            >
              <span className={`hidden font-mono text-[12px] lg:inline ${on ? "text-accent-soft" : "text-subtle"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1">{item}</span>
              <span
                aria-hidden="true"
                className={`hidden h-px w-6 origin-left bg-accent-soft transition-transform duration-300 ease-in-out lg:block ${
                  on ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          );
        })}
      </div>
      <div className="grid">
        {panels.map((panel, i) => {
          const on = i === active;
          return (
            <div
              key={i}
              id={`${uid}-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`${uid}-tab-${i}`}
              aria-hidden={!on}
              inert={!on}
              className={`[grid-area:1/1] transition-[opacity,translate,filter] duration-[400ms] ease-in-out motion-reduce:transition-none ${
                on ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0 blur-[3px] motion-reduce:translate-y-0 motion-reduce:blur-none"
              }`}
            >
              {panel}
            </div>
          );
        })}
      </div>
    </div>
  );
}
