"use client";
import { useEffect, useRef } from "react";
import { watch } from "@/components/motion/useReveal";

export default function LoopGate() {
  const ref = useRef(null);

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host) return;
    const stop = watch(
      host,
      (entry) => {
        if (entry.isIntersecting) host.removeAttribute("data-paused");
        else host.setAttribute("data-paused", "");
      },
      "160px 0px 160px 0px"
    );
    return () => {
      stop();
      host.removeAttribute("data-paused");
    };
  }, []);

  return <span ref={ref} hidden />;
}
