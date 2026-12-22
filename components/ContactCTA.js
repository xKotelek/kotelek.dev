import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import DrawLine from "@/components/motion/DrawLine";
import LoopGate from "@/components/motion/LoopGate";
import Magnetic from "@/components/motion/Magnetic";
import MaskText from "@/components/motion/MaskText";
import Spotlight from "@/components/motion/Spotlight";
import { SITE } from "@/lib/site";

const COPY = {
  en: {
    eyebrow: "Contact",
    title: "Have a project in mind?",
    lead: "Tell me what you're building, and I'll get back to you by email.",
    cta: "Start a conversation",
    href: "/contact",
  },
  pl: {
    eyebrow: "Kontakt",
    title: "Masz pomysł na projekt?",
    lead: "Napisz, co chcesz zbudować, a odpowiem ci e-mailem.",
    cta: "Napisz do mnie",
    href: "/pl/kontakt",
  },
};

export default function ContactCTA({ lang = "en" }) {
  const t = COPY[lang] ?? COPY.en;

  return (
    <section className="page-container pb-24 pt-8 sm:pb-32">
      <LoopGate />
      <Reveal scale={0.97} y={28}>
        <Spotlight
          className="panel spot relative isolate overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-24"
          data-spot=""
        >
          <div
            aria-hidden="true"
            className="cta-glow pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_50%_120%,rgb(139_77_255/0.22),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[15%] top-0 -z-10 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
          />
          <span aria-hidden="true" className="beam-line inset-x-[15%]" />
          <p className="eyebrow justify-center">
            <DrawLine delay={0.19} />
            {t.eyebrow}
          </p>
          <MaskText
            as="h2"
            text={t.title}
            delay={0.12}
            className="text-heading mx-auto mt-5 max-w-2xl pb-1"
            wordClassName="text-gradient"
          />
          <p className="text-lead mx-auto mt-4 max-w-lg">{t.lead}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <Link href={t.href} className="btn btn-primary btn-lg btn-shine">
                {t.cta}
                <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${SITE.email}`} className="btn btn-secondary btn-lg">
                {SITE.email}
              </a>
            </Magnetic>
          </div>
        </Spotlight>
      </Reveal>
    </section>
  );
}
