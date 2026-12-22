const lerp = (a, b, t) => a + (b - a) * t;

const box = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
};

const mix = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) });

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

export function measureMorph({ card, panel, shell, layer, isApp }) {
  if (!canMorph(card) || !panel || !shell || !layer) return null;
  const P = box(panel);
  const C = box(card);
  const stage = card.querySelector(isApp ? ".app-stage" : ".browser-frame");
  const S = stage ? box(stage) : C;
  const pairs = [];

  if (isApp) {
    const from = [...card.querySelectorAll(".phone-fan .phone-shot")];
    const to = [...panel.querySelectorAll(".phone-row .phone-shot")];
    for (const el of layer.querySelectorAll("[data-ghost-phone]")) {
      const f = from.find((e) => e.dataset.src === el.dataset.src);
      const t = to.find((e) => e.dataset.src === el.dataset.src);
      if (f && t) pairs.push({ kind: "phone", el, a: phonePose(f), b: box(t), target: t });
      else el.style.display = "none";
    }
  } else {
    const el = layer.querySelector("[data-ghost-web]");
    const f = card.querySelector(".browser-frame");
    const t = panel.querySelector("[data-gallery-frame]");
    if (el && f && t) {
      const T = box(t);
      if (T.y + T.h > P.y + 40 && T.y < P.y + P.h - 40) pairs.push({ kind: "web", el, a: box(f), b: T, target: t });
      else el.style.display = "none";
    }
  }

  return {
    C,
    P,
    S,
    pairs,
    panel,
    shell,
    layer,
    vw: document.documentElement.clientWidth,
    vh: window.innerHeight,
  };
}

export function applyMorph(g, t) {
  const { C, P, S, panel, shell, layer, vw, vh } = g;
  const R = mix(C, P, t);
  const L = mix(S, P, t);
  const rad = lerp(24, 28, t);
  const fade = Math.min(1, t / 0.2);

  const top = Math.max(0, R.y - P.y);
  const right = Math.max(0, P.x + P.w - R.x - R.w);
  const bottom = Math.max(0, P.y + P.h - R.y - R.h);
  const left = Math.max(0, R.x - P.x);
  panel.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round ${rad}px)`;
  panel.style.opacity = String(fade);

  shell.style.display = "block";
  shell.style.opacity = String(Math.min(1, t / 0.08));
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
}

export function hideTargets(g, hidden) {
  for (const p of g.pairs) p.target.style.visibility = hidden ? "hidden" : "";
}

export function clearMorph(g) {
  g.panel.style.clipPath = "";
  g.panel.style.opacity = "";
  g.shell.style.display = "none";
  g.layer.style.visibility = "hidden";
  hideTargets(g, false);
}
