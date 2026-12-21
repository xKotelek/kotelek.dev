import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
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
        </div>
      </div>
    </section>
  );
}
