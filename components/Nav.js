"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useIntroReady } from "@/components/motion/useReveal";
import { INDICATOR_TRANSITION } from "@/lib/motion";

const SWITCH = {
  en: { code: "PL", lang: "pl", label: "PL, przejdź do polskiej wersji strony" },
  pl: { code: "EN", lang: "en", label: "EN, switch to the English version" },
};

const COPY = {
  en: { main: "Main", home: "xKotelek, home" },
  pl: { main: "Główna nawigacja", home: "xKotelek, strona główna" },
};

const SWITCH_CLASS =
  "shrink-0 rounded-full px-1.5 py-1.5 font-mono text-[12px] tracking-[0.06em] text-subtle transition-colors duration-125 hover:bg-white/[0.05] hover:text-fg min-[390px]:px-2 sm:px-2.5";

let mountedOnce = false;

function publicPath(pathname) {
  if (pathname === "/en") return "/";
  return pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
}

function isActive(pathname, href, home) {
  return home ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

function SwitchLink({ href, other }) {
  const router = useRouter();
  const warm = () => router.prefetch(href);
  return (
    <Link
      href={href}
      prefetch={false}
      hrefLang={other.lang}
      lang={other.lang}
      aria-label={other.label}
      onMouseEnter={warm}
      onFocus={warm}
      onTouchStart={warm}
      className={SWITCH_CLASS}
    >
      {other.code}
    </Link>
  );
}

function SwitchWithProject({ href, other }) {
  const project = useSearchParams().get("project");
  return <SwitchLink href={project ? `${href}?project=${encodeURIComponent(project)}` : href} other={other} />;
}

export default function Nav({
  lang = "en",
  memoji = "/memoji.png",
  links = [],
  home = { en: "/", pl: "/pl" },
  projects = { en: "/projects", pl: "/pl/projekty" },
  counterparts = {},
  warm = [],
}) {
  const pathname = publicPath(usePathname() ?? "/");
  const router = useRouter();
  const ready = useIntroReady();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [hidden, setHidden] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [entering] = useState(() => !mountedOnce);
  const progressRef = useRef(null);
  const hiddenRef = useRef(false);
  const copy = COPY[lang];
  const other = SWITCH[lang];
  const switchHref = counterparts[pathname] ?? home[other.lang];
  const keepProject = pathname === projects[lang];

  useEffect(() => {
    mountedOnce = true;
  }, []);

  useEffect(() => {
    hiddenRef.current = hidden;
  }, [hidden]);

  useEffect(() => {
    const bar = progressRef.current;
    const native = CSS.supports?.("animation-timeline: scroll()");
    const root = document.documentElement;
    let max = 0;
    let last = window.scrollY;
    let atTop = null;
    let frame = 0;
    const measure = () => {
      max = root.scrollHeight - window.innerHeight;
    };
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (atTop !== y <= 12) {
        atTop = y <= 12;
        setScrolled(!atTop);
      }
      if (!native && bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max).toFixed(4) : 0})`;
      if (Math.abs(y - last) < 6) return;
      const next = y > last && y > 160;
      last = y;
      if (next !== hiddenRef.current) setHidden(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = native
      ? null
      : new ResizeObserver(() => {
          measure();
          onScroll();
        });
    if (resize) {
      measure();
      resize.observe(root);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => setHidden(false), [pathname]);

  useEffect(() => {
    if (!ready || navigator.connection?.saveData) return;
    const run = () => warm.forEach((href) => router.prefetch(href));
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(run, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(run, 1200);
    return () => clearTimeout(t);
  }, [ready, warm, router]);

  return (
    <header
      className="site-header pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-2.5 pt-3 sm:px-3 sm:pt-5"
      data-hidden={hidden && !focusWithin}
      onFocus={() => setFocusWithin(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocusWithin(false)}
    >
      <nav
        aria-label={copy.main}
        data-scrolled={scrolled}
        className={`site-nav${entering ? " enter" : ""} pointer-events-auto relative flex max-w-full items-center gap-0.5 overflow-hidden rounded-full p-1 sm:gap-1 sm:p-1.5`}
        style={{ "--d": "30ms" }}
      >
        <Link
          href={home[lang]}
          aria-label={copy.home}
          className="group flex shrink-0 items-center gap-2.5 rounded-full p-0.5 sm:pr-3"
        >
          <span className="relative grid size-8 place-items-center overflow-hidden rounded-full bg-surface-3 ring-1 ring-white/10 transition-transform duration-310 ease-in-out group-hover:scale-105">
            <Image src={memoji} alt="" width={64} height={64} className="size-8" priority />
          </span>
          <span className="hidden text-[14px] font-semibold tracking-tight sm:inline">xKotelek</span>
        </Link>

        <span aria-hidden="true" className="mx-0.5 h-5 w-px shrink-0 bg-line-strong sm:mx-1" />

        <ul className="flex items-center gap-1 sm:gap-2.5 md:gap-3" onMouseLeave={() => setHovered(null)}>
          {links.map((link) => {
            const active = isActive(pathname, link.href, link.href === home[lang]);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onMouseEnter={() => setHovered(link.href)}
                  className={`relative block whitespace-nowrap rounded-full px-[7px] py-1.5 text-[12.5px] transition-colors duration-125 min-[390px]:px-2 min-[390px]:text-[13px] sm:px-3.5 sm:text-[14px] ${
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

        <span aria-hidden="true" className="mx-0.5 h-5 w-px shrink-0 bg-line-strong sm:mx-1" />

        {keepProject ? (
          <Suspense fallback={<SwitchLink href={switchHref} other={other} />}>
            <SwitchWithProject href={switchHref} other={other} />
          </Suspense>
        ) : (
          <SwitchLink href={switchHref} other={other} />
        )}

        <span
          ref={progressRef}
          aria-hidden="true"
          className="nav-progress pointer-events-none absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
        />
      </nav>
    </header>
  );
}
