"use client";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Backpack,
  Bell,
  Bookmark,
  Check,
  Footprints,
  Headphones,
  House,
  Search,
  Shirt,
  Wrench,
} from "lucide-react";
import { EASE_IN_OUT } from "@/lib/motion";
import { SampleBadge, Segmented, rovingKeys, useShowcase } from "@/components/services/showcase/shared";

const ITEM_ICONS = [Footprints, Backpack, Headphones, Shirt];
const HUES = [268, 205, 330, 160];
const NAV_ICONS = [House, Search, Bookmark, Wrench];

function Thumb({ index, className = "" }) {
  const Icon = ITEM_ICONS[index % ITEM_ICONS.length];
  return (
    <span
      className={`grid place-items-center ${className}`}
      style={{ background: `radial-gradient(90% 90% at 30% 20%, hsl(${HUES[index % 4]} 70% 60% / 0.5), transparent 72%), #1d1d23` }}
    >
      <Icon className="size-[45%] text-white/85" strokeWidth={1.5} />
    </span>
  );
}

function IosScreen({ tab, app, onOpen }) {
  const product = app.products[0];
  return (
    <div className="flex h-full flex-col bg-[#09090b] text-white">
      <div className="flex items-center justify-between px-[1.6em] pt-[0.9em] text-[0.95em] font-semibold">
        <span>9:41</span>
        <span className="flex items-center gap-[0.3em]">
          <span className="h-[0.7em] w-[1em] rounded-[0.15em] bg-white/90" />
          <span className="h-[0.8em] w-[1.6em] rounded-[0.25em] ring-1 ring-white/70" />
        </span>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden px-[1.2em] pt-[1.4em]">
        {tab === 2 ? (
          <>
            <span className="flex items-center gap-[0.2em] text-[1em] text-accent-soft">
              <ArrowLeft className="size-[1.1em]" />
              {app.tabs[0]}
            </span>
            <Thumb index={0} className="mt-[0.8em] aspect-square w-full rounded-[1.2em]" />
            <p className="mt-[0.8em] text-[1.6em] font-bold leading-tight">{product.name}</p>
            <p className="text-[1.1em] text-white/60">{product.price}</p>
            <span className="mt-[0.9em] block rounded-[0.9em] bg-accent-strong py-[0.7em] text-center text-[1em] font-semibold">{app.open}</span>
            <span className="mt-[0.5em] block rounded-[0.9em] bg-white/10 py-[0.7em] text-center text-[1em] font-semibold text-accent-soft">
              {app.save}
            </span>
          </>
        ) : (
          <>
            <p className="text-[2.2em] font-bold leading-none tracking-[-0.02em]">{tab === 0 ? app.tabs[0] : app.tabs[1]}</p>
            {tab === 1 && (
              <span className="mt-[0.8em] flex items-center gap-[0.4em] rounded-[0.8em] bg-white/10 px-[0.7em] py-[0.55em] text-[1em] text-white/55">
                <Search className="size-[1em]" />
                {app.query}
              </span>
            )}
            <div className="mt-[0.8em] flex gap-[0.4em] overflow-hidden text-[0.9em]">
              {(tab === 0 ? app.categories : app.filters).map((chip, i) => (
                <span
                  key={chip}
                  className={`shrink-0 rounded-full px-[0.8em] py-[0.3em] font-medium ${i === 0 ? "bg-white text-black" : "bg-white/10 text-white/80"}`}
                >
                  {chip}
                </span>
              ))}
            </div>
            {tab === 0 ? (
              <div className="mt-[1em] grid grid-cols-2 gap-[0.6em]">
                {app.products.map((item, i) => (
                  <span key={item.name} onClick={onOpen} className="block cursor-pointer">
                    <Thumb index={i} className="aspect-square w-full rounded-[1em]" />
                    <span className="mt-[0.3em] block truncate text-[0.95em] font-medium">{item.name}</span>
                    <span className="block text-[0.85em] text-white/55">{item.price}</span>
                  </span>
                ))}
              </div>
            ) : (
              <div className="mt-[0.8em] divide-y divide-white/10">
                {app.products.map((item, i) => (
                  <span key={item.name} onClick={onOpen} className="flex cursor-pointer items-center gap-[0.7em] py-[0.55em]">
                    <Thumb index={i} className="size-[3.2em] shrink-0 rounded-[0.7em]" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[1em] font-medium">{item.name}</span>
                      <span className="block text-[0.85em] text-white/55">{item.price}</span>
                    </span>
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <div className="grid grid-cols-4 border-t border-white/10 bg-white/[0.04] px-[0.6em] pb-[1.6em] pt-[0.6em] text-[0.75em]">
        {app.nav.map((label, i) => {
          const Icon = NAV_ICONS[i];
          const on = (tab === 1 ? 1 : 0) === i;
          return (
            <span key={label} className={`flex flex-col items-center gap-[0.2em] ${on ? "text-accent-soft" : "text-white/45"}`}>
              <Icon className="size-[1.9em]" />
              {label}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function AndroidScreen({ tab, app, onOpen }) {
  const product = app.products[0];
  return (
    <div className="flex h-full flex-col bg-[#121016] text-[#e7e0ec]">
      <div className="flex items-center justify-between px-[1.3em] pt-[0.7em] text-[0.9em]">
        <span>12:00</span>
        <span className="flex items-center gap-[0.35em]">
          <span className="h-[0.75em] w-[0.75em] rotate-45 rounded-[0.1em] bg-[#e7e0ec]/85" />
          <span className="h-[0.85em] w-[0.5em] rounded-[0.12em] bg-[#e7e0ec]/85" />
        </span>
      </div>
      <div className="flex items-center justify-between px-[1.2em] pb-[0.4em] pt-[1em]">
        {tab === 2 ? (
          <ArrowLeft className="size-[1.6em]" />
        ) : (
          <span className="text-[1.6em] font-normal">{tab === 0 ? app.tabs[0] : app.tabs[1]}</span>
        )}
        <Bell className="size-[1.4em] text-[#cac4d0]" />
      </div>
      <div className="min-h-0 flex-1 overflow-hidden px-[1.2em]">
        {tab === 2 ? (
          <>
            <Thumb index={0} className="aspect-square w-full rounded-[1.6em]" />
            <p className="mt-[0.8em] text-[1.5em] leading-tight">{product.name}</p>
            <p className="text-[1.05em] text-[#cac4d0]">{product.price}</p>
            <span className="mt-[0.9em] block rounded-full bg-[#d0bcff] py-[0.7em] text-center text-[1em] font-medium text-[#381e72]">
              {app.open}
            </span>
            <span className="mt-[0.5em] block rounded-full py-[0.65em] text-center text-[1em] font-medium text-[#d0bcff] ring-1 ring-[#938f99]">
              {app.save}
            </span>
          </>
        ) : (
          <>
            {tab === 1 && (
              <span className="mb-[0.7em] flex items-center gap-[0.6em] rounded-full bg-[#2b2930] px-[1em] py-[0.7em] text-[1em] text-[#cac4d0]">
                <Search className="size-[1.1em]" />
                {app.query}
              </span>
            )}
            <div className="flex gap-[0.45em] overflow-hidden text-[0.88em]">
              {(tab === 0 ? app.categories : app.filters).map((chip, i) => (
                <span
                  key={chip}
                  className={`flex shrink-0 items-center gap-[0.3em] rounded-[0.6em] px-[0.75em] py-[0.35em] ${
                    i === 0 ? "bg-[#4a4458] text-[#e8def8]" : "text-[#cac4d0] ring-1 ring-inset ring-[#938f99]"
                  }`}
                >
                  {i === 0 && <Check className="size-[1em]" />}
                  {chip}
                </span>
              ))}
            </div>
            {tab === 0 ? (
              <div className="mt-[0.9em] grid grid-cols-2 gap-[0.6em]">
                {app.products.map((item, i) => (
                  <span key={item.name} onClick={onOpen} className="block cursor-pointer overflow-hidden rounded-[1em] bg-[#211f26]">
                    <Thumb index={i} className="aspect-[4/3] w-full" />
                    <span className="block truncate px-[0.6em] pt-[0.4em] text-[0.95em]">{item.name}</span>
                    <span className="block px-[0.6em] pb-[0.5em] text-[0.85em] text-[#cac4d0]">{item.price}</span>
                  </span>
                ))}
              </div>
            ) : (
              <div className="mt-[0.6em]">
                {app.products.map((item, i) => (
                  <span key={item.name} onClick={onOpen} className="flex cursor-pointer items-center gap-[0.8em] py-[0.5em]">
                    <Thumb index={i} className="size-[3.2em] shrink-0 rounded-full" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[1em]">{item.name}</span>
                      <span className="block text-[0.85em] text-[#cac4d0]">{item.price}</span>
                    </span>
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <div className="grid grid-cols-4 bg-[#1d1b20] px-[0.4em] pb-[1.3em] pt-[0.7em] text-[0.75em]">
        {app.nav.map((label, i) => {
          const Icon = NAV_ICONS[i];
          const on = (tab === 1 ? 1 : 0) === i;
          return (
            <span key={label} className="flex flex-col items-center gap-[0.3em]">
              <span className={`grid h-[2.6em] w-[4.6em] place-items-center rounded-full ${on ? "bg-[#4a4458] text-[#e8def8]" : "text-[#cac4d0]"}`}>
                <Icon className="size-[1.8em]" />
              </span>
              <span className={on ? "font-medium text-[#e8def8]" : "text-[#cac4d0]"}>{label}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

function Push({ platform, app }) {
  const ios = platform === "ios";
  return (
    <motion.div
      initial={{ y: "-140%", opacity: 0 }}
      animate={{ y: "0%", opacity: 1 }}
      exit={{ y: "-140%", opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE_IN_OUT }}
      className={`absolute inset-x-[0.6em] top-[2.6em] z-20 flex gap-[0.6em] p-[0.7em] text-left shadow-[0_1em_2em_-0.6em_rgb(0_0_0/0.8)] ${
        ios ? "rounded-[1.3em] bg-[#2c2c30]/95 text-white" : "rounded-[1.1em] bg-[#2b2930] text-[#e7e0ec]"
      }`}
    >
      <span className={`grid size-[2.4em] shrink-0 place-items-center bg-accent ${ios ? "rounded-[0.6em]" : "rounded-full"}`}>
        <Bell className="size-[1.2em] text-white" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex justify-between text-[0.8em] opacity-70">
          <span>{app.name}</span>
          <span>{app.now}</span>
        </span>
        <span className="block truncate text-[0.95em] font-semibold">{app.pushTitle}</span>
        <span className="block text-[0.85em] leading-snug opacity-80">{app.pushBody}</span>
      </span>
    </motion.div>
  );
}

function Phone({ platform, tab, app, push, onOpen, onFront, front, caption, via, pushVersion }) {
  const ios = platform === "ios";
  return (
    <div
      onClick={onFront}
      className={`absolute top-0 flex h-full -translate-x-1/2 flex-col items-center transition-[translate,scale,filter] duration-500 ease-in-out motion-reduce:transition-none ${
        ios ? "left-[35%] lg:left-[38%]" : "left-[65%] lg:left-[62%]"
      } ${front ? "z-20" : "z-10 scale-[0.9] brightness-[0.55] lg:scale-100 lg:brightness-100"}`}
    >
      <div
        className={`relative h-[calc(100%-44px)] overflow-hidden bg-black p-[2.2%] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_255_255/0.14)] ${
          ios ? "rounded-[13%/6.2%]" : "rounded-[10%/4.8%]"
        }`}
        style={{ aspectRatio: "9 / 19.5" }}
        aria-hidden="true"
      >
        <div
          className={`relative h-full overflow-hidden [container-type:inline-size] ${ios ? "rounded-[11%/5.2%]" : "rounded-[8.5%/4%]"}`}
        >
          <div className="h-full" style={{ fontSize: "3.9cqw" }}>
            {ios ? <IosScreen tab={tab} app={app} onOpen={onOpen} /> : <AndroidScreen tab={tab} app={app} onOpen={onOpen} />}
            {ios ? (
              <span className="absolute left-1/2 top-[1.1%] h-[3.6%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
            ) : (
              <span className="absolute left-1/2 top-[1.3%] size-[3.4%] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10" />
            )}
            <span
              className={`absolute bottom-[0.9%] left-1/2 h-[0.5%] -translate-x-1/2 rounded-full ${ios ? "w-[36%] bg-white/80" : "w-[28%] bg-white/50"}`}
            />
            <AnimatePresence>{push && <Push key={pushVersion} platform={platform} app={app} />}</AnimatePresence>
          </div>
        </div>
      </div>
      <p
        className={`mt-3 flex items-center gap-1.5 whitespace-nowrap text-[12px] text-muted transition-opacity duration-300 ease-in-out motion-reduce:transition-none ${
          front ? "" : "max-lg:opacity-0"
        }`}
      >
        <img src={ios ? "/icons/apple.svg" : "/icons/android.svg"} alt="" width={14} height={14} className="size-3.5" />
        {caption}
        <span
          className={`rounded-full px-1.5 font-mono text-[10px] ring-1 transition-colors duration-300 ease-in-out ${
            push ? "text-accent-soft ring-accent/50" : "text-subtle ring-white/10"
          }`}
        >
          {via}
        </span>
      </p>
    </div>
  );
}

export default function MobileShowcase({ copy, ui }) {
  const uid = useId();
  const { ref, reduced } = useShowcase(0.3);
  const [tab, setTab] = useState(0);
  const [front, setFront] = useState("ios");
  const [push, setPush] = useState(false);
  const [version, setVersion] = useState(0);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const send = () => {
    setPush(true);
    setVersion((v) => v + 1);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPush(false), reduced ? 5000 : 3600);
  };

  const app = copy.app;

  return (
    <div ref={ref} className="panel overflow-hidden p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label={copy.tabsLabel} className="inline-flex rounded-full bg-white/[0.03] p-1 ring-1 ring-white/10">
          {copy.screens.map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              id={`${uid}-tab-${i}`}
              aria-selected={tab === i}
              aria-controls={`${uid}-panel`}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
              onKeyDown={(event) => rovingKeys(event, i, copy.screens.length, setTab)}
              className={`h-8 rounded-full px-3.5 text-[13px] font-medium transition-colors duration-200 ease-in-out ${
                tab === i ? "bg-white/[0.09] text-fg shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]" : "text-muted hover:text-fg"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <SampleBadge>{ui.sample}</SampleBadge>
          <button
            type="button"
            onClick={send}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent-strong px-3.5 text-[13px] font-medium text-white transition-[filter] duration-200 ease-in-out hover:brightness-110"
          >
            <Bell className="size-3.5" aria-hidden="true" />
            {copy.pushButton}
          </button>
        </div>
      </div>

      <div className="mt-4 lg:hidden">
        <Segmented
          options={[
            { id: "ios", label: copy.platforms[0] },
            { id: "android", label: copy.platforms[1] },
          ]}
          value={front}
          onChange={setFront}
          label={copy.frontLabel}
          size="sm"
        />
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tab}`} className="relative mt-5 h-[440px] sm:h-[540px]">
        <p className="sr-only" aria-live="polite">
          {copy.descriptions[tab]}
          {push ? ` ${copy.pushSent}` : ""}
        </p>
        <Phone
          platform="ios"
          tab={tab}
          app={app}
          push={push}
          pushVersion={version}
          onOpen={() => setTab(2)}
          onFront={() => setFront("ios")}
          front={front === "ios"}
          caption={copy.captions[0]}
          via="APNs"
        />
        <Phone
          platform="android"
          tab={tab}
          app={app}
          push={push}
          pushVersion={version}
          onOpen={() => setTab(2)}
          onFront={() => setFront("android")}
          front={front === "android"}
          caption={copy.captions[1]}
          via="FCM"
        />
      </div>
    </div>
  );
}
