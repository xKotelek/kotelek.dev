"use client";
import { Fragment, useEffect, useId, useRef, useState } from "react";
import { motion } from "motion/react";
import { Bot, Check, Hash, Lock, SendHorizontal, ShieldCheck, Ticket } from "lucide-react";
import { EASE_IN_OUT } from "@/lib/motion";
import { SampleBadge, rovingKeys, useShowcase } from "@/components/services/showcase/shared";
import "@/components/services/showcase/showcase.css";

const ROLE_HUES = [42, 280, 190];
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");

function Avatar({ who }) {
  if (who === "bot") {
    return (
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-white">
        <Bot className="size-4" />
      </span>
    );
  }
  const hue = who === "mod" ? 150 : who === "other" ? 10 : 268;
  return (
    <span
      aria-hidden="true"
      className="grid size-9 shrink-0 place-items-center rounded-full text-[13px] font-semibold uppercase text-white"
      style={{ background: `hsl(${hue} 45% 45%)` }}
    />
  );
}

function Message({ who, name, nameColor, app, children, reduced }) {
  return (
    <motion.li
      initial={{ opacity: 0, transform: reduced ? "translateY(0px)" : "translateY(10px)" }}
      animate={{ opacity: 1, transform: reduced ? "translateY(0px)" : "translateY(0px)" }}
      transition={{ duration: 0.28, ease: EASE_IN_OUT }}
      className="flex gap-3 px-3 py-1.5 sm:px-4"
    >
      <Avatar who={who} />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-[13.5px] font-medium text-white" style={nameColor ? { color: nameColor } : undefined}>
          {name}
          {app && <span className="rounded bg-accent-strong px-1 text-[9.5px] font-semibold leading-4 text-white">{app}</span>}
        </p>
        <div className="mt-0.5 text-[13.5px] leading-relaxed text-[#dbdee1]">{children}</div>
      </div>
    </motion.li>
  );
}

function DiscordButton({ children, onClick, disabled, tone = "grey", pressed, buttonRef }) {
  const tones = {
    grey: "bg-[#4e5058] text-white hover:bg-[#6d6f78]",
    green: "bg-[#248046] text-white hover:bg-[#1a6334]",
    red: "bg-[#da373c] text-white hover:bg-[#a12828]",
  };
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={pressed}
      className={`inline-flex h-8 items-center gap-1.5 rounded px-3 text-[12.5px] font-medium transition-colors duration-200 ease-in-out disabled:opacity-50 ${tones[tone]}`}
    >
      {children}
    </button>
  );
}

function Embed({ title, children, color = "#a46bff" }) {
  return (
    <div className="mt-1 max-w-[440px] rounded-lg border-l-[3px] bg-[#2b2d31] p-3" style={{ borderColor: color }}>
      <p className="font-semibold text-white">{title}</p>
      <div className="mt-1 text-[12.5px] text-[#b5bac1]">{children}</div>
    </div>
  );
}

function scriptFor(scene) {
  if (scene === "tickets") {
    return [
      { who: "bot", key: "t0" },
      { who: "you", key: "t1", delay: 250 },
      { who: "bot", key: "t2", delay: 900 },
      { who: "mod", key: "t3", delay: 1400, gate: true },
      { who: "bot", key: "t4", delay: 800 },
    ];
  }
  if (scene === "moderation") {
    return [
      { who: "bot", key: "m0" },
      { who: "other", key: "m1", delay: 250 },
      { who: "removed", key: "m2", delay: 900 },
      { who: "bot", key: "m3", delay: 700 },
    ];
  }
  if (scene === "reminders") {
    return [
      { who: "bot", key: "r0" },
      { who: "you", key: "r1", delay: 250 },
      { who: "bot", key: "r2", delay: 900 },
      { who: "divider", key: "r3", delay: 900 },
      { who: "bot", key: "r4", delay: 700 },
    ];
  }
  return [{ who: "bot", key: "o0" }];
}

export default function DiscordShowcase({ copy, ui }) {
  const uid = useId();
  const { ref, reduced } = useShowcase(0.3);
  const [scene, setScene] = useState(copy.scenes[0].id);
  const [shown, setShown] = useState(1);
  const [typing, setTyping] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [roles, setRoles] = useState([]);
  const [reply, setReply] = useState(null);
  const timers = useRef([]);
  const action = useRef(null);
  const user = useRef(false);

  const script = scriptFor(scene);
  const sceneCopy = copy.scenes.find((s) => s.id === scene);
  const started = shown > 1;
  const finished = shown >= script.length && !typing;

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    if (user.current && !typing) action.current?.focus({ preventScroll: true });
  }, [shown, typing, scene]);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const play = (from) => {
    clear();
    let t = 0;
    for (let i = from; i < script.length; i += 1) {
      const entry = script[i];
      const delay = reduced ? 0 : entry.delay ?? 700;
      if (entry.who === "bot" || entry.who === "mod") {
        timers.current.push(setTimeout(() => setTyping(true), t + Math.min(150, delay)));
      }
      t += delay;
      const count = i + 1;
      timers.current.push(
        setTimeout(() => {
          setTyping(false);
          setShown(count);
          if (entry.gate) setWaiting(true);
        }, t),
      );
      if (entry.gate) break;
    }
  };

  const start = () => {
    user.current = true;
    setWaiting(false);
    play(1);
  };

  const proceed = () => {
    user.current = true;
    setWaiting(false);
    play(shown);
  };

  const switchScene = (id) => {
    clear();
    user.current = true;
    setScene(id);
    setShown(1);
    setTyping(false);
    setWaiting(false);
    setReply(null);
  };

  const toggleRole = (i) => {
    user.current = true;
    const has = roles.includes(i);
    setRoles((list) => (has ? list.filter((r) => r !== i) : [...list, i]));
    setReply({ key: Date.now(), text: fill(has ? copy.rolesScene.removed : copy.rolesScene.added, { role: copy.rolesScene.options[i] }) });
  };

  const reset = () => switchScene(scene);

  const topRole = roles.length ? roles[roles.length - 1] : null;
  const roleColor = topRole === null ? undefined : `hsl(${ROLE_HUES[topRole]} 80% 70%)`;
  const t = copy.ticketsScene;
  const m = copy.moderationScene;
  const r = copy.remindersScene;
  const o = copy.rolesScene;

  const render = (entry) => {
    const key = entry.key;
    if (key === "o0") {
      return (
        <Message key={key} who="bot" name={copy.bot} app={copy.app} reduced={reduced}>
          <Embed title={o.title}>{o.text}</Embed>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {o.options.map((label, j) => (
              <DiscordButton
                key={label}
                tone={roles.includes(j) ? "green" : "grey"}
                pressed={roles.includes(j)}
                onClick={() => toggleRole(j)}
              >
                {roles.includes(j) && <Check className="size-3.5" aria-hidden="true" />}
                {label}
              </DiscordButton>
            ))}
          </div>
        </Message>
      );
    }
    if (key === "t0" || key === "m0" || key === "r0") {
      const text = key === "t0" ? t.intro : key === "m0" ? m.intro : r.intro;
      return (
        <Message key={key} who="bot" name={copy.bot} app={copy.app} reduced={reduced}>
          {text}
        </Message>
      );
    }
    if (key === "t1" || key === "r1") {
      const c = key === "t1" ? t : r;
      return (
        <Message key={key} who="you" name={copy.user} nameColor={roleColor} reduced={reduced}>
          <span className="text-[#949ba4]">{copy.used} </span>
          <span className="rounded bg-accent/20 px-1 font-medium text-accent-soft">{c.command}</span>
          <span className="ml-1 text-[#b5bac1]">{c.args}</span>
        </Message>
      );
    }
    if (key === "t2") {
      const closed = shown >= 5;
      return (
        <Message key={key} who="bot" name={copy.bot} app={copy.app} reduced={reduced}>
          <Embed title={t.openedTitle} color={closed ? "#4e5058" : "#a46bff"}>
            {t.openedText}
          </Embed>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <DiscordButton disabled>
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              {t.claim}
            </DiscordButton>
            <DiscordButton tone="red" disabled={!waiting} onClick={proceed} buttonRef={waiting ? action : undefined}>
              <Lock className="size-3.5" aria-hidden="true" />
              {t.close}
            </DiscordButton>
          </div>
        </Message>
      );
    }
    if (key === "t3") {
      return (
        <Message key={key} who="mod" name={copy.mod} nameColor="hsl(150 70% 65%)" reduced={reduced}>
          <p className="text-[12px] text-[#949ba4]">{t.claimedNote}</p>
          {t.claimed}
        </Message>
      );
    }
    if (key === "t4") {
      return (
        <Message key={key} who="bot" name={copy.bot} app={copy.app} reduced={reduced}>
          <p className="flex items-start gap-1.5">
            <Check className="mt-1 size-3.5 shrink-0 text-success" aria-hidden="true" />
            {t.closed}
          </p>
        </Message>
      );
    }
    if (key === "m1") {
      const removed = shown >= 3;
      return (
        <Message key={key} who="other" name={m.spammer} reduced={reduced}>
          <span className={`transition-opacity duration-300 ease-in-out ${removed ? "text-[#949ba4] line-through opacity-60" : ""}`}>
            {m.spam}
          </span>
          {removed && <span className="mt-0.5 block text-[11.5px] italic text-[#949ba4]">{m.removed}</span>}
        </Message>
      );
    }
    if (key === "m3") {
      return (
        <Message key={key} who="bot" name={copy.bot} app={copy.app} reduced={reduced}>
          <Embed title={m.logTitle} color="#da373c">
            {fill(m.log, { name: m.spammer })}
          </Embed>
        </Message>
      );
    }
    if (key === "r2") {
      return (
        <Message key={key} who="bot" name={copy.bot} app={copy.app} reduced={reduced}>
          {r.set}
        </Message>
      );
    }
    if (key === "r3") {
      return (
        <motion.li
          key={key}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: EASE_IN_OUT }}
          className="flex items-center gap-2 px-4 py-1.5 text-[11px] font-semibold text-[#949ba4]"
        >
          <span className="h-px flex-1 bg-white/10" />
          {r.time}
          <span className="h-px flex-1 bg-white/10" />
        </motion.li>
      );
    }
    if (key === "r4") {
      return (
        <Message key={key} who="bot" name={copy.bot} app={copy.app} reduced={reduced}>
          <span className="-mx-1 block rounded border-l-2 border-[#f0b232] bg-[#f0b232]/10 px-1">
            <span className="rounded bg-accent/25 px-1 font-medium text-accent-soft">{r.mention}</span> {r.ping}
          </span>
        </Message>
      );
    }
    return null;
  };

  const visible = script.slice(0, shown).filter((entry) => entry.who !== "removed");
  const messages = visible.map(render);
  if (scene === "roles" && reply) {
    messages.push(
      <Message key={reply.key} who="bot" name={copy.bot} app={copy.app} reduced={reduced}>
        <p className="text-[11.5px] text-[#949ba4]">{o.only}</p>
        <p className="flex items-start gap-1.5">
          <Check className="mt-1 size-3.5 shrink-0 text-success" aria-hidden="true" />
          {reply.text}
        </p>
      </Message>,
    );
  }

  const composer = sceneCopy.trigger;
  const channels = shown >= 3 && scene === "tickets" ? [...copy.channels, t.channel] : copy.channels;

  return (
    <div ref={ref} className="panel overflow-hidden">
      <div className="border-b border-line px-3 py-3 sm:px-5">
        <div
          role="tablist"
          aria-label={copy.scenesLabel}
          className="-mx-1 flex gap-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {copy.scenes.map((item, i) => {
            const on = item.id === scene;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`${uid}-tab-${item.id}`}
                aria-selected={on}
                aria-controls={`${uid}-chat`}
                tabIndex={on ? 0 : -1}
                onClick={() => switchScene(item.id)}
                onKeyDown={(event) => rovingKeys(event, i, copy.scenes.length, (n) => switchScene(copy.scenes[n].id))}
                className={`h-8 shrink-0 rounded-full px-3 text-[12.5px] transition-colors duration-200 ease-in-out ${
                  on ? "bg-white/[0.09] text-fg ring-1 ring-white/15" : "text-muted hover:text-fg"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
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
            {channels.map((name) => (
              <span
                key={name}
                className={`flex items-center gap-1.5 rounded px-2 py-1.5 ${name === sceneCopy.channel ? "bg-white/[0.07] text-white" : "text-[#949ba4]"}`}
              >
                {name === t.channel ? <Ticket className="size-4 opacity-70" /> : <Hash className="size-4 opacity-70" />}
                {name}
              </span>
            ))}
          </div>
        </div>

        <div id={`${uid}-chat`} role="tabpanel" aria-labelledby={`${uid}-tab-${scene}`} className="relative flex min-h-0 flex-col">
          <div className="flex items-center justify-between gap-2 border-b border-black/30 py-2.5 pl-4 pr-2.5">
            <p className="flex min-w-0 items-center gap-1.5 text-[14px] font-semibold text-white">
              <Hash className="size-4 shrink-0 text-[#949ba4]" aria-hidden="true" />
              <span className="truncate">{sceneCopy.channel}</span>
            </p>
            <SampleBadge>{ui.sample}</SampleBadge>
          </div>
          <div className="relative flex min-h-0 flex-1 flex-col justify-end overflow-hidden">
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-gradient-to-b from-[#313338] to-transparent" />
            <ul role="log" aria-live="polite" aria-label={sceneCopy.channel} className="flex flex-col pb-2">
              <Fragment key={scene}>{messages}</Fragment>
            </ul>
            <p className="h-5 px-4 text-[11.5px] text-[#b5bac1]" aria-live="polite">
              {typing && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-flex gap-0.5" aria-hidden="true">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="sc-typing-dot size-1 rounded-full bg-[#b5bac1]" style={{ animationDelay: `${d * 150}ms` }} />
                    ))}
                  </span>
                  {fill(copy.typing, { name: copy.bot })}
                </span>
              )}
            </p>
          </div>
          <div className="px-3 pb-3 sm:px-4 sm:pb-4">
            {composer && !started && (
              <div className="mb-1.5 rounded-lg bg-[#2b2d31] px-3 py-2 text-[12px] text-[#b5bac1]">
                <span className="font-semibold text-white">{composer.command ?? composer.label}</span> {composer.hint}
              </div>
            )}
            <div className="flex items-center gap-2 rounded-lg bg-[#383a40] py-1.5 pl-3 pr-1.5">
              <span className={`min-w-0 flex-1 truncate text-[13.5px] ${composer && !started ? "text-white" : "text-[#a3a6ae]"}`}>
                {composer && !started ? composer.text : fill(copy.placeholder, { channel: sceneCopy.channel })}
              </span>
              {composer && !started ? (
                <button
                  type="button"
                  onClick={start}
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md bg-accent-strong px-3 text-[12.5px] font-medium text-white transition-[filter] duration-200 ease-in-out hover:brightness-110"
                >
                  <SendHorizontal className="size-3.5" aria-hidden="true" />
                  {copy.send}
                </button>
              ) : (
                <button
                  type="button"
                  ref={finished && started ? action : undefined}
                  onClick={reset}
                  disabled={scene === "roles" ? roles.length === 0 && !reply : !finished}
                  className="h-8 shrink-0 rounded-md px-3 text-[12.5px] text-[#dbdee1] transition-colors duration-200 ease-in-out hover:bg-white/[0.06] disabled:opacity-40"
                >
                  {ui.replay}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="hidden flex-col gap-4 bg-[#2b2d31] p-3 lg:flex">
          <div>
            <p className="px-1 text-[11px] font-semibold uppercase tracking-wide text-[#949ba4]">{copy.moderators} 1</p>
            <p className="mt-1 flex items-center gap-2 rounded px-1 py-1 text-[13.5px] font-medium" style={{ color: "hsl(150 70% 65%)" }}>
              <span className="size-7 rounded-full" style={{ background: "hsl(150 45% 45%)" }} aria-hidden="true" />
              {copy.mod}
            </p>
          </div>
          {topRole !== null && (
            <div>
              <p className="px-1 text-[11px] font-semibold uppercase tracking-wide text-[#949ba4]">{o.options[topRole]} 1</p>
              <p className="mt-1 flex items-center gap-2 rounded px-1 py-1 text-[13.5px] font-medium" style={{ color: roleColor }}>
                <span className="size-7 rounded-full" style={{ background: "hsl(268 45% 45%)" }} aria-hidden="true" />
                {copy.user}
              </p>
            </div>
          )}
          <div>
            <p className="px-1 text-[11px] font-semibold uppercase tracking-wide text-[#949ba4]">{copy.online}</p>
            <ul className="mt-1 grid gap-0.5">
              {(topRole === null ? [copy.user, ...copy.members] : copy.members).map((name, i) => (
                <li key={name} className="flex items-center gap-2 rounded px-1 py-1 text-[13.5px] text-[#949ba4]">
                  <span className="size-7 rounded-full" style={{ background: `hsl(${268 + i * 60} 45% 45%)` }} aria-hidden="true" />
                  {name}
                </li>
              ))}
              <li className="flex items-center gap-2 rounded px-1 py-1 text-[13.5px] text-[#949ba4]">
                <span className="grid size-7 place-items-center rounded-full bg-accent" aria-hidden="true">
                  <Bot className="size-3.5 text-white" />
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
