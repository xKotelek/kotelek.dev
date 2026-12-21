"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useScroll } from "motion/react";
import { NAV_LINKS } from "@/lib/site";
import { EASE_IN_OUT, INDICATOR_TRANSITION } from "@/lib/motion";

function isActive(pathname, href) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [hidden, setHidden] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 160);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setHidden(false), [pathname]);

  return (
    <motion.header
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-5"
      animate={{ y: hidden && !focusWithin ? "-130%" : "0%" }}
      transition={{ duration: 0.28, ease: EASE_IN_OUT }}
      onFocus={() => setFocusWithin(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocusWithin(false)}
    >
      <nav
        aria-label="Main"
        data-scrolled={scrolled}
        className="site-nav enter pointer-events-auto relative flex items-center gap-1 overflow-hidden rounded-full p-1.5"
        style={{ "--d": "30ms" }}
      >
        <Link
          href="/"
          aria-label="xKotelek, home"
          className="group flex items-center gap-2.5 rounded-full py-0.5 pl-0.5 pr-2 sm:pr-3"
        >
          <span className="relative grid size-8 place-items-center overflow-hidden rounded-full bg-surface-3 ring-1 ring-white/10 transition-transform duration-310 ease-in-out group-hover:scale-105">
            <Image src="/memoji.png" alt="" width={64} height={64} className="size-8" priority />
          </span>
          <span className="hidden text-[14px] font-semibold tracking-tight min-[400px]:inline">
            xKotelek
          </span>
        </Link>

        <span aria-hidden="true" className="mx-1 h-5 w-px bg-line-strong" />

        <ul className="flex items-center" onMouseLeave={() => setHovered(null)}>
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onMouseEnter={() => setHovered(link.href)}
                  className={`relative block rounded-full px-3.5 py-1.5 text-[14px] transition-colors duration-125 sm:px-4 ${
                    active ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {hovered === link.href && !active && (
                    <motion.span
                      layoutId="nav-hover"
                      className="absolute inset-0 rounded-full bg-white/[0.05]"
                      transition={INDICATOR_TRANSITION}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  )}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-accent/[0.16] shadow-[inset_0_0_0_1px_rgb(164_107_255/0.35),0_0_22px_-6px_rgb(164_107_255/0.65)]"
                      transition={INDICATOR_TRANSITION}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
          style={{ scaleX: scrollYProgress, originX: 0 }}
        />
      </nav>
    </motion.header>
  );
}
