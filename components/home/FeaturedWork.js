import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import ProjectDialogProvider from "@/components/projects/ProjectDialog";
import ProjectCard from "@/components/projects/ProjectCard";
import WorkCard from "@/components/home/WorkCard";

const FEATURED = ["quickshop", "quickpay", "solidlayer", "kampery"];

const COPY = {
  en: {
    eyebrow: "Selected work",
    title: "Products and websites I've built.",
    description:
      "Two Stripe platforms of my own for Minecraft and Discord communities, plus websites for a 3D printing studio and a camper rental company.",
    all: "All projects",
  },
  pl: {
    eyebrow: "Wybrane projekty",
    title: "Moje produkty i strony dla klientów.",
    description:
      "Dwie własne platformy z płatnościami Stripe dla społeczności Minecrafta i Discorda oraz strony dla pracowni druku 3D i wypożyczalni kamperów.",
    all: "Wszystkie projekty",
    cards: {
      quickshop: {
        href: "/projects/quickshop",
        hrefLang: "en",
        description:
          "Mój kreator sklepów dla serwerów Minecraft. Gracze kupują rangi i przedmioty, a pieniądze trafiają prosto na konto Stripe właściciela.",
        alt: "Strona główna quickshop z podglądem sklepu",
      },
      quickpay: {
        href: "/projects/quickpay",
        hrefLang: "en",
        description:
          "Moja bramka płatności dla serwerów Discord i stron internetowych. Sprzedawca podłącza własne konto Stripe, a zakupy są dostarczane automatycznie.",
        alt: "Strona główna quickpay z podglądem sklepu na Discordzie",
      },
      solidlayer: {
        href: "/pl/projekty/solidlayer",
        description:
          "Strona dla pracowni projektowania i druku 3D: interaktywny model 3D, katalog gotowych projektów i przesyłanie plików STL, STEP, 3MF i OBJ.",
        alt: "Strona główna SolidLayer z interaktywnym modelem 3D łódki",
      },
      kampery: {
        href: "/pl/projekty/kampery",
        description:
          "Strona wypożyczalni kamperów: trzy kampery, ceny w niskim i wysokim sezonie, galeria zdjęć i szybki kontakt przez telefon lub e-mail.",
        alt: "Strona główna Kampery J&J ze zdjęciem kampera",
      },
    },
  },
};

function MoreLinks({ lang }) {
  const link = "link-underline text-fg/90 transition-colors hover:text-fg";
  if (lang === "pl") {
    return (
      <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-muted sm:text-base">
        Przeczytaj, jak powstała{" "}
        <Link href="/pl/projekty/solidlayer" className={link}>
          strona SolidLayer dla pracowni druku 3D
        </Link>{" "}
        i{" "}
        <Link href="/pl/projekty/kampery" className={link}>
          strona Kampery J&amp;J dla wypożyczalni kamperów
        </Link>
        , albo zobacz{" "}
        <Link href="/projects" className={link}>
          wszystkie projekty
        </Link>
        , w tym mbio, platformę katalogów produktów działającą na trzech stronach oraz aplikacje na iPhone&apos;a i
        Androida.
      </p>
    );
  }
  return (
    <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-muted sm:text-base">
      Read how I built the{" "}
      <Link href="/projects/solidlayer" className={link}>
        SolidLayer website for a 3D printing studio
      </Link>{" "}
      and the{" "}
      <Link href="/projects/kampery" className={link}>
        Kampery J&amp;J camper rental website
      </Link>
      , or browse{" "}
      <Link href="/projects" className={link}>
        all projects
      </Link>
      , including mbio, a product catalog platform behind three sites, and its iPhone and Android apps.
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
          <Link href="/projects" className="btn btn-secondary group">
            {t.all}
            <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
          </Link>
        }
      />
      {lang === "pl" ? (
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {FEATURED.map((slug, i) => (
            <Reveal key={slug} y={40} delay={(i % 2) * 0.06}>
              <WorkCard slug={slug} {...t.cards[slug]} />
            </Reveal>
          ))}
        </div>
      ) : (
        <ProjectDialogProvider>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {FEATURED.map((slug, i) => (
              <Reveal key={slug} y={40} delay={(i % 2) * 0.06}>
                <ProjectCard slug={slug} />
              </Reveal>
            ))}
          </div>
        </ProjectDialogProvider>
      )}
      <Reveal>
        <MoreLinks lang={lang} />
      </Reveal>
    </section>
  );
}
