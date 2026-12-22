"use client";
import { useId, useRef, useState } from "react";
import { Plus } from "lucide-react";

export default function ServiceFaq({ items }) {
  const uid = useId();
  const [open, setOpen] = useState(() => new Set());
  const list = useRef(null);

  const toggle = (i) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const move = (event, i) => {
    const keys = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const target = (keys[event.key] + items.length) % items.length;
    list.current?.querySelectorAll("[data-faq-button]")[target]?.focus();
  };

  return (
    <div ref={list} className="border-t border-line">
      {items.map((item, i) => {
        const on = open.has(i);
        const button = `${uid}-q${i}`;
        const panel = `${uid}-a${i}`;
        return (
          <div key={item.q} className="border-b border-line">
            <h3 className="m-0">
              <button
                id={button}
                type="button"
                data-faq-button=""
                aria-expanded={on}
                aria-controls={panel}
                onClick={() => toggle(i)}
                onKeyDown={(event) => move(event, i)}
                className="group flex w-full items-start justify-between gap-6 py-5 text-left text-[17px] font-medium leading-snug transition-colors duration-200 ease-in-out hover:text-white"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ring-1 transition-[rotate,background-color,color,box-shadow] duration-300 ease-in-out motion-reduce:transition-none ${
                    on ? "rotate-45 bg-accent/15 text-accent-soft ring-accent/50" : "text-subtle ring-white/10 group-hover:text-fg"
                  }`}
                >
                  <Plus className="size-3.5" />
                </span>
              </button>
            </h3>
            <div
              id={panel}
              role="region"
              aria-labelledby={button}
              inert={!on}
              className={`grid transition-[grid-template-rows,opacity] duration-[350ms] ease-in-out motion-reduce:transition-none ${
                on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <p
                  className={`max-w-2xl pb-6 pr-8 text-[15px] leading-relaxed text-muted transition-[translate,filter] duration-[350ms] ease-in-out motion-reduce:transition-none ${
                    on ? "translate-y-0 blur-none" : "-translate-y-1.5 blur-[2px] motion-reduce:translate-y-0 motion-reduce:blur-none"
                  }`}
                >
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
