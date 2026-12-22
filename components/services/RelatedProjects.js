import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { caseStudyPath, hasCaseStudy } from "@/lib/case-studies";
import { PROJECTS_BY_SLUG } from "@/lib/projects";
import { SERVICE_UI, SHOT_ALT_PL } from "@/lib/services";

function Shot({ project, image, alt, sizes }) {
  if (project.platform === "mobile") {
    return (
      <div
        className="relative aspect-[16/10] overflow-hidden rounded-[14px] ring-1 ring-white/[0.06]"
        style={{
          background: `radial-gradient(70% 90% at 50% 110%, ${project.accent}38, transparent 70%), var(--color-surface-2)`,
        }}
      >
        <Image
          src={image.src}
          alt={alt}
          width={600}
          height={1299}
          sizes="240px"
          className="absolute left-1/2 top-6 w-[46%] max-w-[240px] sm:w-[40%] -translate-x-1/2 rounded-[24px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] ring-1 ring-white/10"
        />
      </div>
    );
  }
  return (
    <div className="browser-frame">
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dot" />
        <span className="browser-dot" />
        <span className="browser-dot" />
        <span className="browser-url">{project.domain}</span>
        <span className="w-[38px]" />
      </div>
      <Image src={image.src} alt={alt} width={1440} height={900} sizes={sizes} className="block h-auto w-full" />
    </div>
  );
}

export default function RelatedProjects({ items, notes, lang }) {
  const ui = SERVICE_UI[lang];
  const three = items.length === 3;
  const grid = three ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";
  const sizes = three ? "(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 560px, 100vw";

  return (
    <ul className={`grid gap-5 ${grid}`}>
      {items.map(({ slug, shot }, i) => {
        const project = PROJECTS_BY_SLUG[slug];
        if (!project) return null;
        const image = project.shots[shot] ?? project.shots[0];
        const alt = lang === "pl" ? (SHOT_ALT_PL[`${slug}-${shot}`] ?? image.alt) : image.alt;
        const english = lang !== "en" && !hasCaseStudy(slug, lang);
        const casePath = caseStudyPath(slug, english ? "en" : lang);
        const isApp = project.platform === "mobile";
        const links = isApp && project.links?.length ? project.links : [{ label: ui.visit(project.domain), href: project.url }];

        return (
          <Reveal
            as="li"
            key={slug}
            y={28}
            delay={(i % 3) * 0.06}
            className={`panel flex flex-col p-3 sm:p-4 ${three && i === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}
          >
            <Shot project={project} image={image} alt={alt} sizes={sizes} />
            <div className="flex flex-1 flex-col px-2 pb-2 pt-5 sm:px-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
                {project.kind === "product" ? ui.product : ui.client}
              </p>
              <h3 className="mt-2 text-[22px] font-semibold tracking-tight">{project.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{notes[slug]}</p>
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 text-sm">
                <Link
                  href={casePath}
                  hrefLang={english ? "en" : undefined}
                  className="group inline-flex items-center gap-1.5 text-fg"
                >
                  <span className="link-underline">{ui.caseStudy(project.name)}</span>
                  {english && (
                    <span className="rounded border border-line-strong px-1 font-mono text-[10px] leading-4 text-subtle">
                      <span aria-hidden="true">EN</span>
                      <span className="sr-only">({ui.english})</span>
                    </span>
                  )}
                  <ArrowRight className="btn-arrow size-3.5" aria-hidden="true" />
                </Link>
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg"
                  >
                    {isApp && <span className="sr-only">{project.name}: </span>}
                    {link.label}
                    <ArrowUpRight className="btn-arrow btn-arrow-diag size-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}
