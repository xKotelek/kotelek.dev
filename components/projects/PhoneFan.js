"use client";
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";

const altFor = (shot, i, decorative) => (decorative === true || (decorative === "rest" && i > 0) ? "" : shot.alt);

function PhoneRow({ items, sizes, decorative, priority }) {
  const rowRef = useRef(null);
  const ordered = items.length === 3 ? [items[1], items[0], items[2]] : items;

  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    row.scrollLeft = (row.scrollWidth - row.clientWidth) / 2;
  }, []);

  return (
    <div
      ref={rowRef}
      className="phone-row flex snap-x snap-mandatory items-start gap-3 overflow-x-auto pb-2 sm:justify-center sm:gap-6 sm:overflow-visible sm:pb-0"
    >
      {ordered.map((shot) => {
        const main = shot === items[0];
        return (
          <div
            key={shot.src}
            data-src={shot.src}
            data-main={main || undefined}
            className="phone-shot relative aspect-[600/1300] w-[62%] shrink-0 snap-center sm:w-[30%] sm:max-w-[290px]"
          >
            <Image
              src={shot.src}
              alt={altFor(shot, items.indexOf(shot), decorative)}
              fill
              unoptimized
              sizes={sizes ?? "(min-width: 640px) 290px, 62vw"}
              priority={priority && main}
              className="object-cover"
            />
          </div>
        );
      })}
    </div>
  );
}

export default function PhoneFan({ shots, layout = "fan", sizes, decorative = false, priority = false }) {
  const items = shots.slice(0, 3);

  if (layout === "row") {
    return <PhoneRow items={items} sizes={sizes} decorative={decorative} priority={priority} />;
  }

  return (
    <div className="phone-fan">
      {items.map((shot, i) => (
        <div key={shot.src} data-src={shot.src} className={`phone-shot phone-fan-${i}`}>
          <Image
            src={shot.src}
            alt={altFor(shot, i, decorative)}
            fill
            unoptimized
            sizes={sizes ?? "(min-width: 768px) 240px, 40vw"}
            priority={priority && i === 0}
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}
