"use client";
import "@/components/projects/projects.css";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate } from "motion/react";
import useMediaQuery from "@/components/useMediaQuery";
import { EASE_IN_OUT } from "@/lib/motion";

const HOLD_TOP = 1.1;
const HOLD_END = 1.4;
const SCREEN = 2.165;

const legFor = (travel) => Math.min(7, 2.6 + travel * 3.2);

const sharedLeg = (shots) =>
  legFor(Math.max(0, ...shots.map((shot) => (shot.h ?? 1299) / (shot.w ?? 600) / SCREEN - 1)));

const altFor = (shot, i, decorative) => (decorative === true || (decorative === "rest" && i > 0) ? "" : shot.alt);

const offsetOf = (el) => {
  const t = getComputedStyle(el).transform;
  return t && t !== "none" ? new DOMMatrixReadOnly(t).m42 : 0;
};

const lift = (y) => `translate3d(0, ${y.toFixed(1)}px, 0)`;

function useTour(imgRef, screenRef, on, paused, fixedLeg) {
  const live = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    const screen = screenRef.current;
    if (!img || !screen) return;
    let cancelled = false;
    live.current?.stop();
    live.current = null;
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      img.style.transform = "";
      return;
    }
    const height = screen.clientHeight;
    const travel = Math.max(0, img.offsetHeight - height);
    const from = Math.min(0, Math.max(-travel, offsetOf(img)));
    const play = (keys, options) => {
      const controls = animate(img, { transform: keys.map(lift) }, { ...options, ease: keys.slice(1).map(() => EASE_IN_OUT) });
      live.current = controls;
      return controls;
    };

    if (on && travel > 8) {
      const leg = fixedLeg ?? legFor(travel / height);
      const cycle = () => {
        if (cancelled) return;
        const total = HOLD_TOP + leg + HOLD_END + leg;
        play([0, 0, -travel, -travel, 0], {
          duration: total,
          times: [0, HOLD_TOP / total, (HOLD_TOP + leg) / total, (HOLD_TOP + leg + HOLD_END) / total, 1],
          repeat: Infinity,
        });
      };
      const wait = from === 0 ? 0.5 : 0.1;
      const down = leg * ((travel + from) / travel) + 0.2;
      const total = wait + down + HOLD_END + leg;
      play([from, from, -travel, -travel, 0], {
        duration: total,
        times: [0, wait / total, (wait + down) / total, (wait + down + HOLD_END) / total, 1],
      }).then(cycle);
    } else if (from < -0.5) {
      play([from, 0], { duration: Math.min(1.6, Math.max(0.6, (-from / height) * 2.4)) });
    }

    return () => {
      cancelled = true;
    };
  }, [on, paused, fixedLeg]);

  useEffect(() => () => live.current?.stop(), []);
}

export function DeviceFrame({
  shot,
  device = "ios",
  alt = "",
  sizes,
  priority = false,
  tour = "self",
  on = false,
  paused = false,
  leg,
  className = "",
  ...rest
}) {
  const frameRef = useRef(null);
  const screenRef = useRef(null);
  const imgRef = useRef(null);
  const touch = useMediaQuery("(hover: none)");
  const [hovered, setHovered] = useState(false);
  const [seen, setSeen] = useState(false);
  const self = tour === "self";

  useEffect(() => {
    if (!self || !touch || !frameRef.current) return;
    const io = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.6 });
    io.observe(frameRef.current);
    return () => io.disconnect();
  }, [self, touch]);

  useTour(imgRef, screenRef, self ? (touch ? seen : hovered) : on, paused, self ? undefined : leg);

  return (
    <div
      ref={frameRef}
      data-device={device}
      onPointerEnter={self ? (e) => e.pointerType === "mouse" && setHovered(true) : undefined}
      onPointerLeave={self ? () => setHovered(false) : undefined}
      className={`phone-shot device ${className}`}
      {...rest}
    >
      <div ref={screenRef} className="device-screen">
        <Image
          ref={imgRef}
          src={shot.src}
          alt={alt}
          width={shot.w ?? 600}
          height={shot.h ?? 1299}
          unoptimized
          sizes={sizes}
          priority={priority}
          draggable={false}
          className="device-img"
        />
      </div>
      <span aria-hidden="true" className="device-notch" />
    </div>
  );
}

export function DeviceGhost({ shot, device = "ios", className = "", ...rest }) {
  return (
    <div data-device={device} className={`phone-shot device ${className}`} {...rest}>
      <div className="device-screen">
        <img
          src={shot.src}
          alt=""
          width={shot.w ?? 600}
          height={shot.h ?? 1299}
          decoding="sync"
          draggable={false}
          className="device-img"
        />
      </div>
      <span aria-hidden="true" className="device-notch" />
    </div>
  );
}

export function PhoneRow({ items, sizes, decorative = false, priority = false, labels = null, className = "" }) {
  const rowRef = useRef(null);
  const trio = items.length === 3;
  const ordered = trio ? [items[1], items[0], items[2]] : items;

  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!trio || !row || row.scrollWidth <= row.clientWidth) return;
    row.scrollLeft = (row.scrollWidth - row.clientWidth) / 2;
  }, [trio]);

  return (
    <div
      ref={rowRef}
      data-count={items.length}
      className={`phone-row flex snap-x snap-mandatory items-start gap-3 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-10 sm:overflow-visible sm:pb-0 ${className}`}
    >
      {ordered.map((shot) => {
        const index = items.indexOf(shot);
        const main = trio && index === 0;
        return (
          <div
            key={shot.src}
            data-main={main || undefined}
            className="phone-slot w-[62%] shrink-0 snap-center sm:w-[30%] sm:max-w-[290px]"
          >
            <DeviceFrame
              shot={shot}
              device={shot.device}
              alt={altFor(shot, index, decorative)}
              sizes={sizes ?? "(min-width: 640px) 290px, 62vw"}
              priority={priority && (main || (!trio && index === 0))}
              data-src={shot.src}
              data-main={main || undefined}
              className="relative w-full"
            />
            {labels && (
              <p className="device-label">
                <span
                  aria-hidden="true"
                  className="device-label-glyph"
                  style={{ "--icon": `url(/icons/${shot.device === "android" ? "android" : "apple"}.svg)` }}
                />
                {shot.device === "android" ? labels.android : labels.iphone}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function PhoneFan({
  shots,
  layout = "fan",
  sizes,
  decorative = false,
  priority = false,
  on = false,
  paused = false,
  labels = null,
}) {
  const items = shots.slice(0, 3);
  const leg = sharedLeg(items);

  if (layout === "row") {
    return <PhoneRow items={items} sizes={sizes} decorative={decorative} priority={priority} labels={labels} />;
  }

  return (
    <div className="phone-fan">
      {items.map((shot, i) => (
        <DeviceFrame
          key={shot.src}
          shot={shot}
          device={shot.device}
          alt={altFor(shot, i, decorative)}
          sizes={sizes ?? "(min-width: 768px) 240px, 40vw"}
          priority={priority && i === 0}
          tour="parent"
          on={on}
          paused={paused}
          leg={leg}
          data-src={shot.src}
          className={`phone-fan-${i}`}
        />
      ))}
    </div>
  );
}
