"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, CreditCard, FileText, Hash, KeyRound, LoaderCircle, Receipt, SendHorizontal, Smartphone, Wallet } from "lucide-react";
import { EASE_IN_OUT } from "@/lib/motion";
import { SampleBadge, useShowcase } from "@/components/services/showcase/shared";

const METHOD_ICONS = [CreditCard, Smartphone, Wallet];
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");

function Avatar({ bot, hue = 268 }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-9 shrink-0 place-items-center rounded-full text-[13px] font-semibold text-white ${bot ? "bg-accent" : ""}`}
      style={bot ? undefined : { background: `hsl(${hue} 45% 45%)` }}
    >
      {bot ? <Receipt className="size-4" /> : "Y"}
    </span>
  );
}

function Message({ bot, name, nameColor, app, children, reduced }) {
  return (
    <motion.li
      layout={reduced ? false : "position"}
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE_IN_OUT }}
      className="flex gap-3 px-3 py-1.5 sm:px-4"
    >
      <Avatar bot={bot} />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-[13.5px] font-medium" style={nameColor ? { color: nameColor } : undefined}>
          {name}
          {app && <span className="rounded bg-accent-strong px-1 text-[9.5px] font-semibold leading-4 text-white">{app}</span>}
        </p>
        <div className="mt-0.5 text-[13.5px] leading-relaxed text-[#dbdee1]">{children}</div>
      </div>
    </motion.li>
  );
}

export default function DiscordShowcase({ copy, ui }) {
  const { ref, reduced } = useShowcase(0.3);
  const [phase, setPhase] = useState(0);
  const [typing, setTyping] = useState(false);
  const [pick, setPick] = useState(null);
  const [sheet, setSheet] = useState(false);
  const [paying, setPaying] = useState(false);
  const [method, setMethod] = useState(0);
  const action = useRef(null);
  const user = useRef(false);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    if (user.current && !typing) action.current?.focus({ preventScroll: true });
  }, [phase, typing, sheet]);

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, reduced ? 0 : ms));
  };

  const reply = (next) => {
    user.current = true;
    setTyping(true);
    later(() => {
      setTyping(false);
      setPhase(next);
    }, 800);
  };

  const run = () => {
    user.current = true;
    setPhase(1);
    reply(2);
  };

  const choose = (i) => {
    setPick(i);
    reply(3);
  };

  const pay = () => {
    setPaying(true);
    later(() => {
      setPaying(false);
      setSheet(false);
      reply(4);
    }, 1100);
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    user.current = true;
    setTyping(false);
    setSheet(false);
    setPaying(false);
    setPick(null);
    setPhase(0);
  };

  const product = pick === null ? null : copy.products[pick];
  const granted = phase >= 4 && product?.role;
  const roleColor = granted ? `hsl(${product.hue} 80% 72%)` : undefined;
  const stepIndex = phase <= 1 ? 0 : phase === 2 ? 1 : phase === 3 ? 2 : 3;

  const messages = [
    <Message key="welcome" bot name={copy.bot} app={copy.app} reduced={reduced}>
      {copy.welcome}
    </Message>,
  ];
  if (phase >= 1) {
    messages.push(
      <Message key="cmd" name={copy.user} nameColor={roleColor} reduced={reduced}>
        <span className="text-[#949ba4]">{copy.used} </span>
        <span className="rounded bg-accent/20 px-1 font-medium text-accent-soft">{copy.command}</span>
      </Message>,
    );
  }
  if (phase >= 2) {
    messages.push(
      <Message key="menu" bot name={copy.bot} app={copy.app} reduced={reduced}>
        <div className="mt-1 max-w-[440px] rounded-lg border-l-[3px] border-accent bg-[#2b2d31] p-3">
          <p className="font-semibold text-white">{copy.menuTitle}</p>
          <p className="mt-0.5 text-[12.5px] text-[#b5bac1]">{copy.menuText}</p>
          <ul className="mt-2.5 grid gap-1.5">
            {copy.products.map((item, i) => (
              <li key={item.name} className="flex items-center gap-2 rounded-md bg-[#1e1f22] px-2.5 py-2">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium text-white">{item.name}</span>
                  <span className="block truncate text-[11.5px] text-[#949ba4]">
                    {item.detail} · {item.price}
                  </span>
                </span>
                <button
                  type="button"
                  ref={phase === 2 && i === 0 ? action : undefined}
                  disabled={phase !== 2}
                  onClick={() => choose(i)}
                  className={`h-7 shrink-0 rounded px-3 text-[12px] font-medium transition-colors duration-200 ease-in-out ${
                    pick === i ? "bg-success/80 text-black" : "bg-[#4e5058] text-white hover:bg-[#6d6f78] disabled:opacity-50 disabled:hover:bg-[#4e5058]"
                  }`}
                >
                  {copy.buy}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Message>,
    );
  }
  if (phase >= 3 && product) {
    messages.push(
      <Message key="ready" bot name={copy.bot} app={copy.app} reduced={reduced}>
        <p>{fill(copy.readyText, { name: product.name })}</p>
        <button
          type="button"
          ref={phase === 3 && !sheet ? action : undefined}
          disabled={phase !== 3}
          onClick={() => {
            user.current = true;
            setSheet(true);
          }}
          className="mt-1.5 inline-flex h-8 items-center gap-1.5 rounded bg-accent-strong px-3 text-[12.5px] font-medium text-white transition-[filter] duration-200 ease-in-out hover:brightness-110 disabled:opacity-60"
        >
          <CreditCard className="size-3.5" aria-hidden="true" />
          {copy.pay}
        </button>
      </Message>,
    );
  }
  if (phase >= 4 && product) {
    messages.push(
      <Message key="done" bot name={copy.bot} app={copy.app} reduced={reduced}>
        <p className="flex items-start gap-1.5">
          {product.role ? (
            <Check className="mt-1 size-3.5 shrink-0 text-success" aria-hidden="true" />
          ) : (
            <KeyRound className="mt-1 size-3.5 shrink-0 text-success" aria-hidden="true" />
          )}
          <span>
            {product.role
              ? fill(copy.grantedRole, { role: product.role })
              : fill(copy.grantedKey, { code: "SAMPLE-7Q2K-90XD" })}
          </span>
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          <span className="inline-flex h-7 items-center gap-1 rounded bg-[#4e5058] px-2.5 text-[12px] text-white">
            <Receipt className="size-3" aria-hidden="true" />
            {copy.receipt}
          </span>
          <span className="inline-flex h-7 items-center gap-1 rounded bg-[#4e5058] px-2.5 text-[12px] text-white">
            <FileText className="size-3" aria-hidden="true" />
            {copy.invoice}
          </span>
        </div>
      </Message>,
    );
  }

  const online = [
    { name: copy.user, you: true },
    ...copy.members.map((name) => ({ name })),
  ];

  return (
    <div ref={ref} className="panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <ol aria-label={copy.stepsLabel} className="flex items-center gap-1.5 text-[11.5px] sm:gap-2 sm:text-[12.5px]">
          {copy.steps.map((label, i) => (
            <li
              key={label}
              aria-current={i === stepIndex ? "step" : undefined}
              className={`flex items-center gap-1.5 ${i <= stepIndex ? "text-fg" : "text-subtle"}`}
            >
              <span
                className={`grid size-5 place-items-center rounded-full font-mono text-[10px] transition-colors duration-300 ease-in-out ${
                  i < stepIndex || phase >= 4 ? "bg-success/20 text-success" : i === stepIndex ? "bg-accent-strong text-white" : "bg-white/[0.06]"
                }`}
              >
                {i < stepIndex || phase >= 4 ? <Check className="size-3" aria-hidden="true" /> : i + 1}
              </span>
              <span className={i === stepIndex ? "" : "hidden sm:inline"}>{label}</span>
            </li>
          ))}
        </ol>
        <SampleBadge>{ui.sample}</SampleBadge>
      </div>

      <div className="grid h-[460px] bg-[#313338] sm:grid-cols-[64px_minmax(0,1fr)] lg:grid-cols-[64px_180px_minmax(0,1fr)_190px]">
        <div className="hidden flex-col items-center gap-2 bg-[#1e1f22] py-3 sm:flex" aria-hidden="true">
          <span className="grid size-11 place-items-center rounded-2xl bg-accent-strong text-[13px] font-semibold text-white">S</span>
          <span className="h-0.5 w-8 rounded bg-white/10" />
          <span className="size-11 rounded-full bg-[#313338]" />
          <span className="size-11 rounded-full bg-[#313338]" />
        </div>
        <div className="hidden flex-col bg-[#2b2d31] lg:flex" aria-hidden="true">
          <p className="border-b border-black/30 px-4 py-3 text-[14px] font-semibold text-white">{copy.server}</p>
          <div className="mt-3 grid gap-0.5 px-2 text-[14px]">
            {copy.channels.map((name) => (
              <span
                key={name}
                className={`flex items-center gap-1.5 rounded px-2 py-1.5 ${name === copy.channel ? "bg-white/[0.07] text-white" : "text-[#949ba4]"}`}
              >
                <Hash className="size-4 opacity-70" />
                {name}
              </span>
            ))}
          </div>
        </div>

        <div className="relative flex min-h-0 flex-col">
          <p className="flex items-center gap-1.5 border-b border-black/30 px-4 py-3 text-[14px] font-semibold text-white">
            <Hash className="size-4 text-[#949ba4]" aria-hidden="true" />
            {copy.channel}
          </p>
          <div className="relative flex min-h-0 flex-1 flex-col justify-end overflow-hidden">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-gradient-to-b from-[#313338] to-transparent"
            />
            <ul role="log" aria-live="polite" aria-label={copy.channel} className="flex flex-col pb-2">
              <AnimatePresence initial={false}>{messages}</AnimatePresence>
            </ul>
            <p className="h-5 px-4 text-[11.5px] text-[#b5bac1]" aria-live="polite">
              {typing && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-flex gap-0.5" aria-hidden="true">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="size-1 rounded-full bg-[#b5bac1]"
                        animate={reduced ? undefined : { opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, ease: EASE_IN_OUT, repeat: Infinity, delay: d * 0.15 }}
                      />
                    ))}
                  </span>
                  {copy.typing}
                </span>
              )}
            </p>
          </div>
          <div className="px-3 pb-3 sm:px-4 sm:pb-4">
            {phase === 0 && (
              <div className="mb-1.5 rounded-lg bg-[#2b2d31] px-3 py-2 text-[12px] text-[#b5bac1]">
                <span className="font-semibold text-white">{copy.command}</span> {copy.commandHint}
              </div>
            )}
            <div className="flex items-center gap-2 rounded-lg bg-[#383a40] py-1.5 pl-3 pr-1.5">
              <span className={`min-w-0 flex-1 truncate text-[13.5px] ${phase === 0 ? "text-white" : "text-[#a3a6ae]"}`}>
                {phase === 0 ? copy.command : copy.placeholder}
              </span>
              {phase === 0 ? (
                <button
                  type="button"
                  onClick={run}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md bg-accent-strong px-3 text-[12.5px] font-medium text-white transition-[filter] duration-200 ease-in-out hover:brightness-110"
                >
                  <SendHorizontal className="size-3.5" aria-hidden="true" />
                  {copy.send}
                </button>
              ) : (
                <button
                  type="button"
                  ref={phase >= 4 ? action : undefined}
                  onClick={reset}
                  className="h-8 rounded-md px-3 text-[12.5px] text-[#dbdee1] transition-colors duration-200 ease-in-out hover:bg-white/[0.06]"
                >
                  {ui.replay}
                </button>
              )}
            </div>
          </div>

          <AnimatePresence>
            {sheet && product && (
              <motion.div
                className="absolute inset-0 z-20 grid place-items-center bg-black/60 p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.25, ease: EASE_IN_OUT }}
              >
                <motion.div
                  role="dialog"
                  aria-modal="false"
                  aria-label={copy.sheetTitle}
                  initial={reduced ? false : { y: 16, scale: 0.97 }}
                  animate={{ y: 0, scale: 1 }}
                  exit={{ y: 16, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: EASE_IN_OUT }}
                  className="w-full max-w-[300px] rounded-2xl bg-[#f6f7fb] p-4 text-[#1a1b25] shadow-2xl"
                >
                  <p className="text-[12px] font-medium text-[#6b6f80]">{copy.sheetTitle}</p>
                  <p className="mt-1 text-[15px] font-semibold">{product.name}</p>
                  <p className="text-[22px] font-semibold tracking-tight">{product.price}</p>
                  <div role="radiogroup" aria-label={copy.methodLabel} className="mt-3 grid grid-cols-3 gap-1.5">
                    {copy.methods.map((label, i) => {
                      const Icon = METHOD_ICONS[i];
                      return (
                        <button
                          key={label}
                          type="button"
                          role="radio"
                          aria-checked={method === i}
                          onClick={() => setMethod(i)}
                          className={`flex flex-col items-start gap-1 rounded-lg p-2 text-[11.5px] ring-1 transition-colors duration-200 ease-in-out ${
                            method === i ? "bg-white text-[#3d2a8c] ring-[#7c4dff]" : "text-[#4a4d5c] ring-black/10"
                          }`}
                        >
                          <Icon className="size-3.5" aria-hidden="true" />
                          {label}
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    ref={action}
                    onClick={pay}
                    disabled={paying}
                    className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#6a3df0] text-[14px] font-medium text-white transition-[filter] duration-200 ease-in-out hover:brightness-110"
                  >
                    {paying && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
                    {paying ? copy.paying : fill(copy.sheetPay, { price: product.price })}
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="hidden flex-col gap-4 bg-[#2b2d31] p-3 lg:flex">
          {granted && (
            <div>
              <p className="px-1 text-[11px] font-semibold uppercase tracking-wide text-[#949ba4]">{product.role} 1</p>
              <motion.p
                layoutId={reduced ? undefined : "member-you"}
                className="mt-1 flex items-center gap-2 rounded px-1 py-1 text-[13.5px] font-medium"
                style={{ color: roleColor }}
              >
                <span className="size-7 rounded-full" style={{ background: "hsl(268 45% 45%)" }} aria-hidden="true" />
                {copy.user}
              </motion.p>
            </div>
          )}
          <div>
            <p className="px-1 text-[11px] font-semibold uppercase tracking-wide text-[#949ba4]">
              {copy.online} {granted ? online.length - 1 : online.length}
            </p>
            <ul className="mt-1 grid gap-0.5">
              {online
                .filter((m) => !(granted && m.you))
                .map((m, i) => (
                  <motion.li
                    key={m.name}
                    layoutId={m.you && !reduced ? "member-you" : undefined}
                    className="flex items-center gap-2 rounded px-1 py-1 text-[13.5px] text-[#949ba4]"
                  >
                    <span className="size-7 rounded-full" style={{ background: `hsl(${268 + i * 60} 45% 45%)` }} aria-hidden="true" />
                    {m.name}
                  </motion.li>
                ))}
              <li className="flex items-center gap-2 rounded px-1 py-1 text-[13.5px] text-[#949ba4]">
                <span className="grid size-7 place-items-center rounded-full bg-accent" aria-hidden="true">
                  <Receipt className="size-3.5 text-white" />
                </span>
                {copy.bot}
                <span className="rounded bg-accent-strong px-1 text-[9.5px] font-semibold leading-4 text-white">{copy.app}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
