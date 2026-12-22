"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Bean,
  Check,
  Coffee,
  CreditCard,
  Funnel,
  Landmark,
  LoaderCircle,
  Mailbox,
  Minus,
  Package,
  Plus,
  Scale,
  ShoppingCart,
  Smartphone,
  Truck,
} from "lucide-react";
import { EASE_IN_OUT } from "@/lib/motion";
import { SampleBadge, Segmented, useShowcase } from "@/components/services/showcase/shared";

const ICONS = [Bean, Bean, Coffee, Package, Funnel, Scale];
const HUES = [28, 14, 36, 200, 160, 260];
const METHOD_ICONS = [Smartphone, CreditCard, Landmark];
const DELIVERY_ICONS = [Mailbox, Truck];
const STAGES = ["catalog", "product", "cart", "delivery", "order"];

const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");

function Swatch({ index, className = "" }) {
  const Icon = ICONS[index % ICONS.length];
  return (
    <div
      className={`grid place-items-center ${className}`}
      style={{ background: `radial-gradient(90% 90% at 30% 20%, hsl(${HUES[index]} 60% 52% / 0.4), transparent 70%), #17171c` }}
    >
      <Icon className="size-[38%] max-h-16 max-w-16 text-white/80" strokeWidth={1.4} aria-hidden="true" />
    </div>
  );
}

function Choice({ label, options, value, onChange, extra }) {
  return (
    <>
      <p className="mt-3 text-[12px] text-subtle">{label}</p>
      <div role="group" aria-label={label} className="mt-1.5 flex flex-wrap gap-1.5">
        {options.map((option, i) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === i}
            onClick={() => onChange(i)}
            className={`h-8 rounded-lg px-2.5 text-[12.5px] ring-1 transition-colors duration-200 ease-in-out ${
              value === i ? "bg-white/[0.08] text-fg ring-white/25" : "text-muted ring-white/10 hover:text-fg"
            }`}
          >
            {option}
            {extra?.[i] ? <span className="ml-1 text-[11px] text-subtle">{extra[i]}</span> : null}
          </button>
        ))}
      </div>
    </>
  );
}

export default function StoreShowcase({ copy, ui }) {
  const { ref, reduced } = useShowcase(0.3);
  const [stage, setStage] = useState("catalog");
  const [category, setCategory] = useState(0);
  const [sort, setSort] = useState("featured");
  const [picked, setPicked] = useState(0);
  const [weight, setWeight] = useState(0);
  const [grind, setGrind] = useState(0);
  const [cart, setCart] = useState([]);
  const [code, setCode] = useState(false);
  const [delivery, setDelivery] = useState(0);
  const [method, setMethod] = useState(0);
  const [paying, setPaying] = useState(false);
  const [bump, setBump] = useState(0);
  const heading = useRef(null);
  const moved = useRef(false);
  const payTimer = useRef(null);

  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [stage]);

  useEffect(() => () => clearTimeout(payTimer.current), []);

  const go = (next) => {
    moved.current = true;
    setStage(next);
  };

  const fmt = (value) => {
    const text = value.toFixed(2).replace(".", copy.currency.decimal);
    return `${copy.currency.prefix}${text}${copy.currency.suffix}`;
  };

  const products = copy.products
    .map((p, i) => ({ ...p, index: i }))
    .filter((p) => category === 0 || p.cat === category)
    .sort((a, b) => (sort === "price" ? a.price - b.price : a.index - b.index));

  const product = copy.products[picked];
  const variants = product.cat === 1;
  const unit = product.price + (variants ? copy.weightPrices[weight] : 0);
  const key = variants ? `${picked}-${weight}-${grind}` : `${picked}`;
  const inCart = (k) => cart.find((l) => l.key === k)?.qty ?? 0;
  const stockOf = (index, w) => (copy.products[index].cat === 1 ? copy.products[index].stock[w] : copy.products[index].stock[0]);
  const stock = stockOf(picked, weight) - cart.filter((l) => l.index === picked && (!variants || l.weight === weight)).reduce((s, l) => s + l.qty, 0);
  const subtotal = cart.reduce((sum, line) => sum + line.unit * line.qty, 0);
  const discount = code ? Math.round(subtotal * 10) / 100 : 0;
  const free = subtotal - discount >= copy.freeFrom;
  const shipping = free ? 0 : copy.deliveryPrices[delivery];
  const total = subtotal - discount + shipping;
  const count = cart.reduce((sum, line) => sum + line.qty, 0);
  const lead = cart[0];
  const leadName = lead ? copy.products[lead.index].name : "";
  const leadLeft = lead ? stockOf(lead.index, lead.weight) - cart.filter((l) => l.index === lead.index && l.weight === lead.weight).reduce((s, l) => s + l.qty, 0) : 0;

  const open = (index) => {
    setPicked(index);
    setWeight(0);
    setGrind(0);
    go("product");
  };

  const add = () => {
    if (stock <= 0) return;
    setCart((lines) => {
      if (lines.find((l) => l.key === key)) return lines.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      return [...lines, { key, index: picked, weight: variants ? weight : 0, grind: variants ? grind : -1, variants, unit, qty: 1 }];
    });
    setBump((b) => b + 1);
    go("cart");
  };

  const qty = (line, delta) => {
    const left = stockOf(line.index, line.weight) - cart.filter((l) => l.index === line.index && l.weight === line.weight).reduce((s, l) => s + l.qty, 0);
    if (delta > 0 && left <= 0) return;
    setCart((lines) => lines.map((l) => (l.key === line.key ? { ...l, qty: l.qty + delta } : l)).filter((l) => l.qty > 0));
  };

  const pay = () => {
    if (reduced) {
      go("order");
      return;
    }
    setPaying(true);
    payTimer.current = setTimeout(() => {
      setPaying(false);
      go("order");
    }, 1000);
  };

  const reset = () => {
    setCart([]);
    setCode(false);
    setMethod(0);
    setDelivery(0);
    setCategory(0);
    go("catalog");
  };

  const stageIndex = STAGES.indexOf(stage);
  const title = (text) => (
    <h3 ref={heading} tabIndex={-1} className="text-[17px] font-semibold tracking-tight outline-none sm:text-[19px]">
      {text}
    </h3>
  );
  const back = (to) => (
    <button
      type="button"
      onClick={() => go(to)}
      className="inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[12.5px] text-muted ring-1 ring-white/10 transition-colors duration-200 ease-in-out hover:text-fg"
    >
      <ArrowLeft className="size-3.5" aria-hidden="true" />
      {copy.back}
    </button>
  );
  const lineLabel = (line) =>
    line.variants ? `${copy.weights[line.weight]} · ${copy.grinds[line.grind]}` : copy.categories[copy.products[line.index].cat];

  const stockText =
    stock <= 0 ? copy.soldOut : stock <= 3 ? fill(copy.fewLeft, { n: stock }) : fill(copy.inStock, { n: stock });

  const views = {
    catalog: (
      <div className="flex h-full flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {title(copy.catalogTitle)}
          <Segmented
            options={copy.sorts.map((label, i) => ({ id: i === 0 ? "featured" : "price", label }))}
            value={sort}
            onChange={setSort}
            label={copy.sortLabel}
            size="sm"
          />
        </div>
        <div role="group" aria-label={copy.filterLabel} className="mt-3 flex flex-wrap gap-1.5">
          {copy.categories.map((label, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={category === i}
              onClick={() => setCategory(i)}
              className={`h-7 rounded-full px-3 text-[12.5px] ring-1 transition-colors duration-200 ease-in-out ${
                category === i ? "bg-accent/15 text-accent-soft ring-accent/50" : "text-muted ring-white/10 hover:text-fg"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          <AnimatePresence initial={false}>
            {products.map((p) => {
              const out = p.stock.every((n) => n === 0);
              return (
                <motion.li
                  key={p.name}
                  initial={{ opacity: 0, transform: reduced ? "scale(1)" : "scale(0.96)" }}
                  animate={{ opacity: 1, transform: reduced ? "scale(1)" : "scale(1)" }}
                  transition={{ duration: 0.28, ease: EASE_IN_OUT }}
                >
                  <button
                    type="button"
                    onClick={() => open(p.index)}
                    className="group relative w-full overflow-hidden rounded-xl bg-white/[0.03] text-left ring-1 ring-white/[0.08] transition-shadow duration-200 ease-in-out hover:ring-accent/40"
                  >
                    <Swatch
                      index={p.index}
                      className={`aspect-[5/2] transition-transform duration-300 ease-in-out group-hover:scale-[1.03] sm:aspect-[16/9] lg:aspect-[4/3] ${out ? "opacity-50" : ""}`}
                    />
                    {out && (
                      <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[10.5px] text-muted ring-1 ring-white/10">
                        {copy.soldOut}
                      </span>
                    )}
                    <span className="flex flex-col gap-0.5 px-3 py-2">
                      <span className="truncate text-[13px]">{p.name}</span>
                      <span className="whitespace-nowrap font-mono text-[12px] text-muted">{fmt(p.price)}</span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    ),
    product: (
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-2">
          {back("catalog")}
          <span className="font-mono text-[12px] text-subtle">{copy.categories[product.cat]}</span>
        </div>
        <div className="mt-3 grid flex-1 gap-4 sm:grid-cols-[1fr_1.1fr]">
          <Swatch index={picked} className="h-[96px] rounded-xl ring-1 ring-white/[0.08] sm:h-full" />
          <div className="flex flex-col">
            {title(product.name)}
            <p className="mt-0.5 text-[12.5px] text-muted">{product.notes}</p>
            <div className="mt-1 flex items-center gap-3">
              <motion.p
                key={unit}
                initial={reduced ? false : { opacity: 0.4, transform: "translateY(-3px)" }}
                animate={{ opacity: 1, transform: "translateY(0px)" }}
                transition={{ duration: 0.2, ease: EASE_IN_OUT }}
                className="font-mono text-[18px] text-accent-soft"
              >
                {fmt(unit)}
              </motion.p>
              <span className={`text-[12px] ${stock <= 0 ? "text-muted" : stock <= 3 ? "text-warning" : "text-success"}`} aria-live="polite">
                {stockText}
              </span>
            </div>
            {variants && (
              <>
                <Choice
                  label={copy.weightLabel}
                  options={copy.weights}
                  value={weight}
                  onChange={setWeight}
                  extra={copy.weightPrices.map((n) => (n ? `+${n}` : ""))}
                />
                <Choice label={copy.grindLabel} options={copy.grinds} value={grind} onChange={setGrind} />
              </>
            )}
            <button type="button" onClick={add} disabled={stock <= 0} className="btn btn-primary btn-sm mt-auto self-start disabled:opacity-50">
              <ShoppingCart className="size-4" aria-hidden="true" />
              {stock <= 0 ? copy.soldOut : copy.add}
            </button>
          </div>
        </div>
      </div>
    ),
    cart: (
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-2">
          {title(copy.cartTitle)}
          {back("catalog")}
        </div>
        {cart.length === 0 ? (
          <p className="mt-6 text-[14px] text-muted">{copy.empty}</p>
        ) : (
          <>
            <ul className="mt-3 flex max-h-[150px] flex-col gap-2 overflow-y-auto pr-1">
              {cart.map((line) => (
                <li key={line.key} className="flex items-center gap-3 rounded-xl bg-white/[0.03] p-2 ring-1 ring-white/[0.07]">
                  <Swatch index={line.index} className="size-10 shrink-0 rounded-lg" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px]">{copy.products[line.index].name}</span>
                    <span className="block truncate text-[11.5px] text-subtle">{lineLabel(line)}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => qty(line, -1)}
                      aria-label={`${copy.less}: ${copy.products[line.index].name}`}
                      className="grid size-7 place-items-center rounded-md text-muted ring-1 ring-white/10 hover:text-fg"
                    >
                      <Minus className="size-3" aria-hidden="true" />
                    </button>
                    <span className="w-5 text-center font-mono text-[12.5px]" aria-live="polite">
                      {line.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => qty(line, 1)}
                      aria-label={`${copy.more}: ${copy.products[line.index].name}`}
                      className="grid size-7 place-items-center rounded-md text-muted ring-1 ring-white/10 hover:text-fg"
                    >
                      <Plus className="size-3" aria-hidden="true" />
                    </button>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center gap-2">
              <span className="flex h-8 flex-1 items-center rounded-lg bg-white/[0.03] px-3 font-mono text-[12.5px] text-muted ring-1 ring-white/10">
                {copy.code}
              </span>
              <button
                type="button"
                onClick={() => setCode(true)}
                disabled={code}
                className="h-8 rounded-lg px-3 text-[12.5px] text-fg ring-1 ring-white/15 transition-colors duration-200 ease-in-out hover:bg-white/[0.05] disabled:text-success disabled:ring-success/30"
              >
                {code ? copy.applied : copy.apply}
              </button>
            </div>
            <p className={`mt-2 text-[12px] ${free ? "text-success" : "text-muted"}`}>
              {free ? copy.freeDone : fill(copy.freeHint, { amount: fmt(copy.freeFrom - (subtotal - discount)) })}
            </p>
            <dl className="mt-auto grid gap-1 pt-2 text-[13px]">
              <div className="flex justify-between text-muted">
                <dt>{copy.subtotal}</dt>
                <dd className="font-mono">{fmt(subtotal)}</dd>
              </div>
              {code && (
                <div className="flex justify-between text-success">
                  <dt>{copy.discount}</dt>
                  <dd className="font-mono">-{fmt(discount)}</dd>
                </div>
              )}
            </dl>
            <button type="button" onClick={() => go("delivery")} className="btn btn-primary btn-sm mt-3 self-stretch sm:self-end">
              {copy.toDelivery}
            </button>
          </>
        )}
      </div>
    ),
    delivery: (
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-2">
          {title(copy.deliveryTitle)}
          {back("cart")}
        </div>
        <div role="radiogroup" aria-label={copy.deliveryLabel} className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-2 sm:grid-cols-2">
          {copy.deliveries.map((option, i) => {
            const Icon = DELIVERY_ICONS[i];
            const on = delivery === i;
            return (
              <button
                key={option.name}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setDelivery(i)}
                className={`flex items-center gap-3 rounded-xl p-2.5 text-left ring-1 transition-colors duration-200 ease-in-out ${
                  on ? "bg-accent/10 ring-accent/60" : "bg-white/[0.02] ring-white/10 hover:bg-white/[0.04]"
                }`}
              >
                <Icon className={`size-5 shrink-0 ${on ? "text-accent-soft" : "text-muted"}`} aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] text-fg">{option.name}</span>
                  <span className="block truncate text-[11.5px] text-subtle">{option.detail}</span>
                </span>
                <span className="font-mono text-[12px] text-muted">{free ? copy.freeLabel : fmt(copy.deliveryPrices[i])}</span>
              </button>
            );
          })}
        </div>
        <div role="radiogroup" aria-label={copy.methodLabel} className="mt-3 grid grid-cols-3 gap-2 [&>*]:min-w-0">
          {copy.methods.map((label, i) => {
            const Icon = METHOD_ICONS[i];
            const on = method === i;
            return (
              <button
                key={label}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setMethod(i)}
                className={`flex flex-col items-start gap-1.5 rounded-xl px-2.5 py-2 text-left text-[12.5px] ring-1 transition-colors duration-200 ease-in-out sm:flex-row sm:items-center sm:gap-2 ${
                  on ? "bg-accent/10 text-fg ring-accent/60" : "bg-white/[0.02] text-muted ring-white/10 hover:text-fg"
                }`}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>
        <dl className="mt-auto grid gap-1 pt-3 text-[13px]">
          <div className="flex justify-between text-muted">
            <dt>{copy.deliveryLabel}</dt>
            <dd className="font-mono">{free ? copy.freeLabel : fmt(shipping)}</dd>
          </div>
          <div className="flex justify-between font-medium">
            <dt>{copy.total}</dt>
            <dd className="font-mono">{fmt(total)}</dd>
          </div>
        </dl>
        <button type="button" onClick={pay} disabled={paying} className="btn btn-primary btn-sm mt-3 self-stretch sm:min-w-[140px] sm:self-end">
          {paying ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : null}
          {paying ? copy.paying : fill(copy.pay, { amount: fmt(total) })}
        </button>
      </div>
    ),
    order: (
      <div className="flex h-full flex-col items-start">
        <motion.span
          initial={reduced ? false : { transform: "scale(0.6)", opacity: 0 }}
          animate={{ transform: "scale(1)", opacity: 1 }}
          transition={{ duration: 0.3, ease: EASE_IN_OUT }}
          className="grid size-11 place-items-center rounded-full bg-success/15 text-success ring-1 ring-success/40"
        >
          <Check className="size-5" aria-hidden="true" />
        </motion.span>
        <div className="mt-4">{title(copy.doneTitle)}</div>
        <ul className="mt-3 grid gap-2">
          {copy.doneSteps.map((text, i) => (
            <motion.li
              key={text}
              initial={reduced ? false : { opacity: 0, transform: "translateY(6px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{ duration: 0.3, ease: EASE_IN_OUT, delay: 0.12 + i * 0.06 }}
              className="flex items-start gap-2 text-[13.5px] text-muted"
            >
              <Check className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden="true" />
              {fill(text, {
                method: copy.methods[method],
                delivery: copy.deliveries[delivery].short,
                product: leadName,
                left: leadLeft,
              })}
            </motion.li>
          ))}
        </ul>
        <button
          type="button"
          onClick={reset}
          className="mt-auto inline-flex h-9 items-center rounded-full px-4 text-[13px] text-fg ring-1 ring-white/15 transition-colors duration-200 ease-in-out hover:bg-white/[0.05]"
        >
          {ui.replay}
        </button>
      </div>
    ),
  };

  return (
    <div ref={ref} className="panel overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <span className="flex min-w-0 items-center gap-2 text-[13px] font-medium">
          <Bean className="size-4 shrink-0 text-[#d9a066]" aria-hidden="true" />
          <span className="truncate">{copy.store}</span>
        </span>
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden sm:contents">
            <SampleBadge>{ui.sample}</SampleBadge>
          </span>
          <button
            type="button"
            onClick={() => go("cart")}
            aria-label={`${copy.cartTitle}: ${count}`}
            className="relative grid size-9 place-items-center rounded-full text-muted ring-1 ring-white/10 transition-colors duration-200 ease-in-out hover:text-fg"
          >
            <ShoppingCart className="size-4" aria-hidden="true" />
            <motion.span
              key={bump}
              initial={reduced || bump === 0 ? false : { transform: "scale(1.5)" }}
              animate={{ transform: "scale(1)" }}
              transition={{ duration: 0.2, ease: EASE_IN_OUT }}
              className={`absolute -right-1 -top-1 grid size-4.5 min-w-[18px] place-items-center rounded-full bg-accent-strong px-1 font-mono text-[10px] text-white ${
                count ? "opacity-100" : "opacity-0"
              }`}
            >
              {count}
            </motion.span>
          </button>
        </div>
      </div>

      <ol className="flex items-center gap-1.5 overflow-hidden px-4 pt-4 sm:gap-2 sm:px-5" aria-label={copy.stagesLabel}>
        {copy.stages.map((label, i) => (
          <li key={label} aria-current={i === stageIndex ? "step" : undefined} className="flex min-w-0 flex-1 flex-col gap-1.5">
            <span className="relative h-[3px] overflow-hidden rounded-full bg-white/10">
              <span
                className={`absolute inset-0 origin-left rounded-full bg-accent transition-transform duration-300 ease-in-out ${
                  i <= stageIndex ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </span>
            <span className={`truncate text-[10.5px] sm:text-[12px] ${i === stageIndex ? "text-fg" : "text-subtle"}`}>{label}</span>
          </li>
        ))}
      </ol>

      <div className="relative h-[490px] sm:h-[440px] lg:h-[410px]">
        <AnimatePresence initial={false}>
          <motion.div
            key={stage}
            className="absolute inset-0 p-4 sm:p-5"
            initial={{ opacity: 0, transform: reduced ? "translateX(0px)" : "translateX(16px)" }}
            animate={{
              opacity: 1,
              transform: reduced ? "translateX(0px)" : "translateX(0px)",
              transition: { duration: reduced ? 0.15 : 0.3, delay: reduced ? 0 : 0.06, ease: EASE_IN_OUT },
            }}
            exit={{ opacity: 0, transform: reduced ? "translateX(0px)" : "translateX(-12px)", transition: { duration: reduced ? 0.1 : 0.18, ease: EASE_IN_OUT } }}
          >
            {views[stage]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
