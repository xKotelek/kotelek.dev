"use client";
import { usePathname } from "next/navigation";

export default function ByPathLocale({ en, pl }) {
  const pathname = usePathname() ?? "";
  return pathname === "/pl" || pathname.startsWith("/pl/") ? pl : en;
}
