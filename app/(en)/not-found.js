import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Page not found",
  description: "This page does not exist or has moved. Go back to the home page, browse the projects or get in touch.",
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
};

export default function NotFound({ withPolish = false }) {
  return (
    <section className="relative isolate flex min-h-[80dvh] items-center overflow-hidden pb-16 pt-32">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="bg-glow-top pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]" />
      <div className="page-container flex flex-col items-center text-center">
        <p className="eyebrow enter" style={{ "--d": "40ms" }}>
          <span className="eyebrow-line" aria-hidden="true" />
          Error 404
        </p>
        <h1 className="text-display mt-5 pb-2">
          <span className="line-mask">
            <span className="text-gradient" style={{ "--d": "90ms" }}>
              Lost in space.
            </span>
          </span>
        </h1>
        <p className="text-lead enter mt-5 max-w-md" style={{ "--d": "150ms" }}>
          This page doesn&apos;t exist or has moved. Let&apos;s get you back on track.
        </p>
        <div className="enter mt-9 flex flex-wrap justify-center gap-3" style={{ "--d": "210ms" }}>
          <Link href="/" className="btn btn-primary group">
            <ArrowLeft className="size-4 transition-transform duration-190 group-hover:-translate-x-0.5" aria-hidden="true" />
            Back home
          </Link>
          <Link href="/projects" className="btn btn-secondary">
            See projects
          </Link>
          <Link href="/contact" className="btn btn-secondary">
            Contact
          </Link>
        </div>
        {withPolish && (
          <p lang="pl" className="enter mt-10 text-sm text-subtle" style={{ "--d": "260ms" }}>
            Tej strony nie ma.{" "}
            <a href="/pl" hrefLang="pl" className="link-underline text-muted transition-colors hover:text-fg">
              Wróć na stronę główną
            </a>{" "}
            albo{" "}
            <a href="/pl/kontakt" hrefLang="pl" className="link-underline text-muted transition-colors hover:text-fg">
              napisz do mnie
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
}
