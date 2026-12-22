"use client";
import { useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { Braces, Check, Database, Monitor, ShoppingBag } from "lucide-react";
import { IPhone, Pixel } from "@/components/devices/Phone";
import ProductArt from "@/components/devices/ProductArt";

const i = (n) => ({ "--i": n });

const ENTER = 900;

const LOOPS = {
  "frontend-backend": [1200, 600, 300, 600, 300, 600, 300, 600, 450],
  "stripe-payments": [2400, 300, 600, 550, 180, 650],
  ecommerce: [2600, 180, 500, 400],
  "discord-bots": [2800, 300, 450, 900, 350],
  "mobile-apps": [1800, 900, 1900, 300],
};

const MOBILE = {
  en: {
    title: "Discover",
    chips: ["All", "Shoes", "Bags"],
    items: [
      ["Sneakers", "$89"],
      ["Backpack", "$54"],
      ["Headphones", "$79"],
      ["Jacket", "$65"],
    ],
    size: "Size",
    add: "Add to cart",
    app: "Sample app",
    now: "now",
    push: "Price drop",
    body: "An item you saved is cheaper today.",
  },
  pl: {
    title: "Odkrywaj",
    chips: ["Wszystko", "Buty", "Torby"],
    items: [
      ["Sneakersy", "349 zł"],
      ["Plecak", "199 zł"],
      ["Słuchawki", "299 zł"],
      ["Kurtka", "259 zł"],
    ],
    size: "Rozmiar",
    add: "Do koszyka",
    app: "Przykładowa aplikacja",
    now: "teraz",
    push: "Niższa cena",
    body: "Zapisany produkt jest dziś tańszy.",
  },
};

function useLoop(steps) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host || !steps) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let running = false;
    let seen = false;

    const halt = () => {
      clearTimeout(timer);
      running = false;
      delete el.dataset.step;
    };

    const start = () => {
      running = true;
      let k = 0;
      let at = performance.now() + Math.max(ENTER, steps[0]);
      const tick = () => {
        k = (k + 1) % steps.length;
        el.dataset.step = String(k);
        at = Math.max(at + steps[k], performance.now() + steps[k] / 2);
        timer = setTimeout(tick, at - performance.now());
      };
      timer = setTimeout(tick, at - performance.now());
    };

    const update = () => {
      const want = seen && host.dataset.on === "true" && document.visibilityState === "visible";
      if (want && !running) start();
      else if (!want && running) halt();
    };

    const io = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      update();
    });
    io.observe(el);
    const mo = new MutationObserver(update);
    mo.observe(host, { attributes: true, attributeFilter: ["data-on"] });
    document.addEventListener("visibilitychange", update);

    return () => {
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", update);
      halt();
    };
  }, [steps]);

  return ref;
}

function Window({ children, className = "", n = 0 }) {
  return (
    <div className={`sv-window sv-i ${className}`} style={i(n)}>
      <div className="sv-window-bar">
        <span />
        <span />
        <span />
      </div>
      {children}
    </div>
  );
}

function Website() {
  return (
    <Window className="w-[78%] max-w-[340px]">
      <div className="flex flex-col gap-2 p-4">
        <span className="sv-line sv-i w-[58%] bg-accent-soft/70" style={i(1)} />
        <span className="sv-line sv-i w-[40%]" style={i(2)} />
        <span className="sv-pill sv-i mt-1" style={i(3)} />
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[4, 5, 6].map((n) => (
            <span key={n} className="sv-tile sv-i h-12" style={i(n)} />
          ))}
        </div>
      </div>
    </Window>
  );
}

const BARS = [38, 62, 48, 80, 56, 92, 70];

function WebApp() {
  return (
    <Window className="w-[82%] max-w-[360px]">
      <div className="flex gap-3 p-3.5">
        <div className="flex w-[22%] flex-col gap-2 pt-1">
          {[1, 2, 3, 4].map((n) => (
            <span key={n} className={`sv-line sv-i ${n === 1 ? "bg-accent-soft/70" : ""}`} style={i(n)} />
          ))}
        </div>
        <div className="flex flex-1 flex-col gap-2.5">
          <div className="grid grid-cols-3 gap-2">
            {[2, 3, 4].map((n) => (
              <span key={n} className="sv-tile sv-i h-9" style={i(n)} />
            ))}
          </div>
          <div className="sv-tile sv-i flex h-[92px] items-end gap-1.5 px-2.5 pb-2" style={i(5)}>
            {BARS.map((h, n) => (
              <span key={n} className="sv-bar flex-1" style={{ height: `${h}%`, "--b": n }} />
            ))}
          </div>
        </div>
      </div>
    </Window>
  );
}

function Payments() {
  return (
    <div className="relative flex w-[84%] max-w-[360px] items-center justify-center">
      <div className="sv-card sv-i absolute left-0 top-[14%] w-[52%]" style={i(1)}>
        <span className="sv-chip" />
        <span className="sv-card-num mt-auto">•••• 4242</span>
        <span className="sv-line mt-1.5 w-[40%] bg-white/25" />
      </div>
      <div className="sv-window sv-i relative z-[2] ml-auto w-[60%] p-3.5" style={i(2)}>
        <span className="sv-line sv-i w-[45%] bg-accent-soft/70" style={i(3)} />
        <span className="sv-field sv-i mt-3" style={i(4)}>
          <span className="sv-type sv-t1 w-[64%]" />
        </span>
        <span className="sv-i mt-2 grid grid-cols-2 gap-2" style={i(5)}>
          <span className="sv-field">
            <span className="sv-type sv-t2 w-[52%]" />
          </span>
          <span className="sv-field">
            <span className="sv-type sv-t3 w-[34%]" />
          </span>
        </span>
        <span className="sv-pay sv-i mt-3" style={i(6)}>
          <span className="sv-pay-label sv-line w-[36%] bg-white/80" />
          <span className="sv-spin" />
        </span>
      </div>
      <span className="sv-badge sv-pop sv-paid absolute -right-2 -top-3" style={i(7)}>
        <Check className="size-4" strokeWidth={3} />
      </span>
    </div>
  );
}

function Store() {
  return (
    <div className="relative w-[78%] max-w-[330px]">
      <div className="grid grid-cols-2 gap-2.5">
        {[0, 1, 2, 3].map((n) => (
          <div key={n} className="sv-i" style={i(n + 1)}>
            <div className={`sv-window p-1.5 ${n === 1 ? "sv-buy" : ""}`}>
              <ProductArt index={n} className="sv-shot" />
              <span className="sv-line mx-1 mt-2 w-[62%]" />
              <span className="sv-line mx-1 mb-1 mt-1.5 w-[30%] bg-accent-soft/60" />
            </div>
          </div>
        ))}
      </div>
      <span className="sv-fly">+1</span>
      <span className="sv-badge sv-pop sv-bag absolute -right-3 -top-3" style={i(6)}>
        <ShoppingBag className="size-4" />
      </span>
    </div>
  );
}

function Stack() {
  const nodes = [
    { Icon: Monitor, label: "UI" },
    { Icon: Braces, label: "API" },
    { Icon: Database, label: "DB" },
  ];
  return (
    <div className="flex w-[88%] max-w-[360px] items-center">
      {nodes.map(({ Icon, label }, n) => (
        <div key={label} className="contents">
          {n > 0 && (
            <span className="sv-wire sv-i" style={i(n * 2)}>
              <span className={`sv-run sv-run-req sv-q${n}`}>
                <span />
              </span>
              <span className={`sv-run sv-run-res sv-r${n}`}>
                <span />
              </span>
            </span>
          )}
          <div className={`sv-node sv-n${n} sv-i`} style={i(n * 2 + 1)}>
            <Icon className="size-5" />
            <span>{label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function Push({ ios, t, className }) {
  return (
    <span className={`dv-push ${ios ? "dv-push-ios" : "dv-push-android"} sv-push ${className}`}>
      <span className="dv-push-icon">
        <i className="dv-ic dv-ic-bag" />
      </span>
      {ios ? (
        <span className="dv-push-body">
          <span className="dv-push-row">
            <span className="dv-push-title dv-clip">{t.push}</span>
            <span className="dv-push-time">{t.now}</span>
          </span>
          <span className="dv-push-text">{t.body}</span>
        </span>
      ) : (
        <span className="dv-push-body">
          <span className="dv-push-meta dv-clip">
            {t.app} · {t.now}
          </span>
          <span className="dv-push-title dv-clip">{t.push}</span>
          <span className="dv-push-text">{t.body}</span>
        </span>
      )}
    </span>
  );
}

const TABS = ["house-fill", "search", "heart", "user"];

function Mobile() {
  const params = useParams();
  const t = MOBILE[params?.lang === "pl" ? "pl" : "en"];
  return (
    <div className="flex items-end justify-center gap-5">
      <IPhone className="sv-dv sv-dv-l sv-i" style={i(1)} overlay={<Push ios t={t} className="sv-push-a" />}>
        <div className="mb-screen mb-ios">
          <div className="mb-ios-head">
            <p className="mb-ios-title">{t.title}</p>
            <span className="mb-ios-avatar">
              <i className="dv-ic dv-ic-bell size-[1.9em]" />
            </span>
          </div>
          <div className="mb-ios-chips">
            {t.chips.map((chip, n) => (
              <span key={chip} className={`mb-ios-chip ${n === 0 ? "mb-ios-chip-on" : ""}`}>
                {chip}
              </span>
            ))}
          </div>
          <div className="mt-[1.6em] grid grid-cols-2 gap-x-[1.2em] gap-y-[1.4em] px-[1.6em]">
            {t.items.map(([name, price], n) => (
              <span key={name} className="block">
                <ProductArt index={n} className="aspect-square w-full rounded-[1.4em]" />
                <span className="mt-[0.6em] block truncate text-[1.5em] font-semibold">{name}</span>
                <span className="block text-[1.4em] text-white/55">{price}</span>
              </span>
            ))}
          </div>
          <div className="mb-ios-tabbar">
            {TABS.map((icon, n) => (
              <span key={icon} className="mb-ios-tab" data-on={n === 0 || undefined}>
                <i className={`dv-ic dv-ic-${icon}`} />
              </span>
            ))}
          </div>
        </div>
      </IPhone>
      <Pixel className="sv-dv sv-dv-r sv-i" style={i(3)} overlay={<Push t={t} className="sv-push-b" />}>
        <div className="mb-screen mb-and">
          <div className="mb-and-bar">
            <i className="dv-ic dv-ic-back size-[2.4em]" />
            <span className="ml-auto flex gap-[2.2em]">
              <i className="dv-ic dv-ic-heart size-[2.4em]" />
              <i className="dv-ic dv-ic-bag size-[2.4em]" />
            </span>
          </div>
          <ProductArt index={0} className="mx-[1.6em] aspect-square rounded-[2.8em]" />
          <div className="px-[2em]">
            <p className="mt-[1.6em] text-[2.6em] leading-[1.15]">{t.items[0][0]}</p>
            <p className="mt-[0.3em] text-[2.2em] font-medium text-[#d0bcff]">{t.items[0][1]}</p>
            <p className="mt-[1.2em] text-[1.4em] font-medium text-[#cac4d0]">{t.size}</p>
            <div className="mt-[0.7em] flex gap-[0.7em]">
              {["40", "41", "42", "43"].map((size, n) => (
                <span key={size} className={`mb-and-size ${n === 1 ? "mb-and-size-on" : ""}`}>
                  {size}
                </span>
              ))}
            </div>
            <span className="mb-and-cta mt-[1.8em]">{t.add}</span>
          </div>
        </div>
      </Pixel>
    </div>
  );
}

function Bot() {
  return (
    <div className="sv-window sv-i w-[80%] max-w-[340px] p-3.5" style={i(0)}>
      <div className="sv-i flex items-start gap-2.5 py-1.5" style={i(1)}>
        <span className="sv-avatar" />
        <div className="flex flex-1 flex-col gap-1.5 pt-0.5">
          <span className="sv-line w-[30%] bg-white/30" />
          <span className="sv-line w-[78%]" />
        </div>
      </div>
      <div className="sv-i" style={i(2)}>
        <div className="sv-msg flex items-start gap-2.5 py-1.5">
          <span className="sv-avatar" />
          <div className="flex flex-1 flex-col items-start gap-1.5 pt-0.5">
            <span className="sv-line w-[24%] bg-white/30" />
            <span className="sv-cmd">/order</span>
          </div>
        </div>
      </div>
      <div className="sv-i flex items-start gap-2.5 py-1.5" style={i(3)}>
        <span className="sv-avatar sv-avatar-bot" />
        <div className="grid flex-1">
          <span className="sv-typing [grid-area:1/1]">
            <span />
            <span />
            <span />
          </span>
          <div className="sv-embed sv-reply [grid-area:1/1]">
            <span className="sv-line w-[50%] bg-accent-soft/70" />
            <span className="sv-line mt-2 w-[85%]" />
            <span className="sv-line mt-1.5 w-[60%]" />
            <span className="sv-pill mt-2.5 h-5 w-16" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Layers() {
  return (
    <div className="relative h-[60%] w-[60%]">
      {[0, 1, 2].map((n) => (
        <span key={n} className="sv-window sv-i absolute inset-0" style={{ ...i(n), translate: `${n * 14}px ${n * -14}px` }} />
      ))}
    </div>
  );
}

const VISUALS = {
  websites: Website,
  "web-applications": WebApp,
  "stripe-payments": Payments,
  ecommerce: Store,
  "frontend-backend": Stack,
  "mobile-apps": Mobile,
  "discord-bots": Bot,
};

export default function ServiceVisual({ kind, className = "" }) {
  const Visual = VISUALS[kind] ?? Layers;
  const ref = useLoop(LOOPS[kind]);
  return (
    <div ref={ref} className={`sv ${className}`} aria-hidden="true">
      <Visual />
    </div>
  );
}
