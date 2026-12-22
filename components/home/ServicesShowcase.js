"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import TechChip from "@/components/TechChip";
import Spotlight from "@/components/motion/Spotlight";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { useIntroReady } from "@/components/motion/useReveal";
import { INDICATOR_TRANSITION } from "@/lib/motion";

const pad = (n) => String(n).padStart(2, "0");
const at = (n) => ({ "--i": n });

function Proof({ items, label }) {
  if (!items.length) return <span />;
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13.5px]">
      <span className="text-subtle">{label}</span>
      {items.map((project) => (
        <Link
          key={project.slug}
          href={project.href}
          className="link-underline inline-flex items-center gap-1.5 text-fg/85 transition-colors hover:text-fg"
        >
          <span aria-hidden="true" className="size-1.5 rounded-full" style={{ background: project.accent }} />
          {project.name}
        </Link>
      ))}
    </div>
  );
}

function VisualSlot({ show, on, children }) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!show) {
      setArmed(false);
      return;
    }
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setArmed(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [show]);

  return (
    <div className="h-full" data-on={show && on && armed}>
      {show ? children : null}
    </div>
  );
}

function Panel({ item, visual, index, total, on, rich, live, t }) {
  return (
    <article
      className="svc-panel [grid-area:1/1]"
      data-active={on}
      aria-hidden={!on}
      inert={!on}
    >
      <div className="relative h-[208px] border-b border-line">
        <VisualSlot show={rich} on={on && live}>
          {visual}
        </VisualSlot>
      </div>
      <div className="p-6 xl:p-7">
        <p className="svc-in eyebrow" style={at(0)}>
          <span className="eyebrow-index">{pad(index + 1)}</span>/ {pad(total)}
        </p>
        <h3 className="svc-in mt-3 text-2xl font-semibold tracking-[-0.03em]" style={at(1)}>
          {item.title}
        </h3>
        {item.summary && (
          <p className="svc-in mt-2 text-[15px] leading-relaxed text-muted" style={at(2)}>
            {item.summary}
          </p>
        )}
        {item.builds.length > 0 && (
          <div className="svc-in mt-5" style={at(3)}>
            <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-subtle">{t.builds}</p>
            <ul className="mt-3 grid gap-2">
              {item.builds.map((build) => (
                <li key={build} className="flex items-center gap-2.5 text-[14.5px] text-fg/90">
                  <span className="svc-check" aria-hidden="true" />
                  {build}
                </li>
              ))}
            </ul>
          </div>
        )}
        {item.tech.length > 0 && (
          <div className="svc-in mt-5 h-[62px] overflow-hidden" style={at(4)}>
            {rich && (
              <ul className="flex flex-wrap gap-1.5" aria-label={t.stack}>
                {item.tech.map((id) => (
                  <li key={id}>
                    <TechChip id={id} size="sm" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        <div
          className="svc-in mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5"
          style={at(5)}
        >
          <Proof items={item.proof} label={t.proof} />
          <Link href={item.href} className="btn btn-primary btn-sm btn-shine group">
            {t.more}
            <span className="sr-only">: {item.title}</span>
            <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function Showcase({ items, visuals, t }) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(-1);
  const activeRef = useRef(0);

  const select = (i) => {
    if (i === activeRef.current) return;
    setPrev(activeRef.current);
    activeRef.current = i;
    setActive(i);
  };

  useEffect(() => {
    if (prev < 0) return;
    const id = setTimeout(() => setPrev(-1), 600);
    return () => clearTimeout(id);
  }, [prev, active]);
  const indicator = useId();
  const stageRef = useRef(null);
  const seen = useInView(stageRef, { once: true, amount: 0.35 });
  const ready = useIntroReady();

  return (
    <div className="mt-14 hidden gap-6 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start xl:gap-8">
      <div>
        <Stagger as="ul" stagger={0.045} delay={0.05} className="flex flex-col">
          {items.map((item, i) => {
            const on = i === active;
            return (
              <StaggerItem as="li" key={item.slug} className="border-b border-line first:border-t">
                <Link
                  href={item.href}
                  className="svc-row group"
                  data-active={on}
                  onPointerMove={(e) => e.pointerType === "mouse" && select(i)}
                  onFocus={() => select(i)}
                >
                  {on && (
                    <motion.span
                      layoutId={indicator}
                      className="svc-row-bg"
                      transition={INDICATOR_TRANSITION}
                      aria-hidden="true"
                    />
                  )}
                  <span className="svc-row-index">{pad(i + 1)}</span>
                  <span className="svc-row-title">{item.title}</span>
                  <span className="svc-row-arrow" aria-hidden="true">
                    <ArrowUpRight className="size-4" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
        <Reveal
          delay={0.2}
          className="mt-6 flex items-center justify-between gap-5 rounded-[20px] border border-dashed border-line-strong p-5"
        >
          <div>
            <p className="text-[15px] font-semibold tracking-[-0.015em]">{t.unsure.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{t.unsure.text}</p>
          </div>
          <Link href={t.unsure.href} className="btn btn-secondary btn-sm group shrink-0">
            {t.unsure.cta}
            <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>

      <Reveal scale={0.97} y={28} delay={0.08}>
        <Spotlight ref={stageRef} className="svc-stage panel spot" data-spot="">
          <div className="grid">
            {items.map((item, i) => (
              <Panel
                key={item.slug}
                item={item}
                visual={visuals[item.slug]}
                index={i}
                total={items.length}
                on={i === active}
                rich={i === active || i === prev}
                live={seen && ready}
                t={t}
              />
            ))}
          </div>
        </Spotlight>
      </Reveal>
    </div>
  );
}

function Rail({ items, visuals, t }) {
  const railRef = useRef(null);
  const thumbRef = useRef(null);
  const frame = useRef(0);
  const [view, setView] = useState({ index: 0, per: 1 });
  const seen = useInView(railRef, { once: true, amount: 0.35 });
  const ready = useIntroReady();
  const count = items.length + 1;

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let metrics = null;
    const measure = () => {
      const card = rail.firstElementChild;
      if (!card) return null;
      const styles = getComputedStyle(rail);
      const gap = parseFloat(styles.columnGap) || 0;
      const inner = rail.clientWidth - (parseFloat(styles.paddingLeft) || 0) - (parseFloat(styles.paddingRight) || 0);
      const step = card.getBoundingClientRect().width + gap;
      const max = rail.scrollWidth - rail.clientWidth;
      const fraction = Math.min(1, rail.clientWidth / rail.scrollWidth);
      if (thumbRef.current) thumbRef.current.style.width = `${(fraction * 100).toFixed(2)}%`;
      return { step, max, fraction, per: Math.max(1, Math.round((inner + gap) / step)) };
    };
    const update = () => {
      frame.current = 0;
      if (!metrics) metrics = measure();
      if (!metrics) return;
      const { step, max, fraction, per } = metrics;
      const left = rail.scrollLeft;
      const progress = max > 0 ? left / max : 0;
      if (thumbRef.current) {
        thumbRef.current.style.transform = `translate3d(${(progress * (1 / fraction - 1) * 100).toFixed(2)}%, 0, 0)`;
      }
      const index = left >= max - 2 ? count - per : Math.round(left / step);
      setView((v) => (v.index === index && v.per === per ? v : { index, per }));
    };
    const schedule = () => {
      if (!frame.current) frame.current = requestAnimationFrame(update);
    };
    const resize = () => {
      metrics = null;
      schedule();
    };
    update();
    const observer = new ResizeObserver(resize);
    observer.observe(rail);
    rail.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame.current);
      observer.disconnect();
      rail.removeEventListener("scroll", schedule);
    };
  }, [count]);

  const live = seen && ready;

  return (
    <div className="mt-10 lg:hidden">
      <div
        ref={railRef}
        className="snap-rail -mx-[clamp(20px,4vw,40px)] flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[clamp(20px,4vw,40px)] px-[clamp(20px,4vw,40px)] pb-1"
      >
        {items.map((item, i) => {
          const on = live && i >= view.index && i < view.index + view.per;
          const near = i >= view.index - 1 && i <= view.index + view.per;
          return (
            <Link
              key={item.slug}
              href={item.href}
              className="svc-card panel group flex w-[84%] max-w-[420px] shrink-0 snap-start flex-col overflow-hidden sm:w-[calc(50%-8px)]"
              data-active={on}
            >
              <div className="relative h-[176px] border-b border-line">
                <VisualSlot show={near} on={on}>
                  {visuals[item.slug]}
                </VisualSlot>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="font-mono text-xs text-subtle">
                  <span className="text-accent-soft">{pad(i + 1)}</span> / {pad(items.length)}
                </span>
                <h3 className="mt-2 text-[19px] font-semibold tracking-[-0.025em]">{item.title}</h3>
                {item.summary && <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{item.summary}</p>}
                {item.tech.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t.stack}>
                    {item.tech.slice(0, 3).map((id) => (
                      <li key={id}>
                        <TechChip id={id} size="sm" />
                      </li>
                    ))}
                  </ul>
                )}
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-medium text-accent-soft">
                  {t.more}
                  <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          );
        })}
        <div className="flex w-[84%] max-w-[420px] shrink-0 snap-start flex-col justify-between gap-6 rounded-[var(--radius-panel)] border border-dashed border-line-strong p-6 sm:w-[calc(50%-8px)]">
          <div>
            <p className="text-[19px] font-semibold tracking-[-0.025em]">{t.unsure.title}</p>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{t.unsure.text}</p>
          </div>
          <Link href={t.unsure.href} className="btn btn-secondary btn-sm group w-fit">
            {t.unsure.cta}
            <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-4" aria-hidden="true">
        <span className="font-mono text-xs tabular-nums text-subtle">
          <span className="text-fg">{pad(Math.min(view.index + 1, count))}</span> / {pad(count)}
        </span>
        <span className="relative h-px flex-1 overflow-hidden bg-white/10">
          <span ref={thumbRef} className="svc-rail-thumb" />
        </span>
      </div>
    </div>
  );
}

export default function ServicesShowcase({ items, visuals, t }) {
  return (
    <>
      <Showcase items={items} visuals={visuals} t={t} />
      <Rail items={items} visuals={visuals} t={t} />
    </>
  );
}
