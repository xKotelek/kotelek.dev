import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import ContactCTA from "@/components/ContactCTA";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import TechChip from "@/components/TechChip";
import { PhoneRow } from "@/components/projects/PhoneFan";
import ProjectMark from "@/components/projects/ProjectMark";
import StoreButtons from "@/components/projects/StoreButtons";
import { CASE_STUDIES, PL_CASE_STUDIES, caseStudyPath } from "@/lib/case-studies";
import { PROJECTS, PROJECTS_BY_SLUG, localizeProject } from "@/lib/projects";
import { SERVICES } from "@/lib/services";
import { PERSON_ID, WEBSITE_ID, abs, breadcrumbLd } from "@/lib/seo";
import { pageMetadata } from "@/lib/site";

const UI = {
  en: {
    projects: "Projects",
    breadcrumb: "Breadcrumb",
    kind: { product: "Own product", client: "Client website", app: "Client app" },
    facts: "Key facts",
    type: "Type",
    client: "Client",
    role: "Role",
    stack: "Stack",
    links: "Links",
    visit: "Visit site",
    screenshots: "Screenshots",
    about: "About the project",
    built: "What I built",
    challenges: "Engineering challenges",
    problem: "Problem",
    solution: "Solution",
    tools: "Also used",
    services: "Related services",
    more: "More projects",
    prev: "Previous project",
    next: "Next project",
    all: "All projects",
    availableOn: "Available on",
    iphone: "iPhone",
    android: "Android",
    locale: "en-US",
  },
  pl: {
    projects: "Projekty",
    breadcrumb: "Ścieżka nawigacji",
    kind: { product: "Własny produkt", client: "Strona dla klienta", app: "Aplikacja dla klienta" },
    facts: "Najważniejsze informacje",
    type: "Rodzaj",
    client: "Klient",
    role: "Rola",
    stack: "Technologie",
    links: "Linki",
    visit: "Zobacz stronę",
    screenshots: "Zrzuty ekranu",
    about: "O projekcie",
    built: "Co zbudowałem",
    challenges: "Wyzwania techniczne",
    problem: "Problem",
    solution: "Rozwiązanie",
    tools: "Inne narzędzia",
    services: "Powiązane usługi",
    more: "Inne realizacje",
    prev: "Poprzedni projekt",
    next: "Następny projekt",
    all: "Wszystkie projekty",
    availableOn: "Do pobrania w",
    iphone: "iPhone",
    android: "Android",
    locale: "pl-PL",
  },
};

const INDEX = { en: "/projects", pl: "/pl/projekty" };

const SHOT_SIZE = { width: 1440, height: 900 };
const PHONE_SIZE = { width: 600, height: 1299 };

function kindOf(project) {
  if (project.kind === "product") return "product";
  return project.platform === "mobile" ? "app" : "client";
}

function linksOf(project, t) {
  if (project.platform === "mobile") return project.links ?? [{ label: "App Store", href: project.url }];
  return [{ label: t.visit, href: project.url, domain: project.domain }, ...(project.links ?? [])];
}

function neighbours(slug, lang) {
  const list = lang === "pl" ? PL_CASE_STUDIES : PROJECTS.map((p) => p.slug);
  const i = list.indexOf(slug);
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];
  return { prev: prev === slug || prev === next ? null : prev, next: next === slug ? null : next };
}

export function caseStudyMetadata(slug, lang = "en") {
  const project = localizeProject(PROJECTS_BY_SLUG[slug], lang);
  const copy = CASE_STUDIES[slug]?.[lang];
  if (!project || !copy) return {};
  const cover = project.shots[0];
  const size = project.platform === "mobile" ? PHONE_SIZE : SHOT_SIZE;
  return pageMetadata({
    title: copy.title,
    description: copy.description,
    path: caseStudyPath(slug, lang),
    lang,
    image: { url: cover.src, ...size, alt: cover.alt },
  });
}

function structuredData(project, study, copy, lang) {
  const t = UI[lang];
  const path = caseStudyPath(project.slug, lang);
  const pageId = `${abs(path)}#webpage`;
  const workId = `${abs(path)}#work`;
  const shots = [...(project.phones ?? []), ...project.shots, ...(project.androidShots ?? [])].map((s) => abs(s.src));
  const base = {
    "@id": workId,
    name: project.name,
    description: copy.summary,
    image: abs(project.shots[0].src),
    creator: { "@id": PERSON_ID },
    author: { "@id": PERSON_ID },
  };
  let work;
  if (study.schema.type === "MobileApplication") {
    const stores = Object.values(project.stores ?? {});
    work = {
      "@type": "MobileApplication",
      ...base,
      url: project.url,
      installUrl: project.stores?.appStore ?? project.url,
      operatingSystem: project.stores?.googlePlay ? "iOS, Android" : "iOS",
      applicationCategory: study.schema.category,
      screenshot: shots,
      ...(stores.length ? { sameAs: stores } : {}),
    };
  } else if (study.schema.type === "WebApplication") {
    work = {
      "@type": "WebApplication",
      ...base,
      url: project.url,
      operatingSystem: "Web",
      applicationCategory: study.schema.category,
      screenshot: shots,
      ...(study.schema.free ? { isAccessibleForFree: true } : {}),
    };
  } else {
    work = {
      "@type": "CreativeWork",
      ...base,
      url: project.url,
      about: { "@type": "WebSite", name: project.name, url: project.url },
    };
  }
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url: abs(path),
        name: copy.title,
        description: copy.description,
        inLanguage: t.locale,
        isPartOf: { "@id": WEBSITE_ID },
        primaryImageOfPage: abs(project.shots[0].src),
        mainEntity: { "@id": workId },
      },
      work,
    ],
  };
}

function PlatformHeading({ device, label }) {
  return (
    <p className="mb-6 flex items-center justify-center gap-2 font-mono text-[13px] text-subtle">
      <span
        aria-hidden="true"
        className="device-label-glyph"
        style={{ "--icon": `url(/icons/${device === "android" ? "android" : "apple"}.svg)` }}
      />
      {label}
    </p>
  );
}

function BrowserShot({ shot, alt, domain, priority, sizes }) {
  return (
    <figure>
      <div className="browser-frame">
        <div className="browser-bar" aria-hidden="true">
          <span className="browser-dot" />
          <span className="browser-dot" />
          <span className="browser-dot" />
          <span className="browser-url">{domain}</span>
          <span className="w-[38px]" />
        </div>
        <Image
          src={shot.src}
          alt={alt}
          {...SHOT_SIZE}
          unoptimized
          priority={priority}
          sizes={sizes}
          className="block h-auto w-full bg-surface-2"
        />
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-subtle">{alt}</figcaption>
    </figure>
  );
}

export default function CaseStudyPage({ slug, lang = "en" }) {
  const locale = UI[lang] ? lang : "en";
  const project = localizeProject(PROJECTS_BY_SLUG[slug], locale);
  const study = CASE_STUDIES[slug];
  const copy = study[locale] ?? study.en;
  const t = UI[locale];
  const kind = kindOf(project);
  const isApp = kind === "app";
  const path = caseStudyPath(slug, locale);
  const index = INDEX[locale];
  const phones = isApp ? project.shots.map((s) => ({ ...s, device: "ios" })) : project.phones;
  const android = isApp ? (project.androidShots ?? []).map((s) => ({ ...s, device: "android" })) : [];
  const desktop = isApp ? [] : project.shots;
  const altOf = (shot) => shot.alt;
  const links = linksOf(project, t);
  const { prev, next } = neighbours(slug, locale);
  const services = [
    ...new Map(
      study.services.map((s) => SERVICES.find((x) => x.slug === s)?.[locale]).filter(Boolean).map((s) => [s.path, s])
    ).values(),
  ];
  const crumbs = [
    { name: t.projects, path: index },
    { name: project.name, path },
  ];
  const [cover, ...rest] = desktop;

  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={structuredData(project, study, copy, lang)} />

      <article style={{ "--accent": project.accent }}>
        <header className="relative isolate overflow-hidden pb-12 pt-32 sm:pb-16 sm:pt-40">
          <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(50%_60%_at_70%_0%,color-mix(in_oklab,var(--accent)_18%,transparent),transparent_70%)]"
          />
          <div className="page-container">
            <nav aria-label={t.breadcrumb} className="enter" style={{ "--d": "30ms" }}>
              <ol className="flex flex-wrap items-center gap-2 font-mono text-[13px] text-subtle">
                <li>
                  <Link href={index} className="link-underline transition-colors hover:text-fg">
                    {t.projects}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-muted">
                  {project.name}
                </li>
              </ol>
            </nav>

            <div className="enter mt-8 flex items-center gap-4" style={{ "--d": "60ms" }}>
              <ProjectMark project={project} size={48} />
              <p className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                {t.kind[kind]}
              </p>
            </div>

            <h1 className="mt-6 max-w-4xl">
              <span className="line-mask">
                <span className="text-title text-gradient pb-1" style={{ "--d": "100ms" }}>
                  {project.name}
                </span>
              </span>
              <span className="sr-only">: </span>
              <span className="line-mask mt-2">
                <span
                  className="text-[clamp(1.5rem,3.4vw,2.375rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-fg/80"
                  style={{ "--d": "150ms" }}
                >
                  {copy.heading}
                </span>
              </span>
            </h1>

            <p className="text-lead enter mt-6 max-w-2xl" style={{ "--d": "190ms" }}>
              {copy.summary}
            </p>

            {isApp ? (
              <div className="enter mt-8 flex flex-wrap items-center gap-x-5 gap-y-3" style={{ "--d": "230ms" }}>
                <StoreButtons project={project} lang={locale} />
                {project.downloads && <p className="text-[15px] text-muted">{project.downloads}</p>}
              </div>
            ) : (
              <div className="enter mt-8 flex flex-wrap gap-3" style={{ "--d": "230ms" }}>
                {links.map((link, i) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener"
                    className={`btn ${i === 0 ? "btn-primary" : "btn-secondary"}`}
                  >
                    {link.label}
                    <ArrowUpRight className="btn-arrow btn-arrow-diag size-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </header>

        <section aria-label={t.facts} className="page-container">
          <dl
            className={`panel enter grid gap-7 p-6 sm:grid-cols-2 sm:p-8 ${project.client ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}
            style={{ "--d": "270ms" }}
          >
            <div>
              <dt className="eyebrow">{t.type}</dt>
              <dd className="mt-2 text-[15px] text-fg/90">{t.kind[kind]}</dd>
            </div>
            {project.client && (
              <div>
                <dt className="eyebrow">{t.client}</dt>
                <dd className="mt-2 text-[15px] text-fg/90">{project.client}</dd>
              </div>
            )}
            <div>
              <dt className="eyebrow">{t.role}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-fg/90">{copy.roleShort}</dd>
            </div>
            <div>
              <dt className="eyebrow">{t.stack}</dt>
              <dd className="mt-3 flex flex-wrap gap-1.5">
                {study.stack.map((id) => (
                  <TechChip key={id} id={id} size="sm" />
                ))}
              </dd>
            </div>
            <div>
              <dt className="eyebrow">{isApp ? t.availableOn : t.links}</dt>
              <dd className="mt-2 flex flex-col items-start gap-1.5">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener"
                    className="group inline-flex items-center gap-1 text-[15px] text-accent-soft transition-colors hover:text-white"
                  >
                    {link.domain ?? link.label}
                    <ArrowUpRight className="btn-arrow btn-arrow-diag size-4" aria-hidden="true" />
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </section>

        <section aria-label={t.screenshots} className="page-container mt-12 sm:mt-16">
          {phones && (
            <div className="enter mx-auto max-w-3xl" style={{ "--d": "310ms" }}>
              {android.length > 0 && <PlatformHeading device="ios" label={t.iphone} />}
              <PhoneRow items={phones.slice(0, 3)} priority />
            </div>
          )}
          {android.length > 0 && (
            <div className="mx-auto mt-14 max-w-3xl sm:mt-20">
              <PlatformHeading device="android" label={t.android} />
              <PhoneRow items={android} />
            </div>
          )}
          {cover && (
            <div className={phones ? "mt-12 sm:mt-16" : "enter"} style={phones ? undefined : { "--d": "310ms" }}>
              <BrowserShot
                shot={cover}
                alt={altOf(cover)}
                domain={project.domain}
                priority={!phones}
                sizes="(min-width: 1200px) 1120px, 100vw"
              />
            </div>
          )}
          {rest.length > 0 && (
            <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2">
              {rest.map((shot, i) => (
                <BrowserShot
                  key={shot.src}
                  shot={shot}
                  alt={altOf(shot)}
                  domain={project.domain}
                  priority={false}
                  sizes="(min-width: 1200px) 560px, (min-width: 640px) 50vw, 100vw"
                />
              ))}
            </div>
          )}
        </section>

        <div className="page-container mt-20 grid gap-14 pb-20 sm:mt-28 sm:pb-28 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-16">
          <div className="min-w-0">
            <Reveal as="section" aria-labelledby="about-title">
              <h2 id="about-title" className="text-heading">
                {t.about}
              </h2>
              <p className="mt-5 text-[17px] leading-[1.75] text-fg/85">{copy.audience}</p>
              <p className="mt-4 text-[17px] leading-[1.75] text-fg/85">{copy.role}</p>
            </Reveal>

            <Reveal as="section" aria-labelledby="built-title" className="mt-16 sm:mt-20">
              <h2 id="built-title" className="text-heading">
                {t.built}
              </h2>
              <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {copy.built.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl bg-white/[0.02] p-4 text-[15px] leading-snug text-fg/85 shadow-[inset_0_0_0_1px_var(--color-line)]"
                  >
                    <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-soft">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <section aria-labelledby="challenges-title" className="mt-16 sm:mt-20">
              <Reveal>
                <h2 id="challenges-title" className="text-heading">
                  {t.challenges}
                </h2>
              </Reveal>
              <ol className="mt-7 grid gap-5">
                {copy.challenges.map((c, i) => (
                  <Reveal as="li" key={c.title} className="panel p-6 sm:p-8">
                    <p className="font-mono text-[13px] text-accent-soft">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] sm:text-[22px]">{c.title}</h3>
                    <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-8">
                      <div>
                        <p className="eyebrow">{t.problem}</p>
                        <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.problem}</p>
                      </div>
                      <div>
                        <p className="eyebrow">{t.solution}</p>
                        <p className="mt-2 text-[15px] leading-relaxed text-fg/85">{c.solution}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </section>
          </div>

          <aside className="flex flex-col gap-10 lg:sticky lg:top-28 lg:self-start">
            {services.length > 0 && (
              <Reveal as="section" aria-labelledby="services-title">
                <h2 id="services-title" className="eyebrow">
                  {t.services}
                </h2>
                <ul className="mt-4 grid gap-2">
                  {services.map((service) => (
                    <li key={service.path}>
                      <Link
                        href={service.path}
                        className="group flex items-center justify-between gap-3 rounded-2xl bg-white/[0.02] px-4 py-3.5 text-[15px] text-fg/90 shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors hover:bg-white/[0.04] hover:text-white"
                      >
                        {service.title}
                        <ArrowRight className="btn-arrow size-4 shrink-0 text-accent-soft" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
            {copy.tools?.length > 0 && (
              <Reveal as="section" aria-labelledby="tools-title">
                <h2 id="tools-title" className="eyebrow">
                  {t.tools}
                </h2>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {copy.tools.map((tool) => (
                    <li key={tool} className="tech-chip tech-chip-sm pl-2.5">
                      {tool}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </aside>
        </div>

        <nav aria-label={t.more} className="page-container pb-16 sm:pb-24">
          <div className="grid gap-3 sm:grid-cols-2">
            {prev && (
              <Link
                href={caseStudyPath(prev, lang)}
                className="panel group flex flex-col gap-1.5 p-5 transition-colors hover:bg-white/[0.035] sm:p-6"
              >
                <span className="eyebrow">
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                  {t.prev}
                </span>
                <span className="text-lg font-semibold tracking-[-0.02em]">{PROJECTS_BY_SLUG[prev].name}</span>
              </Link>
            )}
            {next && (
              <Link
                href={caseStudyPath(next, lang)}
                className={`panel group flex flex-col gap-1.5 p-5 transition-colors hover:bg-white/[0.035] sm:p-6 sm:items-end sm:text-right ${
                  prev ? "" : "sm:col-start-2"
                }`}
              >
                <span className="eyebrow">
                  {t.next}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
                <span className="text-lg font-semibold tracking-[-0.02em]">{PROJECTS_BY_SLUG[next].name}</span>
              </Link>
            )}
          </div>
          <p className="mt-6 text-center">
            <Link href={index} className="link-underline text-sm text-muted transition-colors hover:text-fg">
              {t.all}
            </Link>
          </p>
        </nav>
      </article>

      <ContactCTA lang={locale} />
    </>
  );
}
