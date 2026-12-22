"use client";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BellRing, CalendarCheck, CalendarDays, Check, FileDown, Receipt, Users } from "lucide-react";
import { EASE_IN_OUT } from "@/lib/motion";
import { PlayToggle, SampleBadge, Segmented, rovingKeys, runHops, useShowcase } from "@/components/services/showcase/shared";

const TAB_ICONS = [CalendarDays, Users, Receipt];
const EVENTS = ["booking", "sync", "reminder", "invoice", "paid", "cancel"];
const ROUNDS = 3;
const GAP = 2800;
const HOURS = [9, 10, 11, 12, 13, 14];
const REMIND_TARGETS = [5, 3, 4];
const DONE_TARGETS = [0, 1, 2];
const TRACE_POSITIONS = [
  [16.6, 50],
  [50, 50],
  [83.4, 50],
];
const TRACE_TIMING = { hop: 380, hold: 90, tail: 260 };
const REQUESTS = {
  booking: ["POST", "/api/appointments", "201"],
  sync: ["POST", "/api/calendar/sync", "200"],
  reminder: ["POST", "/api/reminders", "202"],
  invoice: ["POST", "/api/invoices", "201"],
  paid: ["POST", "/api/webhooks/stripe", "200"],
  cancel: ["DELETE", "/api/appointments/a7", "200"],
  remind: ["POST", "/api/reminders", "202"],
  export: ["GET", "/api/invoices/export", "200"],
  mark: ["PATCH", "/api/invoices", "200"],
  view: ["GET", "/api/appointments?day=today", "200"],
};

const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
const invoiceId = (n) => `INV-${String(n).padStart(4, "0")}`;

function derive(copy, tick) {
  const appointments = copy.appointments.map((a) => ({ ...a, done: false, reminded: false, synced: true }));
  const invoices = copy.invoices.map((inv) => ({ ...inv }));
  const feed = [];
  let online = null;
  for (let k = 1; k <= tick; k += 1) {
    const round = Math.floor((k - 1) / EVENTS.length);
    const kind = EVENTS[(k - 1) % EVENTS.length];
    const remind = appointments[REMIND_TARGETS[round]];
    const done = appointments[DONE_TARGETS[round]];
    const id = invoiceId(142 + round);
    let text = "";
    if (kind === "booking") {
      online = { ...copy.online, synced: false, fresh: true };
      text = fill(copy.events.booking, { name: online.name, time: `${online.hour}:00` });
    } else if (kind === "sync") {
      online = { ...online, synced: true, fresh: false };
      text = fill(copy.events.sync, { name: online.name });
    } else if (kind === "reminder") {
      remind.reminded = true;
      text = fill(copy.events.reminder, { name: remind.name });
    } else if (kind === "invoice") {
      done.done = true;
      invoices.unshift({ id, name: done.name, amount: done.amount, paid: false });
      text = fill(copy.events.invoice, { id, name: done.name });
    } else if (kind === "paid") {
      invoices[0] = { ...invoices[0], paid: true };
      text = fill(copy.events.paid, { id });
    } else {
      text = fill(copy.events.cancel, { name: online.name });
      online = null;
    }
    feed.unshift({ key: `k${k}`, kind, text });
  }
  copy.history.forEach((text, i) => feed.push({ key: `h${i}`, kind: "history", text }));
  return { appointments: online ? [...appointments, online] : appointments, invoices, feed: feed.slice(0, 4) };
}

function money(value, currency) {
  return `${currency.prefix}${value}${currency.suffix}`;
}

function Trace({ labels, request, extra, version, active, reduced }) {
  const packet = useRef(null);
  const glows = useRef([]);

  useEffect(() => {
    if (!active || reduced || version === 0) return undefined;
    return runHops({
      packet: packet.current,
      glows: glows.current,
      positions: TRACE_POSITIONS,
      path: [0, 1, 2, 1, 0],
      keep: false,
      ...TRACE_TIMING,
    });
  }, [version, active, reduced]);

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line bg-black/20 px-4 py-3 sm:px-5">
      <div className="relative grid min-w-[220px] flex-1 grid-cols-3 font-mono text-[11px] text-muted" aria-hidden="true">
        <span className="absolute inset-x-[16.6%] top-1/2 h-px bg-white/10" />
        {!reduced && (
          <div ref={packet} className="pointer-events-none absolute inset-0 opacity-0 will-change-transform">
            <span className="absolute left-0 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#efe4ff] shadow-[0_0_10px_2px_rgb(164_107_255/0.7)]" />
          </div>
        )}
        {labels.map((label, i) => (
          <span key={label} className="relative z-10 flex justify-center">
            <span className="relative rounded-md bg-surface-2 px-2 py-1 ring-1 ring-white/10">
              <span
                ref={(el) => {
                  glows.current[i] = el;
                }}
                className="absolute inset-0 rounded-md bg-accent/15 opacity-0 ring-1 ring-accent/50"
              />
              <span className="relative">{label}</span>
            </span>
          </span>
        ))}
      </div>
      <p className="w-full truncate font-mono text-[11.5px] text-subtle sm:w-auto" aria-live="polite">
        <span className="text-accent-soft">{request[0]}</span> {request[1]} <span className="text-success">{request[2]}</span>
        {extra ? <span className="text-muted"> · {extra}</span> : null}
      </p>
    </div>
  );
}

function Calendar({ copy, appointments, stats, feed, reduced }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-muted">
        <span className="font-medium text-fg">{copy.today}</span>
        {copy.stats.map((label, i) => (
          <span key={label} className="rounded-full bg-white/[0.04] px-2 py-0.5 ring-1 ring-white/[0.08]">
            <span className="font-mono tabular-nums text-fg">{stats[i]}</span> {label}
          </span>
        ))}
      </div>
      <div className="grid min-h-0 flex-1 gap-3 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="grid grid-cols-[34px_1fr_1fr] grid-rows-[20px_repeat(6,minmax(0,1fr))] gap-x-1.5 gap-y-1 text-[11px]">
          <span />
          {copy.rooms.map((room) => (
            <span key={room} className="truncate text-subtle">
              {room}
            </span>
          ))}
          {HOURS.map((hour, row) => (
            <span key={hour} className="font-mono text-subtle" style={{ gridColumn: 1, gridRow: row + 2 }}>
              {hour}:00
            </span>
          ))}
          {HOURS.flatMap((hour, row) =>
            [0, 1].map((room) => (
              <span
                key={`${hour}-${room}`}
                aria-hidden="true"
                className="rounded-md border border-dashed border-white/[0.06]"
                style={{ gridColumn: room + 2, gridRow: row + 2 }}
              />
            )),
          )}
          <AnimatePresence initial={false}>
            {appointments.map((a) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, transform: reduced ? "scale(1)" : "scale(0.94)" }}
                animate={{ opacity: 1, transform: reduced ? "scale(1)" : "scale(1)" }}
                exit={{ opacity: 0, transition: { duration: 0.2, ease: EASE_IN_OUT } }}
                transition={{ duration: 0.3, ease: EASE_IN_OUT }}
                className={`relative flex min-w-0 flex-col justify-center rounded-md px-1.5 leading-tight ring-1 ${
                  a.done
                    ? "bg-white/[0.03] text-subtle ring-white/10"
                    : a.fresh
                      ? "bg-accent/20 text-fg ring-accent/60"
                      : "bg-accent/10 text-fg ring-accent/25"
                }`}
                style={{ gridColumn: a.room + 2, gridRow: HOURS.indexOf(a.hour) + 2 }}
              >
                <span className="flex items-center gap-1 truncate font-medium">
                  <span className="truncate">{a.name}</span>
                  {a.done && <Check className="size-3 shrink-0 text-success" aria-label={copy.doneLabel} />}
                  {a.reminded && !a.done && <BellRing className="size-3 shrink-0 text-warning" aria-label={copy.remindedLabel} />}
                  {a.synced && a.id === copy.online.id && (
                    <CalendarCheck className="size-3 shrink-0 text-success" aria-label={copy.syncedLabel} />
                  )}
                </span>
                <span className="hidden truncate text-[10px] text-muted min-[380px]:block">{a.type}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="hidden min-h-0 flex-col overflow-hidden rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/[0.07] sm:flex">
          <p className="text-[12px] text-subtle">{copy.feed}</p>
          <ul className="mt-2 flex flex-col gap-1.5">
            <AnimatePresence initial={false}>
              {feed.map((event) => (
                <motion.li
                  key={event.key}
                  initial={{ opacity: 0, transform: reduced ? "translateY(0px)" : "translateY(-6px)" }}
                  animate={{ opacity: 1, transform: reduced ? "translateY(0px)" : "translateY(0px)" }}
                  transition={{ duration: 0.28, ease: EASE_IN_OUT }}
                  className="flex items-start gap-2 text-[12px] leading-snug text-muted"
                >
                  <span
                    className={`mt-1.5 size-1.5 shrink-0 rounded-full ${event.kind === "cancel" ? "bg-warning" : "bg-success"}`}
                    aria-hidden="true"
                  />
                  <span>{event.text}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Patients({ copy, filter, setFilter, reminded, onRemind }) {
  const filters = ["all", "due"].map((id, i) => ({ id, label: copy.patientFilters[i] }));
  const list = copy.patients.filter((p) => filter === "all" || p.due);
  return (
    <div className="flex h-full flex-col">
      <Segmented options={filters} value={filter} onChange={setFilter} label={copy.patientFiltersLabel} size="sm" />
      <div className="mt-3 grid grid-cols-[1.2fr_1fr_0.9fr] gap-2 border-b border-line pb-2 text-[11px] uppercase tracking-[0.08em] text-subtle sm:grid-cols-[1.2fr_1fr_0.8fr_0.9fr]">
        {copy.patientColumns.map((c, i) => (
          <span key={c} className={i === 2 ? "hidden sm:block" : i === 3 ? "text-right" : ""}>
            {c}
          </span>
        ))}
      </div>
      <ul className="flex flex-col">
        {list.map((p) => {
          const sent = reminded.includes(p.name);
          return (
            <li
              key={p.name}
              className="grid grid-cols-[1.2fr_1fr_0.9fr] items-center gap-2 border-b border-line py-2 text-[13px] sm:grid-cols-[1.2fr_1fr_0.8fr_0.9fr]"
            >
              <span className="truncate text-fg">{p.name}</span>
              <span className={`truncate text-[12.5px] ${p.due ? "text-warning" : "text-muted"}`}>{p.next}</span>
              <span className="hidden font-mono text-[12px] text-muted sm:block">{p.sessions}</span>
              <span className="text-right">
                {p.due ? (
                  <button
                    type="button"
                    onClick={() => onRemind(p.name)}
                    disabled={sent}
                    className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[12px] text-fg ring-1 ring-white/15 transition-colors duration-200 ease-in-out hover:bg-white/[0.05] disabled:text-success disabled:ring-success/30"
                  >
                    {sent ? <Check className="size-3" aria-hidden="true" /> : <BellRing className="size-3" aria-hidden="true" />}
                    {sent ? copy.remindSent : copy.remind}
                  </button>
                ) : (
                  <span className="text-[12px] text-subtle">{copy.booked}</span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Invoices({ copy, invoices, onExport, exported, onMark }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[12px] text-subtle">{copy.invoicesTitle}</p>
        <div className="flex gap-1.5">
          {copy.formats.map((format) => (
            <button
              key={format}
              type="button"
              onClick={() => onExport(format)}
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white/[0.04] px-3 text-[12.5px] text-fg ring-1 ring-white/12 transition-colors duration-200 ease-in-out hover:bg-white/[0.08]"
            >
              <FileDown className="size-3.5" aria-hidden="true" />
              {format}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-1.5 h-4 text-[11.5px] text-success" aria-live="polite">
        {exported ? fill(copy.exported, { file: exported }) : ""}
      </p>
      <div className="mt-1 grid grid-cols-[1fr_1fr_0.9fr] gap-2 border-b border-line pb-2 text-[11px] uppercase tracking-[0.08em] text-subtle sm:grid-cols-[1fr_1.2fr_0.9fr_0.8fr]">
        {copy.invoiceColumns.map((c, i) => (
          <span key={c} className={i === 1 ? "hidden sm:block" : i === 3 ? "text-right" : ""}>
            {c}
          </span>
        ))}
      </div>
      <ul className="flex flex-col">
        {invoices.slice(0, 4).map((inv) => (
          <li
            key={inv.id}
            className="grid grid-cols-[1fr_1fr_0.9fr] items-center gap-2 border-b border-line py-2 text-[13px] sm:grid-cols-[1fr_1.2fr_0.9fr_0.8fr]"
          >
            <span className="font-mono text-[12.5px] text-fg">{inv.id}</span>
            <span className="hidden truncate text-muted sm:block">{inv.name}</span>
            <span>
              {inv.paid ? (
                <span className="rounded-full bg-success/10 px-2 py-0.5 text-[11.5px] text-success ring-1 ring-success/30">{copy.status.paid}</span>
              ) : (
                <button
                  type="button"
                  onClick={() => onMark(inv.id)}
                  aria-label={`${copy.markPaid}: ${inv.id}`}
                  className="rounded-full bg-warning/10 px-2 py-0.5 text-[11.5px] text-warning ring-1 ring-warning/30 transition-colors duration-200 ease-in-out hover:bg-warning/20"
                >
                  {copy.status.unpaid}
                </button>
              )}
            </span>
            <span className="text-right font-mono tabular-nums text-muted">{money(inv.amount, copy.currency)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function WebAppShowcase({ copy, ui }) {
  const uid = useId();
  const { ref, active, reduced } = useShowcase(0.3);
  const [tab, setTab] = useState(0);
  const [playing, setPlaying] = useState(null);
  const [tick, setTick] = useState(0);
  const [req, setReq] = useState({ kind: "view", v: 0 });
  const [filter, setFilter] = useState("all");
  const [reminded, setReminded] = useState([]);
  const [marked, setMarked] = useState([]);
  const [exported, setExported] = useState(null);
  const was = useRef(false);
  const wanted = playing ?? !reduced;
  const running = wanted && active;

  useEffect(() => {
    if (active && !was.current && wanted) setTick(0);
    was.current = active;
  }, [active, wanted]);

  useEffect(() => {
    if (!running) return undefined;
    const id = setTimeout(
      () => {
        const next = tick >= EVENTS.length * ROUNDS ? 1 : tick + 1;
        setTick(next);
        setReq((r) => ({ kind: EVENTS[(next - 1) % EVENTS.length], v: r.v + 1 }));
      },
      tick === 0 ? 700 : GAP,
    );
    return () => clearTimeout(id);
  }, [running, tick]);

  const state = derive(copy, tick);
  const invoices = state.invoices.map((inv) => (marked.includes(inv.id) ? { ...inv, paid: true } : inv));
  const stats = [state.appointments.length, 5 + state.appointments.filter((a) => a.reminded).length + reminded.length, invoices.filter((i) => !i.paid).length];

  const user = (kind) => {
    setPlaying(false);
    setReq((r) => ({ kind, v: r.v + 1 }));
  };

  const select = (i) => {
    setTab(i);
    if (i === 0) user("view");
  };

  const panels = [
    <Calendar key="c" copy={copy} appointments={state.appointments} stats={stats} feed={state.feed} reduced={reduced} />,
    <Patients
      key="p"
      copy={copy}
      filter={filter}
      setFilter={setFilter}
      reminded={reminded}
      onRemind={(name) => {
        setReminded((list) => [...list, name]);
        user("remind");
      }}
    />,
    <Invoices
      key="i"
      copy={copy}
      invoices={invoices}
      exported={exported}
      onExport={(format) => {
        setExported(`${copy.exportFile}.${format.toLowerCase()}`);
        user("export");
      }}
      onMark={(id) => {
        setMarked((list) => [...list, id]);
        user("mark");
      }}
    />,
  ];

  return (
    <div ref={ref} className="panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="grid size-7 place-items-center rounded-lg bg-accent/15 text-accent-soft ring-1 ring-accent/30" aria-hidden="true">
            <CalendarDays className="size-4" />
          </span>
          <span className="text-[13px] font-medium">{copy.workspace}</span>
        </div>
        <div className="flex items-center gap-2">
          <SampleBadge>{ui.sample}</SampleBadge>
          <span className={`hidden items-center gap-1.5 text-[12px] sm:inline-flex ${running ? "text-success" : "text-subtle"}`}>
            <span className={`size-1.5 rounded-full ${running ? "bg-success" : "bg-subtle"}`} aria-hidden="true" />
            {copy.live}
          </span>
          <PlayToggle playing={wanted} onToggle={() => setPlaying(!wanted)} labels={ui} />
        </div>
      </div>

      <div className="grid sm:grid-cols-[150px_minmax(0,1fr)] lg:grid-cols-[170px_minmax(0,1fr)]">
        <div role="tablist" aria-label={copy.tabsLabel} className="flex gap-1 border-b border-line p-2 sm:flex-col sm:border-b-0 sm:border-r sm:p-3">
          {copy.tabs.map((label, i) => {
            const Icon = TAB_ICONS[i];
            const on = i === tab;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                id={`${uid}-tab-${i}`}
                aria-selected={on}
                aria-controls={`${uid}-panel-${i}`}
                tabIndex={on ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(event) => rovingKeys(event, i, copy.tabs.length, select)}
                className={`flex h-9 flex-1 items-center justify-center gap-2 rounded-lg px-3 text-[13px] transition-colors duration-200 ease-in-out sm:flex-none sm:justify-start ${
                  on ? "bg-white/[0.07] text-fg" : "text-muted hover:bg-white/[0.03] hover:text-fg"
                }`}
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>
        <div className="relative h-[340px] p-3 sm:h-[340px] sm:p-5">
          {panels.map((panel, i) => (
            <div key={i} id={`${uid}-panel-${i}`} role="tabpanel" aria-labelledby={`${uid}-tab-${i}`} hidden={i !== tab} className="h-full">
              {panel}
            </div>
          ))}
        </div>
      </div>

      <Trace
        labels={copy.trace}
        request={REQUESTS[req.kind]}
        extra={copy.external[req.kind]}
        version={req.v}
        active={active}
        reduced={reduced}
      />
    </div>
  );
}
