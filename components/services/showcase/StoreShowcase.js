"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Backpack,
  Check,
  Coffee,
  CreditCard,
  Flower2,
  Lamp,
  LoaderCircle,
  Minus,
  Notebook,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Wallet,
} from "lucide-react";
import { EASE_IN_OUT } from "@/lib/motion";
import { SampleBadge, Segmented, useShowcase } from "@/components/services/showcase/shared";

const ICONS = [Lamp, Coffee, Notebook, ShoppingBag, Flower2, Backpack];
const HUES = [268, 200, 330];
const SIZES = [0, 5, 10];
const METHOD_ICONS = [CreditCard, Smartphone, Wallet];
const STAGES = ["catalog", "product", "cart", "checkout", "order"];

function Swatch({ index, hue = 268, className = "" }) {
  const Icon = ICONS[index % ICONS.length];
  return (
    <div
      className={`grid place-items-center ${className}`}
      style={{ background: `radial-gradient(90% 90% at 30% 20%, hsl(${hue} 70% 62% / 0.42), transparent 70%), #17171c` }}
    >
      <Icon className="size-[38%] max-h-16 max-w-16 text-white/80" strokeWidth={1.4} aria-hidden="true" />
    </div>
  );
}

export default function StoreShowcase({ copy, ui }) {
  const { ref, reduced } = useShowcase(0.3);
  const [stage, setStage] = useState("catalog");
  const [category, setCategory] = useState(0);
  const [sort, setSort] = useState("featured");
  const [picked, setPicked] = useState(0);
  const [colour, setColour] = useState(0);
  const [size, setSize] = useState(0);
  const [cart, setCart] = useState([]);
  const [code, setCode] = useState(false);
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
  const unit = product.price + SIZES[size];
  const subtotal = cart.reduce((sum, line) => sum + line.unit * line.qty, 0);
  const discount = code ? Math.round(subtotal * 10) / 100 : 0;
  const total = subtotal - discount;
  const count = cart.reduce((sum, line) => sum + line.qty, 0);

  const open = (index) => {
    setPicked(index);
    setColour(0);
    setSize(0);
    go("product");
  };

  const add = () => {
    const key = `${picked}-${colour}-${size}`;
    setCart((lines) => {
      const found = lines.find((l) => l.key === key);
      if (found) return lines.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      return [...lines, { key, index: picked, colour, size, unit, qty: 1 }];
    });
    setBump((b) => b + 1);
    go("cart");
  };

  const qty = (key, delta) =>
    setCart((lines) => lines.map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l)).filter((l) => l.qty > 0));

  const pay = () => {
    if (reduced) {
      go("order");
      return;
    }
    setPaying(true);
    payTimer.current = setTimeout(() => {
      setPaying(false);
      go("order");
    }, 1100);
  };

  const reset = () => {
    setCart([]);
    setCode(false);
    setMethod(0);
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
            {products.map((p) => (
              <motion.li
                key={p.name}
                layout={reduced ? false : "position"}
                initial={reduced ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: EASE_IN_OUT }}
              >
                <button
                  type="button"
                  onClick={() => open(p.index)}
                  className="group w-full overflow-hidden rounded-xl bg-white/[0.03] text-left ring-1 ring-white/[0.08] transition-shadow duration-200 ease-in-out hover:ring-accent/40"
                >
                  <Swatch index={p.index} className="aspect-[2/1] transition-transform sm:aspect-[16/9] lg:aspect-[4/3] duration-300 ease-in-out group-hover:scale-[1.03]" />
                  <span className="flex items-center justify-between gap-2 px-3 py-2">
                    <span className="truncate text-[13px]">{p.name}</span>
                    <span className="font-mono text-[12px] text-muted">{fmt(p.price)}</span>
                  </span>
                </button>
              </motion.li>
            ))}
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
          <Swatch index={picked} hue={HUES[colour]} className="h-[120px] rounded-xl ring-1 ring-white/[0.08] transition-[background] duration-300 ease-in-out sm:h-full" />
          <div className="flex flex-col">
            {title(product.name)}
            <motion.p
              key={unit}
              initial={reduced ? false : { opacity: 0.4, y: -3 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: EASE_IN_OUT }}
              className="mt-1 font-mono text-[18px] text-accent-soft"
            >
              {fmt(unit)}
            </motion.p>
            <p className="mt-3 text-[12px] text-subtle">{copy.colourLabel}</p>
            <div role="group" aria-label={copy.colourLabel} className="mt-1.5 flex gap-2">
              {copy.colours.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={colour === i}
                  aria-label={label}
                  title={label}
                  onClick={() => setColour(i)}
                  className={`size-8 rounded-full ring-2 ring-offset-2 ring-offset-surface-2 transition-shadow duration-200 ease-in-out ${
                    colour === i ? "ring-accent-soft" : "ring-transparent"
                  }`}
                  style={{ background: `hsl(${HUES[i]} 65% 58%)` }}
                />
              ))}
            </div>
            <p className="mt-3 text-[12px] text-subtle">{copy.sizeLabel}</p>
            <div role="group" aria-label={copy.sizeLabel} className="mt-1.5 flex gap-2">
              {copy.sizes.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={size === i}
                  onClick={() => setSize(i)}
                  className={`h-8 min-w-10 rounded-lg px-2.5 text-[12.5px] ring-1 transition-colors duration-200 ease-in-out ${
                    size === i ? "bg-white/[0.08] text-fg ring-white/25" : "text-muted ring-white/10 hover:text-fg"
                  }`}
                >
                  {label}
                  {SIZES[i] > 0 && <span className="ml-1 text-[11px] text-subtle">+{SIZES[i]}</span>}
                </button>
              ))}
            </div>
            <button type="button" onClick={add} className="btn btn-primary btn-sm mt-auto self-start">
              <ShoppingCart className="size-4" aria-hidden="true" />
              {copy.add}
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
                  <Swatch index={line.index} hue={HUES[line.colour]} className="size-10 shrink-0 rounded-lg" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px]">{copy.products[line.index].name}</span>
                    <span className="block text-[11.5px] text-subtle">
                      {copy.colours[line.colour]} · {copy.sizes[line.size]}
                    </span>
                  </span>
                  <span className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => qty(line.key, -1)}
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
                      onClick={() => qty(line.key, 1)}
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
            <dl className="mt-auto grid gap-1 pt-3 text-[13px]">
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
              <div className="flex justify-between font-medium">
                <dt>{copy.total}</dt>
                <dd className="font-mono">{fmt(total)}</dd>
              </div>
            </dl>
            <button type="button" onClick={() => go("checkout")} className="btn btn-primary btn-sm mt-3 self-stretch sm:self-end">
              {copy.checkout}
            </button>
          </>
        )}
      </div>
    ),
    checkout: (
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-2">
          {title(copy.checkoutTitle)}
          {back("cart")}
        </div>
        <p className="mt-1 text-[13px] text-muted">{copy.checkoutText}</p>
        <div role="radiogroup" aria-label={copy.methodLabel} className="mt-4 grid grid-cols-3 gap-2">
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
                className={`flex flex-col items-start gap-2 rounded-xl p-3 text-left text-[12.5px] ring-1 transition-colors duration-200 ease-in-out ${
                  on ? "bg-accent/10 text-fg ring-accent/60" : "bg-white/[0.02] text-muted ring-white/10 hover:text-fg"
                }`}
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="text-[13px] text-muted">
            {copy.total} <span className="font-mono text-fg">{fmt(total)}</span>
          </span>
          <button type="button" onClick={pay} disabled={paying} className="btn btn-primary btn-sm min-w-[120px]">
            {paying ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : null}
            {paying ? copy.paying : copy.pay}
          </button>
        </div>
      </div>
    ),
    order: (
      <div className="flex h-full flex-col items-start">
        <motion.span
          initial={reduced ? false : { scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: EASE_IN_OUT }}
          className="grid size-11 place-items-center rounded-full bg-success/15 text-success ring-1 ring-success/40"
        >
          <Check className="size-5" aria-hidden="true" />
        </motion.span>
        <div className="mt-4">{title(copy.doneTitle)}</div>
        <ul className="mt-3 grid gap-2">
          {copy.doneSteps.map((text, i) => (
            <motion.li
              key={text}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE_IN_OUT, delay: 0.15 + i * 0.12 }}
              className="flex items-start gap-2 text-[13.5px] text-muted"
            >
              <Check className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden="true" />
              {text}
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
        <span className="flex items-center gap-2 text-[13px] font-medium">
          <span className="size-2.5 rounded-sm bg-accent" aria-hidden="true" />
          {copy.store}
        </span>
        <div className="flex items-center gap-2">
          <SampleBadge>{ui.sample}</SampleBadge>
          <button
            type="button"
            onClick={() => go("cart")}
            aria-label={`${copy.cartTitle}: ${count}`}
            className="relative grid size-9 place-items-center rounded-full text-muted ring-1 ring-white/10 transition-colors duration-200 ease-in-out hover:text-fg"
          >
            <ShoppingCart className="size-4" aria-hidden="true" />
            <motion.span
              key={bump}
              initial={reduced || bump === 0 ? false : { scale: 1.6 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.35, ease: EASE_IN_OUT }}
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
          <li
            key={label}
            aria-current={i === stageIndex ? "step" : undefined}
            className="flex min-w-0 flex-1 flex-col gap-1.5"
          >
            <span className="relative h-[3px] overflow-hidden rounded-full bg-white/10">
              <span
                className={`absolute inset-0 origin-left rounded-full bg-accent transition-transform duration-500 ease-in-out ${
                  i <= stageIndex ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </span>
            <span className={`truncate text-[10.5px] sm:text-[12px] ${i === stageIndex ? "text-fg" : "text-subtle"}`}>{label}</span>
          </li>
        ))}
      </ol>

      <div className="relative h-[480px] sm:h-[440px] lg:h-[400px]">
        <AnimatePresence initial={false}>
          <motion.div
            key={stage}
            className="absolute inset-0 p-4 sm:p-5"
            initial={{ opacity: 0, x: reduced ? 0 : 16, filter: reduced ? "none" : "blur(4px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
            exit={{ opacity: 0, x: reduced ? 0 : -16, filter: reduced ? "none" : "blur(4px)" }}
            transition={{ duration: reduced ? 0 : 0.32, ease: EASE_IN_OUT }}
          >
            {views[stage]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
