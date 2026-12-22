"use client";
import { useEffect, useState } from "react";

let hydrated = false;

export default function Template({ children }) {
  const [soft] = useState(() => hydrated);

  useEffect(() => {
    hydrated = true;
  }, []);

  return <div className={soft ? "page-enter" : undefined}>{children}</div>;
}
