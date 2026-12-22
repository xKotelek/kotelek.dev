"use client";
import { useEffect, useRef } from "react";

export default function Spotlight({ as: Tag = "div", className = "", children, ref: outerRef, ...rest }) {
  const ref = useRef(null);
  const frame = useRef(0);
  const point = useRef(null);
  const cache = useRef(null);
  const unbind = useRef(null);

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      unbind.current?.();
    },
    []
  );

  const measure = () => {
    const root = ref.current;
    const nodes = [...root.querySelectorAll("[data-spot]")];
    if (root.hasAttribute("data-spot")) nodes.push(root);
    cache.current = { nodes, rects: nodes.map((node) => node.getBoundingClientRect()) };
  };

  const paint = () => {
    frame.current = 0;
    const p = point.current;
    if (!ref.current || !p) return;
    if (!cache.current) measure();
    const { nodes, rects } = cache.current;
    nodes.forEach((node, i) => {
      node.style.setProperty("--spot-x", `${Math.round(p.x - rects[i].left)}px`);
      node.style.setProperty("--spot-y", `${Math.round(p.y - rects[i].top)}px`);
    });
  };

  const bind = () => {
    if (unbind.current) return;
    const stale = () => {
      cache.current = null;
    };
    window.addEventListener("scroll", stale, { passive: true });
    window.addEventListener("resize", stale);
    unbind.current = () => {
      window.removeEventListener("scroll", stale);
      window.removeEventListener("resize", stale);
      unbind.current = null;
    };
  };

  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    point.current = { x: e.clientX, y: e.clientY };
    bind();
    if (ref.current && ref.current.dataset.spotOn !== "true") ref.current.dataset.spotOn = "true";
    if (!frame.current) frame.current = requestAnimationFrame(paint);
  };

  const setRef = (node) => {
    ref.current = node;
    if (typeof outerRef === "function") outerRef(node);
    else if (outerRef) outerRef.current = node;
  };

  const enter = () => {
    cache.current = null;
  };

  const leave = () => {
    unbind.current?.();
    cache.current = null;
    if (ref.current) ref.current.dataset.spotOn = "false";
  };

  return (
    <Tag
      ref={setRef}
      className={className}
      onPointerEnter={enter}
      onPointerMove={move}
      onPointerLeave={leave}
      {...rest}
    >
      {children}
    </Tag>
  );
}
