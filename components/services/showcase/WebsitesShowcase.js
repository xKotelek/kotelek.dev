"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Clock, LoaderCircle, Mail, MapPin, Menu, Monitor, Smartphone, Tablet } from "lucide-react";
import { EASE_IN_OUT } from "@/lib/motion";
import { Segmented, useShowcase } from "@/components/services/showcase/shared";

const DEVICES = {
  phone: { width: 375, ratio: 9 / 19, font: "3.73cqw", icon: Smartphone },
  tablet: { width: 768, ratio: 3 / 4, font: "1.82cqw", icon: Tablet },
  desktop: { width: 1280, ratio: 16 / 10, font: "1.1cqw", icon: Monitor },
};

const AUTO = { phone: "flex sm:hidden", desktop: "hidden sm:flex" };
const FULL = 1;
const NOTICE_MS = 4500;
const PICK = 2;

const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");

function Section({ id, highlight, className = "", children }) {
  return (
    <section data-section={id} className={`relative ${className}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ring-2 ring-inset ring-accent/85 transition-opacity ease-in-out ${
          highlight === id ? "opacity-100 duration-300" : "opacity-0 duration-200"
        }`}
      />
      {children}
    </section>
  );
}

function Plate() {
  return (
    <div className="relative grid size-[10em] place-items-center" aria-hidden="true">
      <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#2a2a31,#141418_70%)] ring-1 ring-white/10" />
      <span className="absolute inset-[1.1em] rounded-full ring-1 ring-white/[0.07]" />
      <span className="absolute left-[2.6em] top-[2.8em] size-[2.6em] rounded-full bg-[radial-gradient(circle_at_40%_35%,#f4efe4,#d9cfbf)]" />
      <span className="absolute right-[2.4em] top-[3.4em] size-[1.5em] rounded-full bg-[radial-gradient(circle_at_40%_35%,#ff7a6b,#c23a2e)]" />
      <span className="absolute bottom-[2.7em] left-[3.6em] size-[1.3em] rounded-full bg-[radial-gradient(circle_at_40%_35%,#ff8f7f,#b8342a)]" />
      <span className="absolute bottom-[3em] right-[3em] h-[0.6em] w-[1.8em] rotate-[-30deg] rounded-full bg-[#6fbf73]" />
      <span className="absolute left-[4.4em] top-[5.6em] h-[0.5em] w-[1.4em] rotate-[24deg] rounded-full bg-[#5aa95e]" />
    </div>
  );
}

function MapCard({ site }) {
  return (
    <div className="relative overflow-hidden rounded-[0.9em] bg-[#121318] ring-1 ring-white/[0.08]">
      <svg viewBox="0 0 200 120" className="block aspect-[5/3] w-full" aria-hidden="true">
        <rect width="200" height="120" fill="#121318" />
        <path d="M-10 92 C 40 80, 70 104, 120 90 S 190 70, 210 78" stroke="#1d3347" strokeWidth="12" fill="none" />
        <rect x="128" y="14" width="46" height="30" rx="4" fill="#16261b" />
        <path d="M0 40 H200 M0 66 H200 M52 0 V120 M104 0 V120 M150 0 V120" stroke="#23242c" strokeWidth="5" />
        <path d="M0 18 L200 60" stroke="#2b2c35" strokeWidth="7" />
      </svg>
      <span className="absolute left-[46%] top-[30%] grid -translate-x-1/2 -translate-y-full place-items-center">
        <MapPin className="size-[2em] fill-accent-strong text-white" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className="absolute bottom-[0.7em] left-[0.7em] rounded-full bg-black/60 px-[0.8em] py-[0.3em] text-[0.85em] text-fg ring-1 ring-white/10">
        {site.address}
      </span>
    </div>
  );
}

function MiniSite({ site, device, highlight, booking, onDay, onTime, onSend }) {
  const phone = device === "phone";
  const desktop = device === "desktop";
  const busy = booking.stage === "sending";
  const sent = booking.stage === "sent" || booking.stage === "done";
  return (
    <div className="text-[1em] leading-[1.45] text-fg">
      <header className="flex items-center justify-between border-b border-white/[0.06] px-[1.4em] py-[1em]">
        <span className="flex items-center gap-[0.5em] font-semibold">
          <span className="grid size-[1.3em] place-items-center rounded-full bg-[#e9b44c] text-[0.75em] font-bold text-black">L</span>
          {site.brand}
        </span>
        {phone ? (
          <Menu className="size-[1.4em] text-muted" aria-hidden="true" />
        ) : (
          <span className="flex items-center gap-[1.4em] text-[0.9em] text-muted">
            {site.nav.map((item) => (
              <span key={item}>{item}</span>
            ))}
            <span className="rounded-full bg-[#e9b44c] px-[1em] py-[0.4em] font-medium text-black">{site.cta}</span>
          </span>
        )}
      </header>

      <Section id="hero" highlight={highlight} className="px-[1.4em] py-[2.2em]">
        <div className={`grid items-center gap-[1.4em] ${desktop ? "grid-cols-[1.3fr_1fr]" : "grid-cols-1"}`}>
          <div>
            <span className="inline-flex items-center gap-[0.4em] rounded-full bg-success/10 px-[0.8em] py-[0.25em] text-[0.82em] text-success ring-1 ring-success/30">
              <span className="size-[0.45em] rounded-full bg-success" aria-hidden="true" />
              {site.openNow}
            </span>
            <p className={`mt-[0.7em] font-semibold leading-[1.1] tracking-[-0.03em] ${phone ? "text-[2em]" : "text-[2.6em]"}`}>
              {site.heroTitle}
            </p>
            <p className="mt-[0.8em] max-w-[30em] text-muted">{site.heroText}</p>
            <div className="mt-[1.4em] flex flex-wrap gap-[0.6em] text-[0.92em]">
              <span className="rounded-full bg-[#e9b44c] px-[1.1em] py-[0.55em] font-medium text-black">{site.heroPrimary}</span>
              <span className="rounded-full px-[1.1em] py-[0.55em] text-fg ring-1 ring-white/15">{site.heroSecondary}</span>
            </div>
          </div>
          <div className={`flex ${desktop ? "justify-end" : "justify-center"}`}>
            <Plate />
          </div>
        </div>
      </Section>

      <Section id="menu" highlight={highlight} className="px-[1.4em] py-[2em]">
        <p className="text-[1.4em] font-semibold tracking-[-0.02em]">{site.menuTitle}</p>
        <ul className={`mt-[1em] grid gap-[0.7em] ${phone ? "grid-cols-1" : "grid-cols-3"}`}>
          {site.dishes.map((dish) => (
            <li key={dish.name} className="rounded-[0.9em] bg-white/[0.04] p-[1em] ring-1 ring-white/[0.07]">
              <p className="flex items-baseline justify-between gap-[0.6em]">
                <span className="font-medium">{dish.name}</span>
                <span className="font-mono text-[0.9em] text-[#e9b44c]">{dish.price}</span>
              </p>
              <p className="mt-[0.3em] text-[0.88em] text-muted">{dish.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="hours" highlight={highlight} className="px-[1.4em] py-[2em]">
        <p className="text-[1.4em] font-semibold tracking-[-0.02em]">{site.hoursTitle}</p>
        <div className={`mt-[1em] grid gap-[1em] ${phone ? "grid-cols-1" : "grid-cols-[1fr_1.2fr]"}`}>
          <dl className="grid content-start gap-[0.5em] self-start rounded-[0.9em] bg-white/[0.03] p-[1em] ring-1 ring-white/[0.07]">
            {site.hours.map(([days, time]) => (
              <div key={days} className="flex items-center justify-between gap-[1em] text-[0.92em]">
                <dt className="flex items-center gap-[0.5em] text-muted">
                  <Clock className="size-[1em]" aria-hidden="true" />
                  {days}
                </dt>
                <dd className="font-mono text-[0.95em]">{time}</dd>
              </div>
            ))}
          </dl>
          <MapCard site={site} />
        </div>
      </Section>

      <Section id="book" highlight={highlight} className="px-[1.4em] py-[2em]">
        <div className={`grid gap-[1.2em] ${desktop ? "grid-cols-[1fr_1.3fr]" : "grid-cols-1"}`}>
          <div>
            <p className="text-[1.4em] font-semibold tracking-[-0.02em]">{site.bookTitle}</p>
            <p className="mt-[0.4em] text-muted">{site.bookText}</p>
          </div>
          {sent ? (
            <div className="flex items-start gap-[0.7em] rounded-[0.9em] bg-success/10 p-[1.1em] text-[0.95em] ring-1 ring-success/30">
              <Check className="mt-[0.1em] size-[1.2em] shrink-0 text-success" aria-hidden="true" />
              <span>
                <span className="block font-medium">{site.sentTitle}</span>
                <span className="block text-muted">
                  {fill(site.sentText, { day: site.daysInline[booking.day], time: site.times[booking.time] })}
                </span>
              </span>
            </div>
          ) : (
            <div className="grid gap-[0.7em]">
              <p className="text-[0.82em] uppercase tracking-[0.08em] text-subtle">{site.dayLabel}</p>
              <div className="flex flex-wrap gap-[0.4em]">
                {site.days.map((day, i) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => onDay(i)}
                    className={`rounded-full px-[0.9em] py-[0.35em] text-[0.9em] ring-1 transition-colors duration-200 ease-in-out ${
                      booking.day === i ? "bg-[#e9b44c] text-black ring-[#e9b44c]" : "text-muted ring-white/15"
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
              <p className="text-[0.82em] uppercase tracking-[0.08em] text-subtle">{site.timeLabel}</p>
              <div className="grid grid-cols-4 gap-[0.4em]">
                {site.times.map((time, i) => (
                  <button
                    key={time}
                    type="button"
                    disabled={i === FULL}
                    onClick={() => onTime(i)}
                    className={`rounded-[0.5em] py-[0.45em] font-mono text-[0.88em] ring-1 transition-colors duration-200 ease-in-out disabled:text-subtle disabled:line-through disabled:ring-white/[0.06] ${
                      booking.time === i ? "bg-[#e9b44c] text-black ring-[#e9b44c]" : "text-fg ring-white/15"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-[0.5em]">
                {site.fields.map((field) => (
                  <span key={field} className="truncate rounded-[0.6em] bg-white/[0.03] px-[0.9em] py-[0.6em] text-[0.88em] text-muted ring-1 ring-white/10">
                    {field}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={onSend}
                disabled={busy}
                className="inline-flex items-center justify-self-start gap-[0.5em] rounded-full bg-[#e9b44c] px-[1.2em] py-[0.55em] text-[0.92em] font-medium text-black"
              >
                {busy && <LoaderCircle className="size-[1em] animate-spin" aria-hidden="true" />}
                {site.send}
              </button>
            </div>
          )}
        </div>
      </Section>

      <Section id="footer" highlight={highlight} className="border-t border-white/[0.06] px-[1.4em] py-[1.6em]">
        <div className={`flex gap-[0.6em] text-[0.9em] text-muted ${phone ? "flex-col" : "items-center justify-between"}`}>
          <span className="font-medium text-fg">{site.brand}</span>
          <span>{site.footer}</span>
        </div>
      </Section>
    </div>
  );
}

function Frame({ device, site, label, scrollRef, ...rest }) {
  const spec = DEVICES[device];
  const phone = device === "phone";
  const desktop = device === "desktop";
  return (
    <div
      className={`relative flex flex-col overflow-hidden bg-[#0b0b0e] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_255_255/0.1)] ${
        phone ? "rounded-[1.9rem] p-[7px]" : desktop ? "rounded-[14px]" : "rounded-[1.4rem] p-[9px]"
      }`}
      style={{ width: `min(100%, calc(var(--h) * ${spec.ratio}))`, aspectRatio: String(spec.ratio) }}
    >
      {desktop && (
        <div className="flex h-8 shrink-0 items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.02] px-3" aria-hidden="true">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="mx-auto truncate rounded-md bg-white/[0.04] px-3 py-0.5 font-mono text-[10px] text-muted">{site.url}</span>
        </div>
      )}
      <div
        className={`relative min-h-0 flex-1 overflow-hidden bg-bg [container-type:inline-size] ${
          phone ? "rounded-[1.5rem]" : desktop ? "" : "rounded-[0.9rem]"
        }`}
      >
        {phone && (
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1.5 z-10 h-[14px] w-[30%] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10"
          />
        )}
        <div
          ref={scrollRef}
          tabIndex={0}
          role="region"
          aria-label={label}
          className={`relative h-full overflow-y-auto overscroll-contain [scrollbar-width:none] focus-visible:outline-offset-[-2px] [&::-webkit-scrollbar]:hidden ${
            phone ? "pt-5" : ""
          }`}
          style={{ fontSize: spec.font }}
        >
          <MiniSite site={site} device={device} {...rest} />
        </div>
      </div>
    </div>
  );
}

function Notice({ copy, booking, reduced }) {
  const site = copy.site;
  return (
    <motion.div
      role="status"
      className="absolute right-3 top-3 z-20 w-[min(300px,calc(100%-1.5rem))] rounded-2xl bg-[#17171c]/95 p-3.5 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.9)] ring-1 ring-white/12"
      initial={{ opacity: 0, transform: reduced ? "translateY(0px) scale(1)" : "translateY(-12px) scale(0.98)" }}
      animate={{ opacity: 1, transform: reduced ? "translateY(0px) scale(1)" : "translateY(0px) scale(1)" }}
      exit={{ opacity: 0, transform: reduced ? "translateY(0px) scale(1)" : "translateY(-8px) scale(1)", transition: { duration: 0.2, ease: EASE_IN_OUT } }}
      transition={{ duration: 0.32, ease: EASE_IN_OUT }}
    >
      <p className="flex items-center gap-2 text-[12px] text-subtle">
        <Mail className="size-3.5 text-accent-soft" aria-hidden="true" />
        {copy.notice.from}
      </p>
      <p className="mt-1.5 text-[14px] font-medium text-fg">{copy.notice.title}</p>
      <p className="mt-0.5 text-[13px] text-muted">
        {fill(copy.notice.line, { day: site.daysInline[booking.day], time: site.times[booking.time] })}
      </p>
      <p className="mt-2 flex items-center gap-1.5 text-[12px] text-success">
        <Check className="size-3.5" aria-hidden="true" />
        {copy.notice.confirm}
      </p>
    </motion.div>
  );
}

const START = { day: 0, time: null, stage: "idle" };

export default function WebsitesShowcase({ copy, ui }) {
  const { ref, reduced } = useShowcase(0.25);
  const [device, setDevice] = useState(null);
  const [highlight, setHighlight] = useState(null);
  const [booking, setBooking] = useState(START);
  const boxes = useRef({});
  const timers = useRef([]);
  const flash = useRef(null);

  useEffect(() => {
    setDevice(window.matchMedia("(min-width: 640px)").matches ? "desktop" : "phone");
    return () => {
      clearTimeout(flash.current);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const frames = device ? [device] : ["phone", "desktop"];

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, reduced ? 0 : ms));
  };

  const jump = (id) => {
    const box = boxes.current[device ?? (window.matchMedia("(min-width: 640px)").matches ? "desktop" : "phone")];
    const target = box?.querySelector(`[data-section="${id}"]`);
    if (box && target) box.scrollTo({ top: Math.max(0, target.offsetTop - 4), behavior: reduced ? "auto" : "smooth" });
    setHighlight(id);
    clearTimeout(flash.current);
    flash.current = setTimeout(() => setHighlight(null), 1400);
  };

  const deliver = (delay) => {
    later(() => setBooking((b) => ({ ...b, stage: "sent" })), delay);
    timers.current.push(setTimeout(() => setBooking((b) => (b.stage === "sent" ? { ...b, stage: "done" } : b)), (reduced ? 0 : delay) + NOTICE_MS));
  };

  const send = () => {
    if (booking.stage !== "idle") return;
    setBooking((b) => ({ ...b, time: b.time ?? PICK, stage: "sending" }));
    deliver(700);
  };

  const demo = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (booking.stage !== "idle") {
      setBooking(START);
      jump("hero");
      return;
    }
    jump("book");
    later(() => setBooking((b) => ({ ...b, time: b.time ?? PICK })), 550);
    later(() => setBooking((b) => ({ ...b, stage: "sending" })), 1000);
    deliver(1700);
  };

  const options = Object.entries(DEVICES).map(([id, spec]) => {
    const Icon = spec.icon;
    return { id, label: copy.devices[id], icon: <Icon className="size-3.5" aria-hidden="true" /> };
  });

  return (
    <div ref={ref} className="panel overflow-hidden p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented options={options} value={device} onChange={setDevice} label={copy.devicesLabel} size="sm" />
        <span className="font-mono text-[11px] text-subtle" aria-live="polite">
          {device ? `${copy.viewport} ${DEVICES[device].width} px` : " "}
        </span>
      </div>

      <div className="relative mt-5 h-[400px] [--h:400px] sm:h-[500px] sm:[--h:500px]">
        <AnimatePresence initial={false}>
          {frames.map((id) => (
            <motion.div
              key={id}
              className={`absolute inset-0 items-center justify-center ${device ? "flex" : AUTO[id]}`}
              initial={{ opacity: 0, transform: reduced ? "scale(1)" : "scale(0.96)" }}
              animate={{ opacity: 1, transform: reduced ? "scale(1)" : "scale(1)", transition: { duration: reduced ? 0.15 : 0.32, ease: EASE_IN_OUT } }}
              exit={{ opacity: 0, transform: reduced ? "scale(1)" : "scale(1.02)", transition: { duration: reduced ? 0.1 : 0.2, ease: EASE_IN_OUT } }}
            >
              <Frame
                device={id}
                site={copy.site}
                label={`${copy.previewLabel}: ${copy.devices[id]}`}
                highlight={highlight}
                booking={booking}
                onDay={(day) => setBooking((b) => (b.stage === "idle" ? { ...b, day } : b))}
                onTime={(time) => setBooking((b) => (b.stage === "idle" ? { ...b, time } : b))}
                onSend={send}
                scrollRef={(el) => {
                  boxes.current[id] = el;
                }}
              />
            </motion.div>
          ))}
        </AnimatePresence>
        <AnimatePresence>
          {booking.stage === "sent" && <Notice key="notice" copy={copy} booking={booking} reduced={reduced} />}
        </AnimatePresence>
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-line pt-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label={copy.sectionsLabel} className="flex flex-wrap gap-2">
          {copy.sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => jump(section.id)}
              className={`h-8 rounded-full px-3 text-[12.5px] ring-1 transition-colors duration-200 ease-in-out ${
                highlight === section.id
                  ? "bg-accent/15 text-accent-soft ring-accent/50"
                  : "bg-white/[0.03] text-muted ring-white/10 hover:text-fg hover:ring-white/20"
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>
        <button type="button" onClick={demo} className="btn btn-primary btn-sm self-start lg:self-auto">
          {booking.stage === "idle" ? (
            <Mail className="size-4" aria-hidden="true" />
          ) : null}
          {booking.stage === "idle" ? copy.tryBooking : ui.replay}
        </button>
      </div>
    </div>
  );
}
