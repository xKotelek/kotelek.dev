"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const COPY = {
  en: {
    eyebrow: "Error 404",
    heading: "Lost in space.",
    lead: "This page doesn't exist or has moved. Let's get you back on track.",
    home: { href: "/", label: "Back home" },
    projects: { href: "/projects", label: "See projects" },
    contact: { href: "/contact", label: "Contact" },
  },
  pl: {
    eyebrow: "Błąd 404",
    heading: "Zgubiona w kosmosie.",
    lead: "Ta strona nie istnieje albo zmieniła adres. Wróćmy na właściwą ścieżkę.",
    home: { href: "/pl", label: "Strona główna" },
    projects: { href: "/pl/projekty", label: "Zobacz projekty" },
    contact: { href: "/pl/kontakt", label: "Kontakt" },
  },
};

export default function NotFoundView({ lang, withPolish = false }) {
  const params = useParams();
  const locale = (lang ?? params?.lang) === "pl" ? "pl" : "en";
  const copy = COPY[locale];
  return (
    <section className="relative isolate flex min-h-[80dvh] items-center overflow-hidden pb-16 pt-32">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="bg-glow-top pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]" />
      <div className="page-container flex flex-col items-center text-center">
        <p className="eyebrow enter" style={{ "--d": "40ms" }}>
          <span className="eyebrow-line" aria-hidden="true" />
          {copy.eyebrow}
        </p>
        <h1 className="text-display mt-5 pb-2">
          <span className="line-mask">
            <span className="text-gradient" style={{ "--d": "90ms" }}>
              {copy.heading}
            </span>
          </span>
        </h1>
        <p className="text-lead enter mt-5 max-w-md" style={{ "--d": "150ms" }}>
          {copy.lead}
        </p>
        <div className="enter mt-9 flex flex-wrap justify-center gap-3" style={{ "--d": "210ms" }}>
          <Link href={copy.home.href} className="btn btn-primary group">
            <ArrowLeft className="size-4 transition-transform duration-190 group-hover:-translate-x-0.5" aria-hidden="true" />
            {copy.home.label}
          </Link>
          <Link href={copy.projects.href} className="btn btn-secondary">
            {copy.projects.label}
          </Link>
          <Link href={copy.contact.href} className="btn btn-secondary">
            {copy.contact.label}
          </Link>
        </div>
        {withPolish && locale === "en" && (
          <p lang="pl" className="enter mt-10 text-sm text-subtle" style={{ "--d": "260ms" }}>
            Tej strony nie ma.{" "}
            <Link href="/pl" hrefLang="pl" className="link-underline text-muted transition-colors hover:text-fg">
              Wróć na stronę główną
            </Link>{" "}
            albo{" "}
            <Link href="/pl/kontakt" hrefLang="pl" className="link-underline text-muted transition-colors hover:text-fg">
              napisz do mnie
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}
