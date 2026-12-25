import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import ServiceVisual from "@/components/home/ServiceVisual";
import ServicesShowcase from "@/components/home/ServicesShowcase";
import { SERVICES, SERVICES_HUB, SERVICE_UI } from "@/lib/services";
import { PROJECTS_BY_SLUG } from "@/lib/projects";
import { caseStudyPath } from "@/lib/case-studies";
import { techId } from "@/lib/tech";

const COPY = {
  en: {
    eyebrow: "Services",
    title: "What I can build for you.",
    description:
      "Freelance development for companies, startups and creators: websites and web apps in Next.js and React, online stores and Stripe payments, native iOS and Android apps, and Discord bots.",
    all: "All services",
    allHref: "/services",
    builds: "What I build",
    stack: "Stack",
    proof: "Projects",
    more: "Read more",
    unsure: {
      title: "Not sure what you need?",
      text: "Describe your project in a few sentences and I'll suggest where to start.",
      cta: "Tell me about it",
      href: "/contact",
    },
  },
  pl: {
    eyebrow: "Usługi",
    title: "Co mogę dla ciebie zbudować.",
    description:
      "Przyjmuję zlecenia od firm, startupów i twórców: strony i aplikacje webowe w Next.js i React, sklepy internetowe i płatności Stripe, natywne aplikacje na iOS i Androida oraz boty Discord.",
    all: "Wszystkie usługi",
    allHref: "/pl/uslugi",
    builds: "Co buduję",
    stack: "Technologie",
    proof: "Projekty",
    more: "Więcej",
    unsure: {
      title: "Nie wiesz, czego potrzebujesz?",
      text: "Opisz swój projekt w kilku zdaniach, a podpowiem, od czego zacząć.",
      cta: "Napisz do mnie",
      href: "/pl/kontakt",
    },
  },
};

function serviceItems(lang) {
  return SERVICES.filter((service) => service[lang]?.path).map((service) => {
    const page = service[lang];
    const builds = (page.builds ?? []).map((build) => (typeof build === "string" ? build : build?.title));
    const tech = (service.tech ?? []).map((key) => techId(key)).filter(Boolean);
    const proof = (service.proof ?? []).map((entry) => PROJECTS_BY_SLUG[entry?.slug ?? entry]).filter(Boolean);
    return {
      slug: service.slug,
      href: page.path,
      title: page.title,
      summary: page.summary ?? "",
      builds: builds.filter(Boolean).slice(0, 3),
      tech: [...new Set(tech)].slice(0, 6),
      proof: [...new Map(proof.map((project) => [project.slug, project])).values()].slice(0, 3).map((project) => ({
        slug: project.slug,
        name: project.name,
        accent: project.accent,
        href: caseStudyPath(project.slug, lang),
      })),
    };
  });
}

export default function Services({ lang = "en" }) {
  const base = COPY[lang] ?? COPY.en;
  const ui = SERVICE_UI[lang] ?? {};
  const t = {
    ...base,
    more: ui.learnMore || base.more,
    unsure: { ...base.unsure, href: ui.contact || base.unsure.href },
  };
  const allHref = SERVICES_HUB[lang]?.path ?? base.allHref;
  const items = serviceItems(lang);
  const visuals = Object.fromEntries(
    items.map((item) => [item.slug, <ServiceVisual key={item.slug} kind={item.slug} className="h-full" />])
  );

  return (
    <section aria-labelledby="services-title" className="page-container py-20 sm:py-28">
      <SectionHeader
        id="services-title"
        index="02"
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        action={
          <Link href={allHref} className="btn btn-secondary group">
            {t.all}
            <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
          </Link>
        }
      />
      <ServicesShowcase items={items} visuals={visuals} t={t} />
    </section>
  );
}
