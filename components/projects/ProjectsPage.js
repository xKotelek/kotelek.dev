import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import ContactCTA from "@/components/ContactCTA";
import JsonLd from "@/components/JsonLd";
import TechChip from "@/components/TechChip";
import CountUp from "@/components/motion/CountUp";
import DrawLine from "@/components/motion/DrawLine";
import MaskText from "@/components/motion/MaskText";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import ProjectDialogProvider from "@/components/projects/ProjectDialog";
import ProjectCard from "@/components/projects/ProjectCard";
import { caseStudyPath } from "@/lib/case-studies";
import { APP_COUNT, CLIENT_COUNT, PRODUCT_COUNT, PROJECTS } from "@/lib/projects";
import { PERSON_ID, WEBSITE_ID, abs } from "@/lib/seo";
import { pageMetadata } from "@/lib/site";

const META = {
  en: {
    title: "Projects and case studies",
    description:
      "Web products, client websites and mobile apps by xKotelek: quickshop, quickpay, mbio, SolidLayer, Kampery J&J and the Kakobuy and Oopbuy apps.",
    path: "/projects",
  },
  pl: {
    title: "Projekty i realizacje",
    description:
      "Produkty webowe, strony dla klientów i aplikacje mobilne od xKotelek: quickshop, quickpay, mbio, SolidLayer, Kampery J&J oraz aplikacje Kakobuy i Oopbuy.",
    path: "/pl/projekty",
  },
};

const plural = (n, forms) => {
  if (forms.length === 2) return n === 1 ? forms[0] : forms[1];
  if (n === 1) return forms[0];
  const tens = n % 100;
  return n % 10 >= 2 && n % 10 <= 4 && (tens < 12 || tens > 14) ? forms[1] : forms[2];
};

const COPY = {
  en: {
    eyebrow: "Projects",
    title: "Things I've built.",
    lead: "Products of my own, plus websites and mobile apps built for clients. Open any project for a closer look.",
    counters: [
      ["product", "products"],
      ["client website", "client websites"],
      ["mobile app", "mobile apps"],
    ],
    note: "Selected work. Some client projects are not public.",
    products: {
      eyebrow: "Products",
      title: "My own products",
      description: "Designed, built and maintained by me, from the interface to payments and infrastructure.",
    },
    clients: {
      eyebrow: "Client work",
      title: "Built for clients",
      description:
        "Websites and mobile apps for businesses and partners, from a 3D printing studio to a camper rental company.",
    },
    network: {
      eyebrow: "Platform",
      title: "Spreadsheet network",
      text: "Three finds catalogs for shopping agents on one shared platform, each leaning on a different part of it: instant search and guides, product pages with QC photos, and shopping tools like the link converter and cart.",
    },
    apps: {
      eyebrow: "Mobile",
      title: "Companion apps",
      text: "Native iPhone and Android apps for the spreadsheet network, written in SwiftUI and Kotlin and published on the App Store and Google Play.",
    },
    collection: "Projects",
  },
  pl: {
    eyebrow: "Projekty",
    title: "Rzeczy, które zbudowałem.",
    lead: "Moje własne produkty oraz strony i aplikacje mobilne zbudowane dla klientów. Otwórz dowolny projekt, żeby przyjrzeć mu się bliżej.",
    counters: [
      ["produkt", "produkty", "produktów"],
      ["strona dla klienta", "strony dla klientów", "stron dla klientów"],
      ["aplikacja mobilna", "aplikacje mobilne", "aplikacji mobilnych"],
    ],
    note: "To wybrane projekty. Część prac dla klientów nie jest publiczna.",
    products: {
      eyebrow: "Produkty",
      title: "Moje własne produkty",
      description: "Zaprojektowane, zbudowane i utrzymywane przeze mnie, od interfejsu po płatności i infrastrukturę.",
    },
    clients: {
      eyebrow: "Dla klientów",
      title: "Zbudowane dla klientów",
      description:
        "Strony i aplikacje mobilne dla firm i partnerów, od pracowni druku 3D po wypożyczalnię kamperów.",
    },
    network: {
      eyebrow: "Platforma",
      title: "Sieć spreadsheetów",
      text: "Trzy katalogi znalezisk dla agentów zakupowych na jednej wspólnej platformie. Każdy stawia na inną jej część: wyszukiwanie na żywo i poradniki, strony produktów ze zdjęciami QC albo narzędzia zakupowe, takie jak konwerter linków i koszyk.",
    },
    apps: {
      eyebrow: "Mobile",
      title: "Aplikacje mobilne",
      text: "Natywne aplikacje na iPhone'a i Androida dla sieci spreadsheetów, napisane w SwiftUI i Kotlinie, dostępne w App Store i Google Play.",
    },
    collection: "Projekty",
  },
};

export function projectsMetadata(lang = "en") {
  return pageMetadata({ ...(META[lang] ?? META.en), lang });
}

const NETWORK = PROJECTS.filter((p) => p.network);
const APPS_BUILT = 3;
const COUNTS = [
  { value: PRODUCT_COUNT, more: true },
  { value: CLIENT_COUNT - APP_COUNT, more: true },
  { value: Math.max(APPS_BUILT, APP_COUNT), more: false },
];

function collectionLd(lang) {
  const meta = META[lang];
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${abs(meta.path)}#webpage`,
    url: abs(meta.path),
    name: COPY[lang].collection,
    description: meta.description,
    inLanguage: lang === "pl" ? "pl-PL" : "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    author: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: PROJECTS.length,
      itemListElement: PROJECTS.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        url: abs(caseStudyPath(p.slug, lang)),
      })),
    },
  };
}

export default function ProjectsPage({ lang = "en" }) {
  const locale = COPY[lang] ? lang : "en";
  const t = COPY[locale];

  return (
    <>
      <JsonLd data={collectionLd(locale)} />
      <section className="relative isolate overflow-hidden pb-12 pt-32 sm:pb-16 sm:pt-44">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden="true" className="bg-glow-top pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]" />
        <div className="page-container">
          <p className="eyebrow enter" style={{ "--d": "50ms" }}>
            <span className="eyebrow-line" aria-hidden="true" />
            {t.eyebrow}
          </p>
          <h1 className="text-title mt-5 max-w-3xl pb-2">
            <span className="line-mask">
              <span className="text-gradient" style={{ "--d": "100ms" }}>
                {t.title}
              </span>
            </span>
          </h1>
          <p className="text-lead enter mt-5 max-w-xl" style={{ "--d": "160ms" }}>
            {t.lead}
          </p>
          <div className="enter mt-9 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[13px] text-subtle" style={{ "--d": "225ms" }}>
            {COUNTS.map(({ value, more }, i) => (
              <p key={t.counters[i][0]} className="flex items-baseline gap-2">
                <span className="text-xl font-semibold tracking-tight text-fg">
                  <CountUp value={value} delay={0.25} />
                  {more && "+"}
                </span>
                {plural(value, t.counters[i])}
              </p>
            ))}
          </div>
          <p className="enter mt-4 max-w-xl text-sm text-subtle" style={{ "--d": "260ms" }}>
            {t.note}
          </p>
        </div>
      </section>

      <ProjectDialogProvider lang={locale}>
        <section aria-labelledby="products-title" className="page-container pb-20 sm:pb-28" data-cursor-glow>
          <SectionHeader id="products-title" index="01" {...t.products} />
          <div className="mt-12 grid grid-cols-12 gap-5">
            <Reveal y={40} className="col-span-12">
              <ProjectCard slug="quickshop" variant="feature" priority lang={locale} />
            </Reveal>
            <Reveal y={40} className="col-span-12 md:col-span-7">
              <ProjectCard slug="quickpay" lang={locale} />
            </Reveal>
            <Reveal y={40} delay={0.06} className="col-span-12 md:col-span-5">
              <ProjectCard slug="mbio" lang={locale} />
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="clients-title" className="page-container pb-20 sm:pb-28" data-cursor-glow>
          <SectionHeader id="clients-title" index="02" {...t.clients} />
          <div className="mt-12 grid grid-cols-12 gap-5">
            <Reveal y={40} className="col-span-12 md:col-span-7">
              <ProjectCard slug="solidlayer" lang={locale} />
            </Reveal>
            <Reveal y={40} delay={0.06} className="col-span-12 md:col-span-5">
              <ProjectCard slug="kampery" lang={locale} />
            </Reveal>

            <Reveal className="col-span-12">
              <div className="panel grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] lg:gap-10">
                <div className="flex flex-col">
                  <p className="eyebrow">
                    <DrawLine delay={0.19} />
                    {t.network.eyebrow}
                  </p>
                  <MaskText
                    as="h3"
                    text={t.network.title}
                    delay={0.09}
                    className="mt-4 text-[26px] font-semibold leading-tight tracking-[-0.03em]"
                  />
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{t.network.text}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    <TechChip id="nextjs" size="sm" />
                    <TechChip id="tailwind" size="sm" />
                  </div>
                </div>
                <Stagger as="ul" stagger={0.06} delay={0.09} className="grid gap-4 sm:grid-cols-3">
                  {NETWORK.map((project) => (
                    <StaggerItem as="li" key={project.slug}>
                      <ProjectCard slug={project.slug} variant="compact" lang={locale} />
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </Reveal>

            <Reveal className="col-span-12 mt-6 sm:mt-10">
              <p className="eyebrow">
                <DrawLine delay={0.12} />
                {t.apps.eyebrow}
              </p>
              <MaskText
                as="h3"
                text={t.apps.title}
                delay={0.06}
                className="mt-4 text-[26px] font-semibold leading-tight tracking-[-0.03em]"
              />
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">{t.apps.text}</p>
            </Reveal>
            <Reveal y={40} className="col-span-12 md:col-span-6">
              <ProjectCard slug="kakobuy-app" lang={locale} />
            </Reveal>
            <Reveal y={40} delay={0.06} className="col-span-12 md:col-span-6">
              <ProjectCard slug="oopbuy-app" lang={locale} />
            </Reveal>
          </div>
        </section>
      </ProjectDialogProvider>

      <ContactCTA lang={locale} />
    </>
  );
}
