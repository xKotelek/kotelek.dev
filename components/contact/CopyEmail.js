"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { EASE } from "@/lib/motion";

const COPY = {
  en: { copy: "Copy email address", copied: "Email address copied", announce: "Email address copied to clipboard" },
  pl: { copy: "Skopiuj adres e-mail", copied: "Adres e-mail skopiowany", announce: "Adres e-mail skopiowany do schowka" },
};

export default function CopyEmail({ email, lang = "en" }) {
  const t = COPY[lang] ?? COPY.en;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={`mailto:${email}`}
        className="text-[19px] font-medium tracking-tight text-fg underline decoration-white/15 underline-offset-[6px] transition-colors hover:decoration-accent"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="icon-btn size-9"
        aria-label={copied ? t.copied : t.copy}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "done" : "copy"}
            initial={{ opacity: 0, scale: 0.6, filter: "blur(3px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
            exit={{ opacity: 0, scale: 0.6, filter: ["blur(0px)", "blur(3px)"] }}
            transition={{ duration: 0.11, ease: EASE }}
            className={copied ? "text-success" : ""}
          >
            {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          </motion.span>
        </AnimatePresence>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? t.announce : ""}
      </span>
    </div>
  );
}
