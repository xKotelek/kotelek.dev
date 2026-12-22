"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";

const FADE_MS = 400;
const DEPTH = 4;
const FADE = `opacity ${FADE_MS}ms ease-in-out, transform ${FADE_MS}ms ease-in-out, filter ${FADE_MS}ms ease-in-out`;
const FADE_REDUCED = "opacity 200ms ease-in-out";

function whenReady(img) {
  return new Promise((resolve) => {
    if (!img) {
      resolve(false);
      return;
    }
    const decode = () => {
      const job = img.decode ? img.decode() : Promise.resolve();
      job.then(
        () => resolve(true),
        () => resolve(img.naturalWidth > 0)
      );
    };
    if (img.complete) {
      if (img.naturalWidth > 0) decode();
      else resolve(false);
      return;
    }
    img.addEventListener("load", decode, { once: true });
    img.addEventListener("error", () => resolve(false), { once: true });
  });
}

export function useShotSwap(index, instant = false) {
  const prefersReduced = useReducedMotion();
  const [hydrated, setHydrated] = useState(false);
  const [stack, setStack] = useState([index]);
  const shown = stack[stack.length - 1];
  const imgs = useRef(new Map());
  const refs = useRef(new Map());
  const timer = useRef(null);

  useEffect(() => {
    if (index === shown) return;
    let live = true;
    whenReady(imgs.current.get(index)).then((ok) => {
      if (!live || !ok) return;
      clearTimeout(timer.current);
      if (instant) {
        setStack([index]);
        return;
      }
      setStack((s) => {
        const next = [...s.filter((i) => i !== index), index];
        return next.length > DEPTH ? [next[0], ...next.slice(1 - DEPTH)] : next;
      });
      timer.current = setTimeout(() => setStack([index]), FADE_MS + 80);
    });
    return () => {
      live = false;
    };
  }, [index, instant]);

  useEffect(() => {
    setHydrated(true);
    return () => clearTimeout(timer.current);
  }, []);

  const refFor = (i) => {
    if (!refs.current.has(i)) {
      refs.current.set(i, (el) => {
        if (el) imgs.current.set(i, el);
        else imgs.current.delete(i);
      });
    }
    return refs.current.get(i);
  };

  return { stack, shown, refFor, reduced: hydrated && Boolean(prefersReduced) };
}

export function shotStyle(i, stack, reduced, instant) {
  const pos = stack.indexOf(i);
  if (pos === -1) {
    return {
      opacity: 0,
      transform: reduced ? "none" : "scale(1.02)",
      filter: reduced ? "none" : "blur(3px)",
      zIndex: 0,
      transition: "none",
    };
  }
  return {
    opacity: 1,
    transform: reduced ? "none" : "scale(1)",
    filter: "none",
    zIndex: pos + 1,
    transition: instant ? "none" : reduced ? FADE_REDUCED : FADE,
  };
}

export default function BrowserFrame({
  shots,
  index = 0,
  load,
  domain,
  sizes,
  priority = false,
  decorative = false,
  instant = false,
  fill = false,
  className = "",
}) {
  const { stack, shown, refFor, reduced } = useShotSwap(index, instant);
  const limit = load ?? shots.length;

  return (
    <div className={`browser-frame ${fill ? "flex h-full flex-col" : ""} ${className}`}>
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dot" />
        <span className="browser-dot" />
        <span className="browser-dot" />
        <span className="browser-url">{domain}</span>
        <span className="w-[38px]" />
      </div>
      <div className={`relative overflow-hidden bg-surface-2 ${fill ? "min-h-0 flex-1" : "aspect-[16/10]"}`}>
        {shots.map((shot, i) => {
          if (i !== 0 && i >= limit && i !== index && !stack.includes(i)) return null;
          const lead = priority && i === 0;
          return (
            <Image
              key={shot.src}
              ref={refFor(i)}
              src={shot.src}
              alt={decorative ? "" : shot.alt}
              fill
              unoptimized
              sizes={sizes}
              priority={lead}
              loading={lead ? undefined : i === 0 ? "lazy" : "eager"}
              draggable={false}
              aria-hidden={i !== shown || undefined}
              style={shotStyle(i, stack, reduced, instant)}
              className="browser-shot object-cover object-top"
            />
          );
        })}
      </div>
    </div>
  );
}
