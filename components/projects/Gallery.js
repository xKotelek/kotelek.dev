"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useShotSwap, shotStyle } from "@/components/projects/BrowserFrame";
import { projectUi } from "@/components/projects/ui";
import { INDICATOR_TRANSITION } from "@/lib/motion";

export default function Gallery({ slug, shots, index, onChange, domain, sizes, fadeIn = "2", lang = "en" }) {
  const t = projectUi(lang);
  const count = shots.length;
  const { stack, shown, refFor, reduced } = useShotSwap(index);
  const [initial] = useState(index);
  const thumbsRef = useRef(null);
  const firstRun = useRef(true);
  const swipe = useRef(null);
  const [mounted, setMounted] = useState(() => new Set(neighbours(index, count)));

  useEffect(() => {
    setMounted((prev) => {
      const next = new Set(prev);
      neighbours(index, count).forEach((i) => next.add(i));
      return next.size === prev.size ? prev : next;
    });
  }, [index, count]);

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const strip = thumbsRef.current;
    const thumb = strip?.querySelector(`[data-index="${index}"]`);
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2;
    strip.scrollTo({ left, behavior: "smooth" });
  }, [index]);

  const go = (delta) => onChange((index + delta + count) % count);

  const onTouchStart = (e) => {
    if (count < 2) return;
    const t = e.touches[0];
    swipe.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
  };

  return (
    <div>
      <div data-gallery-frame className="browser-frame group/gallery">
        <div className="browser-bar">
          <span className="browser-dot" aria-hidden="true" />
          <span className="browser-dot" aria-hidden="true" />
          <span className="browser-dot" aria-hidden="true" />
          <span className="browser-url" aria-hidden="true">
            {domain}
          </span>
          <span className="gallery-count w-[38px] text-right font-mono text-[11px] tabular-nums text-subtle" aria-live="polite">
            {count > 1 && (
              <>
                <span className="sr-only">{`${t.screenshot} `}</span>
                {index + 1}
                <span aria-hidden="true">/</span>
                <span className="sr-only">{` ${t.of} `}</span>
                {count}
              </>
            )}
          </span>
        </div>

        <div
          className="relative aspect-[16/10] touch-pan-y overflow-hidden bg-surface-2"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {shots.map((shot, i) =>
            mounted.has(i) || stack.includes(i) ? (
              <Image
                key={shot.src}
                ref={refFor(i)}
                src={shot.src}
                alt={shot.alt}
                fill
                unoptimized
                sizes={sizes}
                priority={i === initial}
                loading={i === initial ? undefined : "eager"}
                draggable={false}
                aria-hidden={i !== shown || undefined}
                style={shotStyle(i, stack, reduced, false)}
                className={`gallery-shot object-cover object-top ${i === shown ? "is-active" : ""}`}
              />
            ) : null
          )}

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className="gallery-arrow left-3 sm:left-4"
                aria-label={t.prev}
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="gallery-arrow right-3 sm:right-4"
                aria-label={t.next}
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>

      {count > 1 && (
        <motion.div
          ref={thumbsRef}
          layoutScroll
          data-morph-in={fadeIn ?? undefined}
          className="thumb-strip -mx-1.5 mt-3 flex gap-3 overflow-x-auto p-1.5"
          role="group"
          aria-label={t.shots}
        >
          {shots.map((shot, i) => {
            const active = i === index;
            return (
              <button
                key={shot.src}
                type="button"
                data-index={i}
                onClick={() => onChange(i)}
                aria-pressed={active}
                aria-label={t.show(i + 1, shot.alt)}
                className="group/thumb relative aspect-[16/10] w-28 shrink-0 rounded-[10px] sm:w-36"
              >
                {active && (
                  <motion.span
                    layoutId={`thumb-ring-${slug}`}
                    transition={INDICATOR_TRANSITION}
                    aria-hidden="true"
                    className="thumb-ring"
                  />
                )}
                <span
                  className={`absolute inset-0 overflow-hidden rounded-[10px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)] transition-opacity duration-300 ease-in-out ${
                    active ? "opacity-100" : "opacity-50 group-hover/thumb:opacity-90"
                  }`}
                >
                  <Image src={shot.src} alt="" fill unoptimized sizes="144px" className="object-cover object-top" />
                </span>
              </button>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}

function neighbours(index, count) {
  return [index, (index + 1) % count, (index - 1 + count) % count];
}
