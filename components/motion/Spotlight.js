"use client";
import { useEffect, useRef } from "react";

export default function Spotlight({ as: Tag = "div", className = "", children, ref: outerRef, ...rest }) {
  const ref = useRef(null);
  const frame = useRef(0);
  const point = useRef(null);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const paint = () => {
    frame.current = 0;
    const root = ref.current;
    const p = point.current;
    if (!root || !p) return;
    const nodes = [...root.querySelectorAll("[data-spot]")];
    if (root.hasAttribute("data-spot")) nodes.push(root);
    const rects = nodes.map((node) => node.getBoundingClientRect());
    nodes.forEach((node, i) => {
      node.style.setProperty("--spot-x", `${Math.round(p.x - rects[i].left)}px`);
      node.style.setProperty("--spot-y", `${Math.round(p.y - rects[i].top)}px`);
    });
  };

  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    point.current = { x: e.clientX, y: e.clientY };
    if (ref.current && ref.current.dataset.spotOn !== "true") ref.current.dataset.spotOn = "true";
    if (!frame.current) frame.current = requestAnimationFrame(paint);
  };

  const setRef = (node) => {
    ref.current = node;
    if (typeof outerRef === "function") outerRef(node);
    else if (outerRef) outerRef.current = node;
  };

  const leave = () => {
    if (ref.current) ref.current.dataset.spotOn = "false";
  };

  return (
    <Tag ref={setRef} className={className} onPointerMove={move} onPointerLeave={leave} {...rest}>
      {children}
    </Tag>
  );
}
