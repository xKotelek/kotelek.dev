"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Analytics } from "@vercel/analytics/next";
import { EASE_IN_OUT } from "@/lib/motion";

const STORAGE_KEY = "xk-consent";
const OPEN_EVENT = "xk:consent-open";
const READY_EVENT = "xk:ready";
const INTRO_DELAY = 700;

let hydrated = false;
let wasOpen = false;

const COPY = {
  en: {
    region: "Analytics consent",
    eyebrow: "Analytics",
    text: "Can I count page views with Vercel Web Analytics?",
    more: "No cookies, no personal data, and it only loads if you accept.",
    privacy: "Privacy policy",
    privacyHref: "/privacy",
    accept: "Accept",
    decline: "Decline",
    settings: "Privacy settings",
  },
  pl: {
    region: "Zgoda na analitykę",
    eyebrow: "Analityka",
    text: "Czy mogę liczyć wyświetlenia przez Vercel Web Analytics?",
    more: "Bez plików cookie i danych osobowych, włącza się tylko po zgodzie.",
    privacy: "Polityka prywatności",
    privacyHref: "/pl/prywatnosc",
    accept: "Akceptuję",
    decline: "Odrzucam",
    settings: "Ustawienia prywatności",
  },
};

function readChoice() {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function writeChoice(value) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {}
}

function signalReady() {
  requestAnimationFrame(() => requestAnimationFrame(() => document.dispatchEvent(new Event(READY_EVENT))));
}

const beforeSend = (event) => (readChoice() === "granted" ? event : null);

export function PrivacySettingsButton({ className, lang = "en" }) {
  return (
    <button type="button" className={className} onClick={() => document.dispatchEvent(new Event(OPEN_EVENT))}>
      {COPY[lang].settings}
    </button>
  );
}

export default function CookieConsent({ lang = "en" }) {
  const [resume] = useState(() => hydrated && wasOpen && readChoice() === null);
  const [choice, setChoice] = useState(() => (hydrated ? readChoice() : undefined));
  const [open, setOpen] = useState(resume);
  const [stage, setStage] = useState(resume ? "under" : "shown");
  const reduce = useReducedMotion();
  const copy = COPY[lang] ?? COPY.en;

  useEffect(() => {
    hydrated = true;
    setChoice(readChoice());
    const reopen = () => {
      setStage("shown");
      setOpen(true);
    };
    document.addEventListener(OPEN_EVENT, reopen);
    return () => document.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  useEffect(() => {
    if (choice === undefined) return;
    if (choice !== null) {
      signalReady();
      return;
    }
    if (resume) {
      signalReady();
      return;
    }
    let timer;
    const intro = document.documentElement.getAttribute("data-intro");
    if (intro !== "play") {
      timer = setTimeout(() => setOpen(true), intro ? INTRO_DELAY : 0);
      signalReady();
      return () => clearTimeout(timer);
    }
    setStage("under");
    setOpen(true);
    signalReady();
    const onIntro = () => {
      setStage("hidden");
      timer = setTimeout(() => setStage("shown"), INTRO_DELAY);
    };
    document.addEventListener("xk:intro", onIntro, { once: true });
    return () => {
      document.removeEventListener("xk:intro", onIntro);
      clearTimeout(timer);
    };
  }, [choice, resume]);

  useEffect(() => {
    wasOpen = open;
  }, [open]);

  const decide = (value) => {
    writeChoice(value);
    setChoice(value);
    setOpen(false);
  };

  const hidden = reduce ? { opacity: 0 } : { opacity: 0, y: 16 };
  const shown = reduce ? { opacity: 1 } : { opacity: 1, y: 0 };

  return (
    <>
      {choice === "granted" && <Analytics beforeSend={beforeSend} />}
      <AnimatePresence>
        {open && (
          <motion.div
            key="consent"
            role="region"
            aria-label={copy.region}
            aria-describedby="xk-consent-text xk-consent-more"
            initial={stage === "under" ? false : hidden}
            animate={stage === "hidden" ? hidden : shown}
            exit={
              reduce
                ? { opacity: 0, transition: { duration: 0.18, ease: EASE_IN_OUT } }
                : { opacity: 0, y: 12, transition: { duration: 0.2, ease: EASE_IN_OUT } }
            }
            transition={stage === "hidden" ? { duration: 0 } : { duration: 0.3, ease: EASE_IN_OUT }}
            className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] right-[max(0.75rem,env(safe-area-inset-right))] z-[90] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:left-[max(1.5rem,env(safe-area-inset-left))] sm:right-auto sm:w-[22rem]"
          >
            <div className="panel rounded-[20px] bg-surface-2 p-4 sm:rounded-[24px] sm:p-5 shadow-[0_24px_48px_-16px_rgb(0_0_0/0.8)] ring-1 ring-line-strong">
              <p className="eyebrow text-muted max-sm:hidden">
                <span aria-hidden="true" className="eyebrow-line" />
                {copy.eyebrow}
              </p>
              <p id="xk-consent-text" className="text-sm leading-relaxed text-fg sm:mt-3">
                {copy.text}
              </p>
              <p id="xk-consent-more" className="mt-1.5 text-[13px] leading-relaxed text-muted">
                {copy.more}{" "}
                <Link
                  href={copy.privacyHref}
                  prefetch={false}
                  className="text-fg underline decoration-white/30 underline-offset-[3px] transition-colors hover:decoration-white/80"
                >
                  {copy.privacy}
                </Link>
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4">
                <button type="button" onClick={() => decide("granted")} className="btn btn-secondary btn-sm">
                  {copy.accept}
                </button>
                <button type="button" onClick={() => decide("denied")} className="btn btn-secondary btn-sm">
                  {copy.decline}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
