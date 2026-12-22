"use client";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bell } from "lucide-react";
import { EASE_IN_OUT } from "@/lib/motion";
import { IPhone, Pixel } from "@/components/devices/Phone";
import ProductArt from "@/components/devices/ProductArt";
import { SampleBadge, Segmented, rovingKeys, useShowcase } from "@/components/services/showcase/shared";

const NAV_ICONS = ["house", "search", "heart", "user"];
const SIZES = ["40", "41", "42", "43", "44"];

function IosTabBar({ app, tab }) {
  return (
    <div className="mb-ios-tabbar">
      {app.nav.map((label, i) => {
        const on = (tab === 1 ? 1 : 0) === i;
        return (
          <span key={label} className="mb-ios-tab" data-on={on || undefined}>
            <i className={`dv-ic dv-ic-${NAV_ICONS[i]}${on && i === 0 ? "-fill" : ""}`} />
            <span>{label}</span>
          </span>
        );
      })}
    </div>
  );
}

function IosScreen({ tab, app, onOpen }) {
  const product = app.products[0];
  return (
    <div className="mb-screen mb-ios">
      <div key={tab} className="mb-fade">
        {tab === 2 ? (
          <>
            <div className="mb-ios-nav">
              <i className="dv-ic dv-ic-chevron-left size-[2.4em]" />
              <span>{app.tabs[0]}</span>
              <span className="ml-auto flex gap-[1.6em]">
                <i className="dv-ic dv-ic-heart size-[2.1em]" />
                <i className="dv-ic dv-ic-bag size-[2.1em]" />
              </span>
            </div>
            <ProductArt index={0} className="mx-[1.6em] mt-[0.8em] aspect-square rounded-[2.2em]" />
            <div className="px-[1.6em]">
              <p className="mt-[1.4em] text-[1.4em] font-semibold uppercase tracking-[0.04em] text-[#a46bff]">{app.categories[1]}</p>
              <p className="mt-[0.2em] text-[2.6em] font-bold leading-[1.1] tracking-[-0.02em]">{product.name}</p>
              <p className="mt-[0.3em] text-[2em] font-semibold text-white/90">{product.price}</p>
              <p className="mt-[1.2em] text-[1.4em] font-semibold text-white/60">{app.sizeLabel}</p>
              <div className="mt-[0.6em] flex gap-[0.7em]">
                {SIZES.map((size, i) => (
                  <span key={size} className={`mb-ios-size ${i === 1 ? "mb-ios-size-on" : ""}`}>
                    {size}
                  </span>
                ))}
              </div>
              <span className="mb-ios-cta mt-[1.6em]">
                <i className="dv-ic dv-ic-bag size-[1.1em]" />
                {app.open}
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="mb-ios-head">
              <p className="mb-ios-title">{tab === 0 ? app.tabs[0] : app.tabs[1]}</p>
              <span className="mb-ios-avatar">
                <i className="dv-ic dv-ic-bell size-[1.9em]" />
              </span>
            </div>
            {tab === 1 && (
              <span className="mb-ios-search">
                <i className="dv-ic dv-ic-search size-[1.7em] text-[#8e8e93]" />
                <span>{app.query}</span>
              </span>
            )}
            <div className="mb-ios-chips">
              {(tab === 0 ? app.categories : app.filters).map((chip, i) => (
                <span key={chip} className={`mb-ios-chip ${i === 0 ? "mb-ios-chip-on" : ""}`}>
                  {chip}
                </span>
              ))}
            </div>
            {tab === 0 ? (
              <>
                <div className="mb-ios-section">
                  <span>{app.section}</span>
                  <span className="mb-ios-link">{app.seeAll}</span>
                </div>
                <div className="grid grid-cols-2 gap-x-[1.2em] gap-y-[1.6em] px-[1.6em]">
                  {app.products.map((item, i) => (
                    <span key={item.name} onClick={onOpen} className="block cursor-pointer">
                      <span className="relative block">
                        <ProductArt index={i} className="aspect-square w-full rounded-[1.4em]" />
                        {i === 0 && (
                          <span className="mb-ios-fav">
                            <i className="dv-ic dv-ic-heart-fill size-[1.4em]" />
                          </span>
                        )}
                      </span>
                      <span className="mt-[0.7em] block truncate text-[1.5em] font-semibold tracking-[-0.01em]">{item.name}</span>
                      <span className="block text-[1.4em] text-white/55">{item.price}</span>
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <div className="mt-[0.6em] pl-[1.6em]">
                {app.products.map((item, i) => (
                  <span key={item.name} onClick={onOpen} className="mb-ios-row">
                    <ProductArt index={i} className="size-[6.2em] shrink-0 rounded-[1.1em]" />
                    <span className="mb-ios-row-text">
                      <span className="block truncate text-[1.7em] font-medium tracking-[-0.01em]">{item.name}</span>
                      <span className="block text-[1.4em] text-white/55">{item.price}</span>
                    </span>
                    <i className="dv-ic dv-ic-chevron-right mr-[1.6em] size-[1.7em] shrink-0 text-white/30" />
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <IosTabBar app={app} tab={tab} />
    </div>
  );
}

function AndroidNav({ app, tab }) {
  return (
    <div className="mb-and-nav">
      {app.nav.map((label, i) => {
        const on = (tab === 1 ? 1 : 0) === i;
        return (
          <span key={label} className="mb-and-tab" data-on={on || undefined}>
            <span className="mb-and-pill">
              <i className={`dv-ic dv-ic-${NAV_ICONS[i]}${on && i === 0 ? "-fill" : ""} size-[2.4em]`} />
            </span>
            <span className="truncate">{label}</span>
          </span>
        );
      })}
    </div>
  );
}

function AndroidScreen({ tab, app, onOpen }) {
  const product = app.products[0];
  return (
    <div className="mb-screen mb-and">
      <div key={tab} className="mb-fade">
        {tab === 2 ? (
          <>
            <div className="mb-and-bar">
              <i className="dv-ic dv-ic-back size-[2.4em]" />
              <span className="ml-auto flex gap-[2.2em]">
                <i className="dv-ic dv-ic-heart size-[2.4em]" />
                <i className="dv-ic dv-ic-bag size-[2.4em]" />
              </span>
            </div>
            <ProductArt index={0} className="mx-[1.6em] aspect-square rounded-[2.8em]" />
            <div className="px-[2em]">
              <p className="mt-[1.6em] text-[2.6em] leading-[1.15]">{product.name}</p>
              <p className="mt-[0.3em] text-[2.2em] font-medium text-[#d0bcff]">{product.price}</p>
              <p className="mt-[1.2em] text-[1.4em] font-medium text-[#cac4d0]">{app.sizeLabel}</p>
              <div className="mt-[0.7em] flex gap-[0.7em]">
                {SIZES.map((size, i) => (
                  <span key={size} className={`mb-and-size ${i === 1 ? "mb-and-size-on" : ""}`}>
                    {size}
                  </span>
                ))}
              </div>
              <span className="mb-and-cta mt-[1.8em]">{app.open}</span>
              <span className="mb-and-cta mb-and-cta-alt mt-[0.8em]">
                <i className="dv-ic dv-ic-bookmark size-[1.1em]" />
                {app.save}
              </span>
            </div>
          </>
        ) : (
          <>
            {tab === 0 ? (
              <div className="mb-and-bar">
                <span className="text-[2.2em]">{app.tabs[0]}</span>
                <span className="ml-auto flex items-center gap-[2em]">
                  <i className="dv-ic dv-ic-bell size-[2.4em] text-[#cac4d0]" />
                  <span className="mb-and-avatar">S</span>
                </span>
              </div>
            ) : (
              <span className="mb-and-search">
                <i className="dv-ic dv-ic-search size-[2.4em] shrink-0" />
                <span className="flex-1 truncate">{app.query}</span>
                <span className="mb-and-avatar">S</span>
              </span>
            )}
            <div className="mb-and-chips">
              {(tab === 0 ? app.categories : app.filters).map((chip, i) => (
                <span key={chip} className={`mb-and-chip ${i === 0 ? "mb-and-chip-on" : ""}`}>
                  {i === 0 && <i className="dv-ic dv-ic-check size-[1.3em]" />}
                  {chip}
                </span>
              ))}
            </div>
            {tab === 0 ? (
              <div className="mt-[1.4em] grid grid-cols-2 gap-[0.8em] px-[1.6em]">
                {app.products.map((item, i) => (
                  <span key={item.name} onClick={onOpen} className="mb-and-card">
                    <ProductArt index={i} className="aspect-[1/0.9] w-full" />
                    <span className="block truncate px-[1.2em] pt-[0.9em] text-[1.6em]">{item.name}</span>
                    <span className="block px-[1.2em] pb-[1em] text-[1.4em] text-[#cac4d0]">{item.price}</span>
                  </span>
                ))}
              </div>
            ) : (
              <div className="mt-[0.8em]">
                {app.products.map((item, i) => (
                  <span key={item.name} onClick={onOpen} className="mb-and-row">
                    <ProductArt index={i} className="size-[5.6em] shrink-0 rounded-[0.8em]" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[1.6em]">{item.name}</span>
                      <span className="block text-[1.4em] text-[#cac4d0]">{item.price}</span>
                    </span>
                    <i className="dv-ic dv-ic-chevron-right size-[2.4em] shrink-0 text-[#cac4d0]" />
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <AndroidNav app={app} tab={tab} />
    </div>
  );
}

function Push({ platform, app, reduced }) {
  const ios = platform === "ios";
  const away = reduced ? "0%" : "-130%";
  return (
    <motion.div
      initial={{ y: away, opacity: 0 }}
      animate={{ y: "0%", opacity: 1, transition: { duration: reduced ? 0.2 : 0.35, ease: EASE_IN_OUT } }}
      exit={{ y: away, opacity: 0, transition: { duration: reduced ? 0.15 : 0.25, ease: EASE_IN_OUT } }}
      className={`dv-push ${ios ? "dv-push-ios" : "dv-push-android"}`}
    >
      <span className="dv-push-icon">
        <i className="dv-ic dv-ic-bag" />
      </span>
      {ios ? (
        <span className="dv-push-body">
          <span className="dv-push-row">
            <span className="dv-push-title dv-clip">{app.pushTitle}</span>
            <span className="dv-push-time">{app.now}</span>
          </span>
          <span className="dv-push-text">{app.pushBody}</span>
        </span>
      ) : (
        <span className="dv-push-body">
          <span className="dv-push-meta dv-clip">
            {app.name} · {app.now}
          </span>
          <span className="dv-push-title dv-clip">{app.pushTitle}</span>
          <span className="dv-push-text">{app.pushBody}</span>
        </span>
      )}
    </motion.div>
  );
}

function Phone({ platform, tab, app, push, onOpen, onFront, front, caption, via, pushVersion, reduced }) {
  const ios = platform === "ios";
  const Frame = ios ? IPhone : Pixel;
  const overlay = (
    <>
      <AnimatePresence>{push && <Push key={pushVersion} platform={platform} app={app} reduced={reduced} />}</AnimatePresence>
      <span className="mb-scrim" />
    </>
  );
  return (
    <div
      onClick={onFront}
      data-front={front}
      className={`mb-phone ${ios ? "left-[33%] lg:left-[37%]" : "left-[67%] lg:left-[63%]"} ${front ? "z-20" : "z-10"}`}
    >
      <Frame className={ios ? "mb-device mb-device-ios" : "mb-device"} overlay={overlay}>
        {ios ? <IosScreen tab={tab} app={app} onOpen={onOpen} /> : <AndroidScreen tab={tab} app={app} onOpen={onOpen} />}
      </Frame>
      <p className="mb-caption mt-3 flex items-center gap-1.5 whitespace-nowrap text-[12px] text-muted">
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

      <div
        id={`${uid}-panel`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${tab}`}
        className="mb-stage relative mt-5 h-[440px] sm:h-[540px]"
      >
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
          reduced={reduced}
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
          reduced={reduced}
        />
      </div>
    </div>
  );
}
