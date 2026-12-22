import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/services/Breadcrumbs";

export default function ServiceHero({ crumbs, crumbLabel, eyebrow, heading, lead, actions = [] }) {
  return (
    <section className="relative isolate overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-44">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="bg-glow-top pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]" />
      <div className="page-container">
        <Breadcrumbs items={crumbs} label={crumbLabel} />
        <p className="eyebrow enter mt-8" style={{ "--d": "50ms" }}>
          <span className="eyebrow-line" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="text-title mt-5 max-w-4xl pb-2">
          {heading.map((line, i) => (
            <span key={line}>
              {i > 0 && " "}
              <span className="line-mask">
                <span className="text-gradient" style={{ "--d": `${100 + i * 50}ms` }}>
                  {line}
                </span>
              </span>
            </span>
          ))}
        </h1>
        <p className="text-lead enter mt-6 max-w-2xl" style={{ "--d": "160ms" }}>
          {lead}
        </p>
        {actions.length > 0 && (
          <div className="enter mt-9 flex flex-wrap gap-3" style={{ "--d": "225ms" }}>
            {actions.map((action) =>
              action.primary ? (
                <Link key={action.href} href={action.href} className="btn btn-primary group">
                  {action.label}
                  <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
                </Link>
              ) : (
                <a key={action.href} href={action.href} className="btn btn-secondary">
                  {action.label}
                </a>
              ),
            )}
          </div>
        )}
      </div>
    </section>
  );
}
