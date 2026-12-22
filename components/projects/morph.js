const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.min(1, Math.max(0, v));

const BLUR_GAIN = 0.06;
const BLUR_MAX = 2.5;
const HERO_SEEN = 0.5;
const LIFT = 18;

const PHASES = {
  open: {
    to: [0.26, 0.3],
    from: [0.04, 0.26],
    same: [0.2, 0.2],
    follow: [0.42, 0.3],
    fade: (n) => [Math.min(0.58, 0.3 + n * 0.07), 0.36],
  },
  close: {
    to: [0.4, 0.3],
    from: [0.14, 0.3],
    same: [0.24, 0.2],
    follow: [0.5, 0.3],
    fade: () => [0.55, 0.3],
  },
};

const LAYERS = {
  morph: { bg: [0, 0.24], card: [0.1, 0.22] },
  through: { bg: [0.2, 0.42], card: [0.18, 0.44], content: [0.42, 0.58] },
};

const box = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
};

const mix = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) });

const shown = (el) => Boolean(el) && el.getClientRects().length > 0;

function seen(r, floor, P) {
  if (!r || r.h <= 0) return 0;
  return Math.max(0, Math.min(r.y + r.h, P.y + P.h) - Math.max(r.y, floor)) / r.h;
}

function metrics(el) {
  const cs = getComputedStyle(el);
  const fs = parseFloat(cs.fontSize);
  const lh = cs.lineHeight === "normal" ? fs * 1.2 : parseFloat(cs.lineHeight);
  return { fs, lh };
}

function scrollOf(el) {
  const img = el?.querySelector(".device-img");
  if (!img || !el.offsetWidth) return 0;
  const t = getComputedStyle(img).transform;
  return t && t !== "none" ? new DOMMatrixReadOnly(t).m42 / el.offsetWidth : 0;
}

function phonePose(el) {
  const r = el.getBoundingClientRect();
  const t = getComputedStyle(el).transform;
  const m = t && t !== "none" ? new DOMMatrixReadOnly(t) : new DOMMatrixReadOnly();
  return {
    cx: r.left + r.width / 2,
    cy: r.top + r.height / 2,
    w: el.offsetWidth * Math.hypot(m.a, m.b),
    angle: (Math.atan2(m.b, m.a) * 180) / Math.PI,
  };
}

export function canMorph(card) {
  if (!card || !document.contains(card)) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const r = card.getBoundingClientRect();
  return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
}

const warm = new Map();

export function warmImages(srcs) {
  for (const src of srcs) {
    if (!src || warm.has(src)) continue;
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    warm.set(src, img.decode ? img.decode().catch(() => {}) : Promise.resolve());
  }
}

export function settleImages(images, ms) {
  const jobs = images
    .filter((img) => img && (img.complete || img.loading !== "lazy"))
    .map((img) => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()));
  return Promise.race([Promise.all(jobs), new Promise((resolve) => setTimeout(resolve, ms))]);
}

export function measureMorph({ card, panel, shell, layer, clones, backdrop, bg, scroller, isApp, dir = "open" }) {
  if (!canMorph(card) || !panel || !shell || !layer || !clones || !backdrop || !bg) return null;
  const ph = PHASES[dir];
  const P = box(panel);
  const C = box(card);
  const stage = card.querySelector(isApp ? ".app-stage" : ".browser-frame");
  const S = stage ? box(stage) : C;
  const bar = panel.querySelector(".modal-bar");
  const B = bar ? box(bar) : null;
  const floor = B ? Math.max(P.y, B.y + B.h) : P.y;
  const hero = panel.querySelector(isApp ? ".phone-row" : "[data-gallery-frame]");
  const through = dir === "close" && seen(hero ? box(hero) : null, floor, P) < HERO_SEEN;
  const inView = (r) => r.h > 0 && r.y + r.h > floor + 8 && r.y < P.y + P.h - 24;
  const pairs = [];
  const flips = [];
  const fades = [];
  const hidden = [];
  const ghosts = [];
  let Q = P;

  if (isApp) {
    const from = [...card.querySelectorAll(".phone-fan .phone-shot")];
    const to = [...panel.querySelectorAll(".phone-row .phone-shot")];
    const row = panel.querySelector(".phone-row");
    if (row && row.scrollWidth > row.clientWidth + 1) {
      const W = box(row);
      Q = { x: W.x, y: P.y, w: W.w, h: P.h };
    }
    for (const el of layer.querySelectorAll("[data-ghost-phone]")) {
      const f = from.find((e) => e.dataset.src === el.dataset.src);
      const t = to.find((e) => e.dataset.src === el.dataset.src);
      const T = !through && f && t ? box(t) : null;
      const ok = Boolean(T) && inView(T);
      ghosts.push([el, ok]);
      if (ok) {
        const img = el.querySelector(".device-img");
        pairs.push({ kind: "phone", el, img, ra: scrollOf(f), rb: scrollOf(t), a: phonePose(f), b: T, target: t });
      }
    }
  } else {
    const el = layer.querySelector("[data-ghost-web]");
    const f = card.querySelector(".browser-frame");
    const t = panel.querySelector("[data-gallery-frame]");
    if (el) {
      const T = !through && f && t ? box(t) : null;
      const ok = Boolean(T) && inView(T);
      ghosts.push([el, ok]);
      if (ok) pairs.push({ kind: "web", el, a: box(f), b: T, target: t });
    }
  }

  const base = layer.querySelector("[data-ghost-stage]");
  const shade = layer.querySelector("[data-ghost-shade]");
  const scene = isApp && pairs.length && base && shade ? { base, shade } : null;

  const frame = card.querySelector('[data-morph="frame"]');
  if (frame && pairs.length) hidden.push(frame);

  const texts = [];
  for (const key of through ? [] : ["mark", "title", "text"]) {
    const to = panel.querySelector(`[data-morph="${key}"]`);
    if (!shown(to) || !inView(box(to))) continue;
    const from = card.querySelector(`[data-morph="${key}"]`);
    if (!shown(from)) {
      texts.push({ key, to });
      continue;
    }
    texts.push({ key, to, from, A: box(from), B: box(to), ma: metrics(from), mb: metrics(to) });
  }

  const ins = through
    ? []
    : [...panel.querySelectorAll("[data-morph-in]")].filter(shown).map((el) => ({ el, n: Number(el.dataset.morphIn || 0) }));

  for (const [el, ok] of ghosts) el.style.display = ok ? "" : "none";
  for (const el of [base, shade]) if (el) el.style.display = scene ? "" : "none";

  for (const { key, to, from, A, B, ma, mb } of texts) {
    if (!from) {
      const lead = flips.find((f) => f.mode === "to");
      if (lead) flips.push({ mode: "follow", el: to, lead });
      else fades.push({ el: to, win: ph.fade(1), lift: LIFT });
      continue;
    }
    hidden.push(from);

    if (key === "mark") {
      to.style.transformOrigin = "0 0";
      flips.push({ mode: "box", el: to, A, B });
      continue;
    }

    const s = ma.fs / mb.fs;
    const a = { x: A.x, y: A.y + ma.lh / 2 };
    const b = { x: B.x, y: B.y + mb.lh / 2 };
    const same = from.textContent.trim() === to.textContent.trim();

    to.style.transformOrigin = `0 ${mb.lh / 2}px`;
    flips.push({ mode: "to", el: to, a, b, s, w: B.w, h: B.h, win: same ? ph.same : ph.to });

    const c = from.cloneNode(true);
    c.removeAttribute("data-morph");
    c.removeAttribute("id");
    Object.assign(c.style, {
      position: "absolute",
      left: `${A.x - P.x}px`,
      top: `${A.y - P.y}px`,
      width: `${A.w}px`,
      margin: "0",
      visibility: "visible",
      transformOrigin: `0 ${ma.lh / 2}px`,
    });
    clones.appendChild(c);
    flips.push({ mode: "from", el: c, a, b, s: 1 / s, w: A.w, h: A.h, win: same ? ph.same : ph.from });
  }

  for (const { el, n } of ins) fades.push({ el, win: ph.fade(n), lift: LIFT });
  if (through && scroller) fades.push({ el: scroller, win: LAYERS.through.content, lift: 0 });

  const moving = [...pairs.map((p) => p.el), ...flips.map((f) => f.el), ...fades.map((f) => f.el)];
  const layers = [backdrop, bg, card, shell, ...moving];
  for (const el of layers) el.style.willChange = "opacity";
  shell.style.willChange = "transform, width, height, opacity";
  for (const el of moving) el.style.willChange = "transform, opacity";
  for (const f of flips) f.el.style.willChange = "transform, opacity, filter";

  return {
    C,
    P,
    S,
    Q,
    ph,
    isApp,
    through,
    win: through ? LAYERS.through : LAYERS.morph,
    floor,
    layers,
    pairs,
    flips,
    fades,
    hidden,
    scene,
    card,
    panel,
    shell,
    layer,
    clones,
    backdrop,
    bg,
    trail: new Map(),
    vw: document.documentElement.clientWidth,
    vh: window.innerHeight,
  };
}

function smear(g, el, x, y, w, h, angle, now) {
  const last = g.trail.get(el);
  const next = { x, y, w, h, angle, now, b: last ? last.b : 0 };
  g.trail.set(el, next);
  if (!last || now <= last.now) return;
  const d =
    Math.hypot(x - last.x, y - last.y) +
    (Math.abs(w - last.w) + Math.abs(h - last.h)) / 2 +
    ((Math.abs(angle - last.angle) * Math.PI) / 180) * (h / 2);
  const target = Math.min(BLUR_MAX, (d / (now - last.now)) * 16.7 * BLUR_GAIN);
  next.b = last.b + (target - last.b) * 0.6;
  el.style.filter = next.b > 0.2 ? `blur(${next.b.toFixed(2)}px)` : "";
}

const phase = ([start, span], t) => clamp01((t - start) / span);

export function applyMorph(g, t) {
  const { C, P, S, Q, ph, panel, shell, layer, backdrop, bg, card, vw, vh } = g;
  const now = performance.now();
  const R = mix(C, P, t);
  const rad = lerp(24, 28, t);

  const top = Math.max(0, R.y - P.y);
  const right = Math.max(0, P.x + P.w - R.x - R.w);
  const bottom = Math.max(0, P.y + P.h - R.y - R.h);
  const left = Math.max(0, R.x - P.x);
  panel.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round ${rad}px)`;
  bg.style.opacity = String(phase(g.win.bg, t));
  backdrop.style.opacity = String(t);
  card.style.opacity = String(1 - phase(g.win.card, t));
  for (const el of g.hidden) el.style.visibility = "hidden";

  shell.style.display = "block";
  shell.style.opacity = String(clamp01(t / 0.08));
  shell.style.transform = `translate3d(${R.x}px, ${R.y}px, 0)`;
  shell.style.width = `${R.w}px`;
  shell.style.height = `${R.h}px`;
  shell.style.borderRadius = `${rad}px`;

  const L = g.isApp ? mix(S, Q, t) : R;
  const lr = g.isApp ? lerp(16, rad, t) : rad;
  const ly = Math.max(L.y, lerp(C.y, g.floor, t));
  layer.style.visibility = g.pairs.length ? "visible" : "hidden";
  layer.style.clipPath = `inset(${Math.max(0, ly)}px ${Math.max(0, vw - L.x - L.w)}px ${Math.max(0, vh - L.y - L.h)}px ${Math.max(0, L.x)}px round ${lr}px)`;

  if (g.scene) {
    const { base, shade } = g.scene;
    const o = String(1 - clamp01(t / 0.3));
    const sh = S.h * 0.28;
    base.style.opacity = o;
    base.style.transform = `translate3d(${L.x}px, ${L.y}px, 0)`;
    base.style.width = `${L.w}px`;
    base.style.height = `${L.h}px`;
    base.style.borderRadius = `${lr}px`;
    shade.style.opacity = o;
    shade.style.transform = `translate3d(${L.x}px, ${L.y + L.h - sh}px, 0)`;
    shade.style.width = `${L.w}px`;
    shade.style.height = `${sh}px`;
  }

  for (const p of g.pairs) {
    if (p.kind === "web") {
      const G = mix(p.a, p.b, t);
      p.el.style.transform = `translate3d(${G.x}px, ${G.y}px, 0)`;
      p.el.style.width = `${G.w}px`;
      p.el.style.height = `${G.h}px`;
    } else {
      const { a, b } = p;
      const cx = lerp(a.cx, b.x + b.w / 2, t);
      const cy = lerp(a.cy, b.y + b.h / 2, t);
      const s = lerp(a.w / b.w, 1, t);
      const angle = lerp(a.angle, 0, t);
      p.el.style.width = `${b.w}px`;
      p.el.style.height = `${b.h}px`;
      p.el.style.transform = `translate3d(${cx - b.w / 2}px, ${cy - b.h / 2}px, 0) rotate(${angle}deg) scale(${s})`;
      if (p.img && (p.ra || p.rb)) p.img.style.transform = `translate3d(0, ${(lerp(p.ra, p.rb, t) * b.w).toFixed(2)}px, 0)`;
    }
  }

  for (const f of g.flips) {
    if (f.mode === "follow") {
      const { a, b } = f.lead;
      const x = lerp(a.x, b.x, t);
      const y = lerp(a.y, b.y, t);
      f.el.style.transform = `translate3d(${x - b.x}px, ${y - b.y}px, 0)`;
      f.el.style.opacity = String(phase(ph.follow, t));
      smear(g, f.el, x, y, 0, 0, 0, now);
      continue;
    }
    if (f.mode === "box") {
      const G = mix(f.A, f.B, t);
      f.el.style.transform = `translate3d(${G.x - f.B.x}px, ${G.y - f.B.y}px, 0) scale(${G.w / f.B.w})`;
      smear(g, f.el, G.x, G.y, G.w, G.h, 0, now);
      continue;
    }
    const x = lerp(f.a.x, f.b.x, t);
    const y = lerp(f.a.y, f.b.y, t);
    const origin = f.mode === "to" ? f.b : f.a;
    const scale = f.mode === "to" ? lerp(f.s, 1, t) : lerp(1, f.s, t);
    f.el.style.transform = `translate3d(${x - origin.x}px, ${y - origin.y}px, 0) scale(${scale})`;
    f.el.style.opacity = String(f.mode === "to" ? phase(f.win, t) : 1 - phase(f.win, t));
    smear(g, f.el, x, y, f.w * scale, f.h * scale, 0, now);
  }

  for (const f of g.fades) {
    const o = phase(f.win, t);
    f.el.style.opacity = String(o);
    if (f.lift) f.el.style.transform = `translate3d(0, ${((1 - o) * f.lift).toFixed(2)}px, 0)`;
  }
}

export function hideTargets(g, hidden) {
  for (const p of g.pairs) p.target.style.visibility = hidden ? "hidden" : "";
}

export function clearMorph(g, open = false) {
  for (const el of g.layers) el.style.willChange = "";
  g.panel.style.clipPath = "";
  g.bg.style.opacity = "";
  g.backdrop.style.opacity = open ? "1" : "";
  g.card.style.opacity = open ? "0" : "";
  g.shell.style.display = "none";
  g.layer.style.visibility = "hidden";
  for (const el of g.hidden) el.style.visibility = "";
  for (const p of g.pairs) {
    p.el.style.filter = "";
    if (p.img) p.img.style.transform = "";
  }
  for (const f of [...g.flips, ...g.fades]) {
    f.el.style.transform = "";
    f.el.style.transformOrigin = "";
    f.el.style.opacity = "";
    f.el.style.filter = "";
  }
  g.trail.clear();
  g.clones.replaceChildren();
  hideTargets(g, false);
}
