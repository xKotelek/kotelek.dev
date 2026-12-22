"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

export function useIntroReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (document.documentElement.getAttribute("data-intro") !== "play") {
      setReady(true);
      return;
    }
    const release = () => setReady(true);
    document.addEventListener("xk:intro", release);
    return () => document.removeEventListener("xk:intro", release);
  }, []);

  return ready;
}

export default function useReveal({ amount = 0.2, margin } = {}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount, margin });
  const ready = useIntroReady();
  return [ref, inView && ready];
}
