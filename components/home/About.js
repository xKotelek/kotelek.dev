import Image from "next/image";
import Reveal from "@/components/Reveal";
import TechChip from "@/components/TechChip";
import CountUp from "@/components/motion/CountUp";
import DrawLine from "@/components/motion/DrawLine";
import MaskText from "@/components/motion/MaskText";
import Spotlight from "@/components/motion/Spotlight";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { STACK_GROUPS } from "@/lib/tech";
import { asset } from "@/lib/asset";
import { PRODUCT_COUNT, PROJECTS } from "@/lib/projects";

const COPY = {
  en: {
    eyebrow: "About",
    title: ["One developer,", "the whole stack."],
    body: [
      "I'm xKotelek, a freelance frontend and backend developer. I like owning a product from the first sketch to production: on the frontend, fast and accessible interfaces with attention to motion and detail; on the backend, APIs, databases and payment flows that hold up when real money is involved.",
      "Besides my own products, I build websites and mobile apps for clients, from a 3D printing studio and a camper rental company to a product catalog platform with iPhone and Android apps on the App Store and Google Play.",
      "Most of my work runs on Next.js and React with Tailwind CSS, PostgreSQL with Prisma, and Stripe for payments.",
    ],
    memoji: "xKotelek's memoji",
    role: "Frontend & Backend Developer",
    groups: {
      Frontend: { title: "Frontend", note: "Interfaces and the web platform" },
      "Backend & data": { title: "Backend & data", note: "APIs, databases and payments" },
      Mobile: { title: "Mobile", note: "Apple and Android platforms" },
    },
    listLabel: (title) => `${title} technologies`,
    statsLabel: "Portfolio in numbers",
    stats: ["Products of my own", "Client websites", "Native apps for iOS and Android"],
    statsNote: "Selected work. Some client projects are not public.",
  },
  pl: {
    eyebrow: "O mnie",
    title: ["Jeden programista,", "cały stack."],
    body: [
      "Jestem xKotelek, programista frontend i backend pracujący jako freelancer. Lubię prowadzić projekt od pierwszego szkicu aż po wdrożenie: na frontendzie szybkie i dostępne interfejsy z dopracowaną animacją i detalami, na backendzie API, bazy danych i płatności, które działają niezawodnie, gdy w grę wchodzą prawdziwe pieniądze.",
      "Poza własnymi produktami tworzę strony internetowe i aplikacje mobilne dla klientów: od pracowni druku 3D i wypożyczalni kamperów po platformę katalogów produktów z aplikacjami na iPhone'a i Androida w App Store i Google Play.",
      "Na co dzień pracuję w Next.js i React z Tailwind CSS, korzystam z PostgreSQL i Prisma, a płatności obsługuję przez Stripe.",
    ],
    memoji: "Memoji xKotelka",
    role: "Programista frontend i backend",
    groups: {
      Frontend: { title: "Frontend", note: "Interfejsy i technologie webowe" },
      "Backend & data": { title: "Backend i dane", note: "API, bazy danych i płatności" },
      Mobile: { title: "Aplikacje mobilne", note: "iOS i Android" },
    },
    listLabel: (title) => `Technologie: ${title}`,
    statsLabel: "Portfolio w liczbach",
    stats: ["Własne produkty", "Strony dla klientów", "Natywne aplikacje na iOS i Androida"],
    statsNote: "To wybrane projekty. Część prac dla klientów nie jest publiczna.",
  },
};

const CLIENT_SITES = PROJECTS.filter((p) => p.kind === "client" && p.platform !== "mobile").length;
const NATIVE_APPS = 3;
const STATS = [
  { value: PRODUCT_COUNT, plus: true },
  { value: CLIENT_SITES, plus: true },
  { value: NATIVE_APPS, plus: false },
];

export default function About({ lang = "en" }) {
  const t = COPY[lang];

  return (
    <section aria-labelledby="about-title" className="page-container py-20 sm:py-28">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-index">03</span>
              <DrawLine />
              {t.eyebrow}
            </p>
          </Reveal>
          <h2 id="about-title" className="text-heading mt-4 pb-1">
            <MaskText text={t.title[0]} className="block" wordClassName="text-gradient" />
            <MaskText text={t.title[1]} className="block" wordClassName="text-gradient" delay={0.07} />
          </h2>
          <Reveal delay={0.05} className="mt-6 space-y-4 text-[17px] leading-[1.75] text-muted">
            {t.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          <Reveal delay={0.09} className="mt-8 flex items-center gap-4">
            <Image
              src={asset("/memoji.png")}
              alt={t.memoji}
              width={112}
              height={112}
              className="size-14 rounded-full bg-surface-3 ring-1 ring-white/10"
            />
            <div className="leading-tight">
              <p className="font-semibold tracking-tight">xKotelek</p>
              <p className="text-sm text-subtle">{t.role}</p>
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col">
          {STACK_GROUPS.map((group, i) => {
            const label = t.groups[group.title] ?? group;
            return (
              <Reveal
                key={group.title}
                delay={i * 0.05}
                className="grid gap-4 border-t border-line py-7 first:border-t-0 first:pt-0 sm:grid-cols-[180px_1fr] sm:gap-8 lg:first:pt-2"
              >
                <div>
                  <h3 className="text-[15px] font-medium">{label.title}</h3>
                  <p className="mt-1 text-sm text-subtle">{label.note}</p>
                </div>
                <Stagger
                  as="ul"
                  delay={0.06 + i * 0.05}
                  className="flex flex-wrap gap-2"
                  aria-label={t.listLabel(label.title)}
                >
                  {group.items.map((id) => (
                    <StaggerItem as="li" key={id}>
                      <TechChip id={id} interactive />
                    </StaggerItem>
                  ))}
                </Stagger>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Spotlight className="mt-16 sm:mt-20">
        <Stagger
          as="ul"
          stagger={0.06}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4"
          aria-label={t.statsLabel}
        >
          {STATS.map((stat, i) => (
            <StaggerItem
              as="li"
              key={t.stats[i]}
              className={`panel spot flex flex-col p-5 sm:p-6 ${i === STATS.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}
              data-spot=""
            >
              <span className="text-gradient block text-[2.5rem] font-semibold leading-none tracking-[-0.045em] sm:text-5xl">
                <CountUp value={stat.value} amount={0.3} delay={0.1 + i * 0.06} />
                {stat.plus && "+"}
              </span>
              <span className="mt-3 text-sm leading-snug text-muted">{t.stats[i]}</span>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal delay={0.15}>
          <p className="mt-4 text-[13px] text-subtle">{t.statsNote}</p>
        </Reveal>
      </Spotlight>
    </section>
  );
}
