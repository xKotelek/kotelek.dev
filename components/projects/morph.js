const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.min(1, Math.max(0, v));

const box = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
};

const mix = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) });

const shown = (el) => Boolean(el) && el.getClientRects().length > 0;

function metrics(el) {
  const cs = getComputedStyle(el);
  const fs = parseFloat(cs.fontSize);
  const lh = cs.lineHeight === "normal" ? fs * 1.2 : parseFloat(cs.lineHeight);
  return { fs, lh };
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

export function measureMorph({ card, panel, shell, layer, clones, backdrop, bg, isApp }) {
  if (!canMorph(card) || !panel || !shell || !layer || !clones || !backdrop || !bg) return null;
  const P = box(panel);
  const C = box(card);
  const stage = card.querySelector(isApp ? ".app-stage" : ".browser-frame");
  const S = stage ? box(stage) : C;
  const pairs = [];
  const flips = [];
  const fades = [];
  const hidden = [];

  const frame = card.querySelector('[data-morph="frame"]');
  if (frame) hidden.push(frame);

  if (isApp) {
    const from = [...card.querySelectorAll(".phone-fan .phone-shot")];
    const to = [...panel.querySelectorAll(".phone-row .phone-shot")];
    for (const el of layer.querySelectorAll("[data-ghost-phone]")) {
      const f = from.find((e) => e.dataset.src === el.dataset.src);
      const t = to.find((e) => e.dataset.src === el.dataset.src);
      el.style.display = f && t ? "" : "none";
      if (f && t) pairs.push({ kind: "phone", el, a: phonePose(f), b: box(t), target: t });
    }
  } else {
    const el = layer.querySelector("[data-ghost-web]");
    const f = card.querySelector(".browser-frame");
    const t = panel.querySelector("[data-gallery-frame]");
    if (el && f && t) {
      const T = box(t);
      const inside = T.y + T.h > P.y + 40 && T.y < P.y + P.h - 40;
      el.style.display = inside ? "" : "none";
      if (inside) pairs.push({ kind: "web", el, a: box(f), b: T, target: t });
    }
  }

  for (const key of ["mark", "title", "text"]) {
    const to = panel.querySelector(`[data-morph="${key}"]`);
    if (!shown(to)) continue;
    const from = card.querySelector(`[data-morph="${key}"]`);
    if (!shown(from)) {
      const lead = flips.find((f) => f.mode === "to");
      if (lead) flips.push({ mode: "follow", el: to, lead });
      else fades.push({ el: to, start: 0.34 });
      continue;
    }
    hidden.push(from);
    const A = box(from);
    const B = box(to);

    if (key === "mark") {
      to.style.transformOrigin = "0 0";
      flips.push({ mode: "box", el: to, A, B });
      continue;
    }

    const ma = metrics(from);
    const mb = metrics(to);
    const s = ma.fs / mb.fs;
    const a = { x: A.x, y: A.y + ma.lh / 2 };
    const b = { x: B.x, y: B.y + mb.lh / 2 };
    const same =
      from.textContent.trim() === to.textContent.trim() &&
      B.h < mb.lh * 1.5 &&
      from.scrollWidth <= from.clientWidth + 1;

    to.style.transformOrigin = `0 ${mb.lh / 2}px`;
    flips.push({ mode: "to", el: to, a, b, s, fade: !same });

    if (!same) {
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
        willChange: "transform, opacity",
      });
      clones.appendChild(c);
      flips.push({ mode: "from", el: c, a, b, s: 1 / s, fade: true });
    }
  }

  for (const el of panel.querySelectorAll("[data-morph-in]")) {
    if (!shown(el)) continue;
    fades.push({ el, start: Math.min(0.58, 0.3 + Number(el.dataset.morphIn || 0) * 0.07) });
  }

  const layers = [backdrop, bg, card, shell, ...fades.map((f) => f.el), ...flips.map((f) => f.el)];
  for (const el of layers) {
    el.style.willChange =
      el === shell ? "transform, width, height, opacity" : el === backdrop || el === bg || el === card ? "opacity" : "transform, opacity";
  }

  return {
    C,
    P,
    S,
    layers,
    pairs,
    flips,
    fades,
    hidden,
    card,
    panel,
    shell,
    layer,
    clones,
    backdrop,
    bg,
    vw: document.documentElement.clientWidth,
    vh: window.innerHeight,
  };
}

export function applyMorph(g, t) {
  const { C, P, S, panel, shell, layer, backdrop, bg, card, vw, vh } = g;
  const R = mix(C, P, t);
  const L = mix(S, P, t);
  const rad = lerp(24, 28, t);

  const top = Math.max(0, R.y - P.y);
  const right = Math.max(0, P.x + P.w - R.x - R.w);
  const bottom = Math.max(0, P.y + P.h - R.y - R.h);
  const left = Math.max(0, R.x - P.x);
  panel.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round ${rad}px)`;
  bg.style.opacity = String(clamp01(t / 0.24));
  backdrop.style.opacity = String(t);
  card.style.opacity = String(1 - clamp01((t - 0.1) / 0.22));
  for (const el of g.hidden) el.style.visibility = "hidden";

  shell.style.display = "block";
  shell.style.opacity = String(clamp01(t / 0.08));
  shell.style.transform = `translate3d(${R.x}px, ${R.y}px, 0)`;
  shell.style.width = `${R.w}px`;
  shell.style.height = `${R.h}px`;
  shell.style.borderRadius = `${rad}px`;

  layer.style.visibility = "visible";
  layer.style.clipPath = `inset(${Math.max(0, L.y)}px ${Math.max(0, vw - L.x - L.w)}px ${Math.max(0, vh - L.y - L.h)}px ${Math.max(0, L.x)}px round ${lerp(16, rad, t)}px)`;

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
      p.el.style.width = `${b.w}px`;
      p.el.style.height = `${b.h}px`;
      p.el.style.transform = `translate3d(${cx - b.w / 2}px, ${cy - b.h / 2}px, 0) rotate(${lerp(a.angle, 0, t)}deg) scale(${s})`;
    }
  }

  for (const f of g.flips) {
    if (f.mode === "follow") {
      const { a, b } = f.lead;
      f.el.style.transform = `translate3d(${lerp(a.x, b.x, t) - b.x}px, ${lerp(a.y, b.y, t) - b.y}px, 0)`;
      f.el.style.opacity = String(clamp01((t - 0.42) / 0.3));
      continue;
    }
    if (f.mode === "box") {
      const G = mix(f.A, f.B, t);
      f.el.style.transform = `translate3d(${G.x - f.B.x}px, ${G.y - f.B.y}px, 0) scale(${G.w / f.B.w})`;
      continue;
    }
    const x = lerp(f.a.x, f.b.x, t);
    const y = lerp(f.a.y, f.b.y, t);
    const origin = f.mode === "to" ? f.b : f.a;
    const scale = f.mode === "to" ? lerp(f.s, 1, t) : lerp(1, f.s, t);
    f.el.style.transform = `translate3d(${x - origin.x}px, ${y - origin.y}px, 0) scale(${scale})`;
    if (f.fade) {
      f.el.style.opacity = String(f.mode === "to" ? clamp01((t - 0.3) / 0.32) : 1 - clamp01(t / 0.26));
    }
  }

  for (const f of g.fades) {
    const o = clamp01((t - f.start) / 0.36);
    f.el.style.opacity = String(o);
    f.el.style.transform = `translate3d(0, ${(1 - o) * 18}px, 0)`;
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
  for (const f of g.flips) {
    f.el.style.transform = "";
    f.el.style.transformOrigin = "";
    f.el.style.opacity = "";
  }
  for (const f of g.fades) {
    f.el.style.transform = "";
    f.el.style.opacity = "";
  }
  g.clones.replaceChildren();
  hideTargets(g, false);
}
