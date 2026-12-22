"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Monitor, Paperclip, Smartphone, Tablet } from "lucide-react";
import { EASE_IN_OUT } from "@/lib/motion";
import { Segmented, useShowcase } from "@/components/services/showcase/shared";

const DEVICES = {
  phone: { width: 375, ratio: 9 / 19, font: "3.73cqw", icon: Smartphone },
  tablet: { width: 768, ratio: 3 / 4, font: "1.82cqw", icon: Tablet },
  desktop: { width: 1280, ratio: 16 / 10, font: "1.1cqw", icon: Monitor },
};

const AUTO = { phone: "flex sm:hidden", desktop: "hidden sm:flex" };

function Cube({ spin }) {
  const faces = [
    "rotateY(0deg)",
    "rotateY(90deg)",
    "rotateY(180deg)",
    "rotateY(-90deg)",
    "rotateX(90deg)",
    "rotateX(-90deg)",
  ];
  return (
    <div className="grid size-[9em] place-items-center [perspective:30em]" aria-hidden="true">
      <motion.div
        className="relative size-[4.6em] [transform-style:preserve-3d]"
        initial={{ rotateX: -24, rotateY: 32 }}
        animate={spin ? { rotateX: -24, rotateY: 392 } : { rotateX: -24, rotateY: 32 }}
        transition={spin ? { duration: 6, ease: EASE_IN_OUT, repeat: Infinity, repeatDelay: 0.4 } : { duration: 0 }}
      >
        {faces.map((face) => (
          <span
            key={face}
            className="absolute inset-0 rounded-[0.5em] border border-accent-soft/50 bg-accent/10"
            style={{ transform: `${face} translateZ(2.3em)` }}
          />
        ))}
      </motion.div>
    </div>
  );
}

function Section({ id, highlight, className = "", children }) {
  return (
    <section
      data-section={id}
      className={`relative transition-shadow duration-300 ease-in-out ${
        highlight === id ? "shadow-[inset_0_0_0_0.18em_rgb(164_107_255/0.85)]" : ""
      } ${className}`}
    >
      {children}
    </section>
  );
}

function MiniSite({ site, device, highlight, spin }) {
  const phone = device === "phone";
  const desktop = device === "desktop";
  const cols3 = phone ? "grid-cols-1" : "grid-cols-3";
  return (
    <div className="text-[1em] leading-[1.45] text-fg">
      <header className="flex items-center justify-between border-b border-white/[0.06] px-[1.4em] py-[1em]">
        <span className="flex items-center gap-[0.5em] font-semibold">
          <span className="size-[1.1em] rounded-[0.3em] bg-accent" aria-hidden="true" />
          {site.brand}
        </span>
        {phone ? (
          <Menu className="size-[1.4em] text-muted" aria-hidden="true" />
        ) : (
          <span className="flex items-center gap-[1.4em] text-[0.9em] text-muted">
            {site.nav.map((item) => (
              <span key={item}>{item}</span>
            ))}
            <span className="rounded-full bg-accent-strong px-[1em] py-[0.4em] font-medium text-white">{site.cta}</span>
          </span>
        )}
      </header>

      <Section id="hero" highlight={highlight} className="px-[1.4em] py-[2.4em]">
        <div className={`grid items-center gap-[1.6em] ${desktop ? "grid-cols-[1.3fr_1fr]" : "grid-cols-1"}`}>
          <div>
            <p className={`font-semibold leading-[1.1] tracking-[-0.03em] ${phone ? "text-[2em]" : "text-[2.6em]"}`}>
              {site.heroTitle}
            </p>
            <p className="mt-[0.8em] max-w-[30em] text-muted">{site.heroText}</p>
            <div className="mt-[1.4em] flex flex-wrap gap-[0.6em] text-[0.92em]">
              <span className="rounded-full bg-accent-strong px-[1.1em] py-[0.55em] font-medium text-white">{site.heroPrimary}</span>
              <span className="rounded-full px-[1.1em] py-[0.55em] text-fg ring-1 ring-white/15">{site.heroSecondary}</span>
            </div>
          </div>
          <div className={`flex ${desktop ? "justify-end" : "justify-center"}`}>
            <Cube spin={spin} />
          </div>
        </div>
      </Section>

      <Section id="offer" highlight={highlight} className="px-[1.4em] py-[2em]">
        <p className="text-[1.4em] font-semibold tracking-[-0.02em]">{site.offerTitle}</p>
        <div className={`mt-[1em] grid gap-[0.8em] ${cols3}`}>
          {site.offers.map((offer, i) => (
            <div key={offer.title} className="rounded-[0.9em] bg-white/[0.04] p-[1.1em] ring-1 ring-white/[0.07]">
              <span className="font-mono text-[0.8em] text-accent-soft">0{i + 1}</span>
              <p className="mt-[0.4em] font-medium">{offer.title}</p>
              <p className="mt-[0.2em] text-[0.9em] text-muted">{offer.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="catalog" highlight={highlight} className="px-[1.4em] py-[2em]">
        <p className="text-[1.4em] font-semibold tracking-[-0.02em]">{site.catalogTitle}</p>
        <div className={`mt-[1em] grid gap-[0.8em] ${phone ? "grid-cols-2" : "grid-cols-3"}`}>
          {site.products.map((product, i) => (
            <div key={product} className="overflow-hidden rounded-[0.9em] bg-white/[0.03] ring-1 ring-white/[0.07]">
              <div
                className="aspect-[4/3]"
                style={{
                  background: `radial-gradient(80% 80% at 30% 20%, hsl(${262 + i * 18} 80% 70% / 0.45), transparent 70%), #1b1b20`,
                }}
              />
              <div className="p-[0.8em]">
                <p className="font-medium">{product}</p>
                <p className="mt-[0.3em] text-[0.8em] text-muted">{site.optionsLabel}</p>
                <div className="mt-[0.3em] flex gap-[0.3em] text-[0.8em]">
                  {site.options.map((option, j) => (
                    <span
                      key={option}
                      className={`rounded-full px-[0.6em] py-[0.15em] ring-1 ${j === 0 ? "bg-accent/20 text-accent-soft ring-accent/40" : "text-muted ring-white/15"}`}
                    >
                      {option}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="form" highlight={highlight} className="px-[1.4em] py-[2em]">
        <div className={`grid gap-[1.2em] ${desktop ? "grid-cols-[1fr_1.3fr]" : "grid-cols-1"}`}>
          <div>
            <p className="text-[1.4em] font-semibold tracking-[-0.02em]">{site.formTitle}</p>
            <p className="mt-[0.4em] text-muted">{site.formText}</p>
          </div>
          <div className="grid gap-[0.6em]">
            {site.fields.map((field, i) => (
              <span
                key={field}
                className={`rounded-[0.6em] bg-white/[0.03] px-[0.9em] text-[0.9em] text-muted ring-1 ring-white/10 ${
                  i === site.fields.length - 1 ? "pb-[2.6em] pt-[0.7em]" : "py-[0.7em]"
                }`}
              >
                {field}
              </span>
            ))}
            <span className="flex items-center gap-[0.5em] rounded-[0.6em] border border-dashed border-white/20 px-[0.9em] py-[0.8em] text-[0.9em] text-muted">
              <Paperclip className="size-[1.1em]" aria-hidden="true" />
              {site.upload}
            </span>
            <span className="justify-self-start rounded-full bg-accent-strong px-[1.2em] py-[0.55em] text-[0.92em] font-medium text-white">
              {site.send}
            </span>
          </div>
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

function Frame({ device, site, label, highlight, spin, scrollRef }) {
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
          <MiniSite site={site} device={device} highlight={highlight} spin={spin} />
        </div>
      </div>
    </div>
  );
}

export default function WebsitesShowcase({ copy }) {
  const { ref, inView, reduced } = useShowcase(0.25);
  const [device, setDevice] = useState(null);
  const [highlight, setHighlight] = useState(null);
  const boxes = useRef({});
  const timer = useRef(null);

  useEffect(() => {
    setDevice(window.matchMedia("(min-width: 640px)").matches ? "desktop" : "phone");
    return () => clearTimeout(timer.current);
  }, []);

  const frames = device ? [device] : ["phone", "desktop"];
  const spin = inView && !reduced;

  const jump = (id) => {
    const box = boxes.current[device ?? (window.matchMedia("(min-width: 640px)").matches ? "desktop" : "phone")];
    const target = box?.querySelector(`[data-section="${id}"]`);
    if (box && target) box.scrollTo({ top: Math.max(0, target.offsetTop - 4), behavior: reduced ? "auto" : "smooth" });
    setHighlight(id);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setHighlight(null), 1600);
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
          {device ? `${copy.viewport} ${DEVICES[device].width} px` : " "}
        </span>
      </div>

      <div className="relative mt-5 h-[400px] [--h:400px] sm:h-[500px] sm:[--h:500px]">
        <AnimatePresence initial={false}>
          {frames.map((id) => (
            <motion.div
              key={id}
              className={`absolute inset-0 items-center justify-center ${device ? "flex" : AUTO[id]}`}
              initial={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
              exit={{ opacity: 0, scale: 1.03, filter: "blur(8px)" }}
              transition={{ duration: reduced ? 0 : 0.42, ease: EASE_IN_OUT }}
            >
              <Frame
                device={id}
                site={copy.site}
                label={`${copy.previewLabel}: ${copy.devices[id]}`}
                highlight={highlight}
                spin={spin}
                scrollRef={(el) => {
                  boxes.current[id] = el;
                }}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-subtle">{copy.sectionsLabel}</p>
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
      </div>
    </div>
  );
}
