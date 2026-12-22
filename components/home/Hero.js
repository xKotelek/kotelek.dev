import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SkillsOrbit from "@/components/SkillsOrbit";
import SocialIcon from "@/components/SocialIcon";
import LoopGate from "@/components/motion/LoopGate";
import Magnetic from "@/components/motion/Magnetic";
import Parallax from "@/components/motion/Parallax";
import { SOCIALS } from "@/lib/site";

const COPY = {
  en: {
    status: "Open to new projects",
    role: "Frontend & Backend Developer",
    lead: "I build websites for businesses, web applications, online stores and Stripe payments with Next.js and React, from the interface to the API, database and checkout.",
    projects: "View projects",
    projectsHref: "/projects",
    contact: "Get in touch",
    contactHref: "/contact",
    socials: "Social links",
  },
  pl: {
    status: "Przyjmuję nowe projekty",
    role: "Programista frontend i backend",
    lead: "Jako programista freelancer tworzę w Next.js i React strony internetowe dla firm, aplikacje webowe, sklepy internetowe i płatności Stripe, od interfejsu po API i bazę danych.",
    projects: "Zobacz projekty",
    projectsHref: "/pl/projekty",
    contact: "Napisz do mnie",
    contactHref: "/pl/kontakt",
    socials: "Moje profile",
  },
};

export default function Hero({ lang = "en" }) {
  const t = COPY[lang];

  return (
    <section className="relative isolate overflow-hidden pb-14 pt-24 sm:pb-24 sm:pt-40 lg:pt-44" data-cursor-glow>
      <LoopGate />
      <div aria-hidden="true" className="bg-grid hero-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-backdrop pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]">
        <div className="bg-glow-top hero-glow absolute inset-0" />
        <div className="hero-aurora" />
      </div>

      <div className="page-container grid items-center gap-2 sm:gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        <Parallax distance={70} fade className="flex flex-col items-start">
          <Link href={t.contactHref} className="status-pill enter group" style={{ "--d": "50ms" }}>
            <span className="status-dot" aria-hidden="true" />
            {t.status}
            <ArrowRight className="btn-arrow size-3.5" aria-hidden="true" />
          </Link>

          <h1 className="mt-7">
            <span className="line-mask pb-2">
              <span className="text-display text-gradient" style={{ "--d": "90ms" }}>
                <span className="text-accent-gradient">x</span>Kotelek
              </span>
            </span>
            <span className="sr-only">, </span>
            <span className="line-mask mt-2">
              <span
                className="text-[clamp(1.5rem,3.4vw,2.5rem)] font-medium leading-tight tracking-[-0.035em] text-muted"
                style={{ "--d": "160ms" }}
              >
                {t.role}
              </span>
            </span>
          </h1>

          <p className="text-lead enter mt-6 max-w-[34rem]" style={{ "--d": "225ms" }}>
            {t.lead}
          </p>

          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={{ "--d": "290ms" }}>
            <Magnetic>
              <Link href={t.projectsHref} className="btn btn-primary btn-lg btn-shine">
                {t.projects}
                <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href={t.contactHref} className="btn btn-secondary btn-lg">
                {t.contact}
              </Link>
            </Magnetic>
          </div>

          <ul className="enter mt-10 flex items-center gap-2" style={{ "--d": "350ms" }} aria-label={t.socials}>
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="icon-btn"
                >
                  <SocialIcon name={social.icon} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </Parallax>

        <Parallax distance={30} className="order-first flex justify-center lg:order-none lg:justify-end">
          <div className="enter enter-zoom" style={{ "--d": "190ms" }}>
            <SkillsOrbit lang={lang} />
          </div>
        </Parallax>
      </div>
    </section>
  );
}
