import { Braces, Check, Database, Monitor, ShoppingBag } from "lucide-react";

const i = (n) => ({ "--i": n });

function Window({ children, className = "" }) {
  return (
    <div className={`sv-window sv-i ${className}`} style={i(0)}>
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
              <span key={n} className="sv-bar flex-1" style={{ height: `${h}%`, "--i": n + 5 }} />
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
        <span className="sv-line mt-auto w-[70%] bg-white/40" />
        <span className="sv-line mt-1.5 w-[40%] bg-white/25" />
      </div>
      <div className="sv-window sv-i ml-auto w-[60%] p-3.5" style={i(2)}>
        <span className="sv-line sv-i w-[45%] bg-accent-soft/70" style={i(3)} />
        <span className="sv-field sv-i mt-3" style={i(4)} />
        <span className="sv-field sv-i mt-2" style={i(5)} />
        <span className="sv-pay sv-i mt-3" style={i(6)}>
          <span className="sv-line w-[36%] bg-white/80" />
        </span>
      </div>
      <span className="sv-badge sv-pop absolute -right-2 -top-3" style={i(9)}>
        <Check className="size-4" strokeWidth={3} />
      </span>
    </div>
  );
}

function Store() {
  return (
    <div className="relative w-[78%] max-w-[330px]">
      <div className="grid grid-cols-2 gap-2.5">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="sv-window sv-i p-2" style={i(n)}>
            <span className={`sv-tile block h-10 ${n === 1 ? "sv-tile-accent" : ""}`} />
            <span className="sv-line mt-2 w-[70%]" />
            <span className="sv-line mt-1.5 w-[34%] bg-accent-soft/60" />
          </div>
        ))}
      </div>
      <span className="sv-badge sv-pop absolute -right-3 -top-3" style={i(7)}>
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
    <div className="flex w-[86%] max-w-[360px] items-center">
      {nodes.map(({ Icon, label }, n) => (
        <div key={label} className="contents">
          {n > 0 && (
            <span className="sv-wire sv-i" style={i(n * 2)}>
              <span className="sv-wire-pulse" style={{ animationDelay: `${n * 0.6}s` }} />
            </span>
          )}
          <div className="sv-node sv-i" style={i(n * 2 + 1)}>
            <Icon className="size-5" />
            <span>{label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function Phone({ variant, n }) {
  return (
    <div className={`sv-phone sv-i ${variant === "ios" ? "sv-phone-ios" : "sv-phone-android"}`} style={i(n)}>
      <span className="sv-phone-cam" />
      <div className="mt-6 flex flex-col gap-1.5 px-2.5">
        <span className="sv-line w-[60%] bg-accent-soft/70" />
        <span className="sv-tile h-14" />
        <span className="sv-line w-[80%]" />
        <span className="sv-line w-[50%]" />
        <span className="sv-tile h-8" />
      </div>
      <span className="sv-phone-tabs" />
    </div>
  );
}

function Mobile() {
  return (
    <div className="flex items-end justify-center gap-4">
      <Phone variant="ios" n={1} />
      <Phone variant="android" n={3} />
    </div>
  );
}

function Bot() {
  return (
    <div className="sv-window sv-i w-[80%] max-w-[340px] p-3.5" style={i(0)}>
      {[1, 3].map((n) => (
        <div key={n} className="sv-i flex items-start gap-2.5 py-1.5" style={i(n)}>
          <span className="sv-avatar" />
          <div className="flex flex-1 flex-col gap-1.5 pt-0.5">
            <span className="sv-line w-[30%] bg-white/30" />
            <span className="sv-line w-[78%]" />
          </div>
        </div>
      ))}
      <div className="sv-i flex items-start gap-2.5 py-1.5" style={i(5)}>
        <span className="sv-avatar sv-avatar-bot" />
        <div className="sv-embed flex-1">
          <span className="sv-line w-[50%] bg-accent-soft/70" />
          <span className="sv-line mt-2 w-[85%]" />
          <span className="sv-line mt-1.5 w-[60%]" />
          <span className="sv-pill mt-2.5 h-5 w-16" />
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
  return (
    <div className={`sv ${className}`} aria-hidden="true">
      <Visual />
    </div>
  );
}
