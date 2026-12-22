"use client";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BarChart3, ChevronDown, Receipt, UserPlus, Users } from "lucide-react";
import { EASE_IN_OUT } from "@/lib/motion";
import { PlayToggle, SampleBadge, Segmented, rovingKeys, useShowcase } from "@/components/services/showcase/shared";

const TAB_ICONS = [BarChart3, Receipt, Users];
const KINDS = ["order", "webhook", "order", "invite", "order", "refund", "webhook", "plan"];
const REQUESTS = {
  order: ["POST", "/api/orders", "201"],
  webhook: ["POST", "/api/webhooks/deliver", "200"],
  refund: ["POST", "/api/orders/refund", "200"],
  plan: ["PATCH", "/api/subscription", "200"],
  invite: ["POST", "/api/team/invites", "201"],
  role: ["PATCH", "/api/team/members", "200"],
  view: ["GET", "/api/orders", "200"],
};
const TOTALS = [24, 12, 39, 18, 55, 9, 31, 27];
const START_BARS = [3, 5, 4, 7, 6, 8, 5, 9, 7, 10, 8, 6];
const START_ORDERS = [
  { id: 1041, email: "buyer.one@example.com", total: 39, status: "paid" },
  { id: 1040, email: "buyer.two@example.com", total: 12, status: "refunded" },
  { id: 1039, email: "buyer.three@example.com", total: 24, status: "paid" },
  { id: 1038, email: "buyer.four@example.com", total: 55, status: "paid" },
];

const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");

function money(value, currency) {
  return `${currency.prefix}${value}${currency.decimal}00${currency.suffix}`;
}

function Trace({ labels, request, version, reduced }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line bg-black/20 px-4 py-3 sm:px-5">
      <div className="relative flex flex-1 items-center gap-2 font-mono text-[11px] text-muted" aria-hidden="true">
        {labels.map((label, i) => (
          <span key={label} className="flex flex-1 items-center gap-2 last:flex-none">
            <span className="rounded-md bg-white/[0.04] px-2 py-1 ring-1 ring-white/10">{label}</span>
            {i < labels.length - 1 && (
              <span className="relative h-px flex-1 overflow-hidden bg-white/10">
                {!reduced && version > 0 && (
                  <motion.span
                    key={`${version}-${i}`}
                    className="absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(90deg,transparent,#cdb0ff,transparent)]"
                    initial={{ x: "-100%" }}
                    animate={{ x: ["-100%", "200%", "200%", "-100%"] }}
                    transition={{ duration: 1.6, delay: i * 0.25, ease: EASE_IN_OUT, times: [0, 0.4, 0.6, 1] }}
                  />
                )}
              </span>
            )}
          </span>
        ))}
      </div>
      <p className="w-full font-mono text-[11.5px] text-subtle sm:w-auto" aria-live="polite">
        <span className="text-accent-soft">{request[0]}</span> {request[1]}{" "}
        <span className="text-success">{request[2]}</span>
      </p>
    </div>
  );
}

function Overview({ copy, stats, bars, events, reduced }) {
  const max = Math.max(...bars, 10);
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {copy.stats.map((label, i) => (
          <div key={label} className="rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/[0.07] sm:p-4">
            <p className="truncate text-[11px] text-subtle sm:text-[12px]">{label}</p>
            <motion.p
              key={stats[i]}
              initial={reduced ? false : { opacity: 0.4, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE_IN_OUT }}
              className="mt-1 font-mono text-[20px] font-medium tabular-nums sm:text-[24px]"
            >
              {stats[i]}
            </motion.p>
          </div>
        ))}
      </div>
      <div className="grid min-h-0 flex-1 gap-3 sm:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/[0.07] sm:p-4">
          <p className="text-[12px] text-subtle">{copy.chart}</p>
          <div className="mt-3 flex h-[64px] items-end gap-1 sm:h-auto sm:min-h-[96px] sm:flex-1" aria-hidden="true">
            {bars.map((value, i) => (
              <span key={i} className="relative h-full flex-1">
                <span
                  className={`absolute inset-0 origin-bottom rounded-t-[3px] transition-transform duration-500 ease-in-out ${
                    i === bars.length - 1 ? "bg-accent" : "bg-accent/35"
                  }`}
                  style={{ transform: `scaleY(${value / max})` }}
                />
              </span>
            ))}
          </div>
        </div>
        <div className="flex min-h-0 flex-col overflow-hidden rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/[0.07] sm:p-4">
          <p className="text-[12px] text-subtle">{copy.feed}</p>
          <ul className="mt-2 flex flex-col gap-1.5 [&>li:nth-child(n+4)]:hidden sm:[&>li:nth-child(n+4)]:flex">
            <AnimatePresence initial={false}>
              {events.slice(0, 4).map((event) => (
                <motion.li
                  key={event.key}
                  layout={reduced ? false : "position"}
                  initial={reduced ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE_IN_OUT }}
                  className="flex items-center gap-2 truncate text-[12.5px] text-muted"
                >
                  <span className={`size-1.5 shrink-0 rounded-full ${event.kind === "refund" ? "bg-warning" : "bg-success"}`} />
                  <span className="truncate">{event.text}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Orders({ copy, orders, filter, setFilter, reduced }) {
  const visible = orders.filter((o) => filter === "all" || o.status === filter).slice(0, 5);
  const filters = ["all", "paid", "refunded"].map((id, i) => ({ id, label: copy.filters[i] }));
  return (
    <div className="flex h-full flex-col">
      <Segmented options={filters} value={filter} onChange={setFilter} label={copy.filtersLabel} size="sm" />
      <div className="mt-3 grid grid-cols-[0.7fr_1.6fr_1fr_0.8fr] gap-2 border-b border-line pb-2 text-[11px] uppercase tracking-[0.08em] text-subtle">
        {copy.columns.map((c, i) => (
          <span key={c} className={i === 1 ? "hidden sm:block" : i === 3 ? "text-right" : ""}>
            {c}
          </span>
        ))}
      </div>
      <ul className="flex flex-col">
        <AnimatePresence initial={false}>
          {visible.map((order) => (
            <motion.li
              key={order.id}
              layout={reduced ? false : "position"}
              initial={reduced ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: EASE_IN_OUT }}
              className="grid grid-cols-[0.7fr_1.6fr_1fr_0.8fr] items-center gap-2 border-b border-line py-2.5 text-[13px]"
            >
              <span className="font-mono text-fg">#{order.id}</span>
              <span className="hidden truncate text-muted sm:block">{order.email}</span>
              <span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11.5px] ring-1 ${
                    order.status === "paid" ? "bg-success/10 text-success ring-success/30" : "bg-warning/10 text-warning ring-warning/30"
                  }`}
                >
                  {copy.status[order.status]}
                </span>
              </span>
              <span className="text-right font-mono tabular-nums text-muted">{money(order.total, copy.currency)}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

function Team({ copy, members, onInvite, onRole, reduced }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[12px] text-subtle">{copy.teamTitle}</p>
        <button
          type="button"
          onClick={onInvite}
          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-accent-strong px-3 text-[12.5px] font-medium text-white transition-[filter] duration-200 ease-in-out hover:brightness-110"
        >
          <UserPlus className="size-3.5" aria-hidden="true" />
          {copy.invite}
        </button>
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        <AnimatePresence initial={false}>
          {members.slice(-4).map((member) => (
            <motion.li
              key={member.email}
              layout={reduced ? false : "position"}
              initial={reduced ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: EASE_IN_OUT }}
              className="flex items-center gap-3 rounded-xl bg-white/[0.03] px-3 py-2.5 ring-1 ring-white/[0.07]"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent/15 font-mono text-[12px] text-accent-soft">
                {member.email[0].toUpperCase()}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] text-fg">{member.email}</span>
                {member.pending && <span className="text-[11.5px] text-warning">{copy.pending}</span>}
              </span>
              {member.role === 0 ? (
                <span className="text-[12px] text-subtle">{copy.roles[0]}</span>
              ) : (
                <button
                  type="button"
                  onClick={() => onRole(member.email)}
                  aria-label={`${copy.changeRole}: ${member.email}, ${copy.roles[member.role]}`}
                  className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[12px] text-muted ring-1 ring-white/10 transition-colors duration-200 ease-in-out hover:text-fg"
                >
                  {copy.roles[member.role]}
                  <ChevronDown className="size-3" aria-hidden="true" />
                </button>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

export default function WebAppShowcase({ copy, ui }) {
  const uid = useId();
  const { ref, inView, reduced } = useShowcase(0.3);
  const [tab, setTab] = useState(0);
  const [playing, setPlaying] = useState(null);
  const [tick, setTick] = useState(0);
  const [stats, setStats] = useState([12, 3, 48]);
  const [bars, setBars] = useState(START_BARS);
  const [orders, setOrders] = useState(START_ORDERS);
  const [filter, setFilter] = useState("all");
  const [members, setMembers] = useState(copy.members);
  const [events, setEvents] = useState(() =>
    [
      { kind: "order", text: fill(copy.events.order, { id: "#1041" }) },
      { kind: "webhook", text: copy.events.webhook },
      { kind: "refund", text: fill(copy.events.refund, { id: "#1040" }) },
      { kind: "order", text: fill(copy.events.order, { id: "#1039" }) },
    ].map((e, i) => ({ ...e, key: `s${i}` })),
  );
  const [trace, setTrace] = useState({ request: REQUESTS.view, version: 0 });
  const nextId = useRef(1042);
  const wanted = playing ?? !reduced;
  const running = wanted && inView;

  const send = (kind) => setTrace((t) => ({ request: REQUESTS[kind], version: t.version + 1 }));
  const log = (kind, text) => setEvents((list) => [{ kind, text, key: `e${Date.now()}${kind}` }, ...list].slice(0, 6));

  useEffect(() => {
    if (!running) return undefined;
    const id = setTimeout(() => {
      const kind = KINDS[tick % KINDS.length];
      if (kind === "order") {
        const order = { id: nextId.current++, email: `buyer.${tick + 5}@example.com`, total: TOTALS[tick % TOTALS.length], status: "paid" };
        setOrders((list) => [order, ...list].slice(0, 8));
        setStats((s) => [s[0] + 1, s[1], s[2]]);
        setBars((b) => {
          const next = [...b];
          next[next.length - 1] += 1;
          return tick % 6 === 4 ? [...next.slice(1), 1] : next;
        });
        log(kind, fill(copy.events.order, { id: `#${order.id}` }));
      } else if (kind === "webhook") {
        setStats((s) => [s[0], s[1], s[2] + 1]);
        log(kind, copy.events.webhook);
      } else if (kind === "refund") {
        const target = orders.find((o) => o.status === "paid");
        if (target) {
          setOrders((list) => list.map((o) => (o.id === target.id ? { ...o, status: "refunded" } : o)));
          log(kind, fill(copy.events.refund, { id: `#${target.id}` }));
        }
      } else if (kind === "plan") {
        setStats((s) => [s[0], s[1] + 1, s[2]]);
        log(kind, copy.events.plan);
      } else {
        log("invite", fill(copy.events.invite, { email: `team.${tick}@example.com` }));
      }
      send(kind === "invite" ? "invite" : kind);
      setTick((t) => t + 1);
    }, 2600);
    return () => clearTimeout(id);
  }, [running, tick, copy, orders]);

  const invite = () => {
    const email = `new.member.${members.length}@example.com`;
    setMembers((list) => [...list, { email, role: 2, pending: true }]);
    log("invite", fill(copy.events.invite, { email }));
    send("invite");
  };

  const cycleRole = (email) => {
    setMembers((list) => list.map((m) => (m.email === email ? { ...m, role: m.role === 1 ? 2 : 1 } : m)));
    send("role");
  };

  const select = (i) => {
    setTab(i);
    if (i === 1) send("view");
  };

  const panels = [
    <Overview key="o" copy={copy} stats={stats} bars={bars} events={events} reduced={reduced} />,
    <Orders key="r" copy={copy} orders={orders} filter={filter} setFilter={setFilter} reduced={reduced} />,
    <Team key="t" copy={copy} members={members} onInvite={invite} onRole={cycleRole} reduced={reduced} />,
  ];

  return (
    <div ref={ref} className="panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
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

      <div className="grid sm:grid-cols-[170px_minmax(0,1fr)]">
        <div
          role="tablist"
          aria-label={copy.tabsLabel}
          className="flex gap-1 border-b border-line p-2 sm:flex-col sm:border-b-0 sm:border-r sm:p-3"
        >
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
        <div className="relative h-[330px] p-3 sm:h-[340px] sm:p-5">
          {panels.map((panel, i) => (
            <div
              key={i}
              id={`${uid}-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`${uid}-tab-${i}`}
              hidden={i !== tab}
              className="h-full"
            >
              {panel}
            </div>
          ))}
        </div>
      </div>

      <Trace labels={copy.trace} request={trace.request} version={trace.version} reduced={reduced} />
    </div>
  );
}
