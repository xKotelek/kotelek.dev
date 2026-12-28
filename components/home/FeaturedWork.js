import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import ProjectDialogProvider from "@/components/projects/ProjectDialog";
import ProjectCard from "@/components/projects/ProjectCard";
import { caseStudyPath } from "@/lib/case-studies";

const FEATURED = ["quickshop", "quickpay", "solidlayer", "kampery"];

const COPY = {
  en: {
    eyebrow: "Selected work",
    title: "Products and websites I've built.",
    description:
      "Two Stripe platforms of my own for Minecraft and Discord communities, plus websites for a 3D printing studio and a camper rental company.",
    all: "All projects",
    allHref: "/projects",
  },
  pl: {
    eyebrow: "Wybrane projekty",
    title: "Moje produkty i strony dla klientów.",
    description:
      "Dwie własne platformy z płatnościami Stripe dla społeczności Minecrafta i Discorda oraz strony dla pracowni druku 3D i wypożyczalni kamperów.",
    all: "Wszystkie projekty",
    allHref: "/pl/projekty",
  },
};

function MoreLinks({ lang }) {
  const link = "link-underline text-fg/90 transition-colors hover:text-fg";
  if (lang === "pl") {
    return (
      <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-muted sm:text-base">
        Przeczytaj, jak powstała{" "}
        <Link href={caseStudyPath("solidlayer", "pl")} className={link}>
          strona SolidLayer dla pracowni druku 3D
        </Link>{" "}
        i{" "}
        <Link href={caseStudyPath("kampery", "pl")} className={link}>
          strona Kampery J&amp;J dla wypożyczalni kamperów
        </Link>
        , albo zobacz{" "}
        <Link href={COPY.pl.allHref} className={link}>
          wszystkie projekty
        </Link>
        , w tym mbio, platformę katalogów produktów działającą na trzech stronach oraz aplikacje na iPhone&apos;a i
        Androida. Moje platformy działają pod adresami{" "}
        <a href="https://quickshop.kotelek.dev" className={link}>
          quickshop.kotelek.dev
        </a>{" "}
        i{" "}
        <a href="https://quickpay.kotelek.dev" className={link}>
          quickpay.kotelek.dev
        </a>
        .
      </p>
    );
  }
  return (
    <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-muted sm:text-base">
      Read how I built the{" "}
      <Link href={caseStudyPath("solidlayer", "en")} className={link}>
        SolidLayer website for a 3D printing studio
      </Link>{" "}
      and the{" "}
      <Link href={caseStudyPath("kampery", "en")} className={link}>
        Kampery J&amp;J camper rental website
      </Link>
      , or browse{" "}
      <Link href={COPY.en.allHref} className={link}>
        all projects
      </Link>
      , including mbio, a product catalog platform behind three sites, and its iPhone and Android apps. My own platforms are live at{" "}
      <a href="https://quickshop.kotelek.dev" className={link}>
        quickshop.kotelek.dev
      </a>{" "}
      and{" "}
      <a href="https://quickpay.kotelek.dev" className={link}>
        quickpay.kotelek.dev
      </a>
      .
    </p>
  );
}

export default function FeaturedWork({ lang = "en" }) {
  const t = COPY[lang];

  return (
    <section aria-labelledby="work-title" className="page-container py-20 sm:py-28" data-cursor-glow>
      <SectionHeader
        id="work-title"
        index="01"
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        action={
          <Link href={t.allHref} className="btn btn-secondary group">
            {t.all}
            <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
          </Link>
        }
      />
      <ProjectDialogProvider lang={lang}>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {FEATURED.map((slug, i) => (
            <Reveal key={slug} y={40} scale={0.96} delay={(i % 2) * 0.06}>
              <ProjectCard slug={slug} lang={lang} />
            </Reveal>
          ))}
        </div>
      </ProjectDialogProvider>
      <Reveal>
        <MoreLinks lang={lang} />
      </Reveal>
    </section>
  );
}
