import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import ContactCTA from "@/components/ContactCTA";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import TechChip from "@/components/TechChip";
import ProcessSteps from "@/components/services/ProcessSteps";
import ServiceCards from "@/components/services/ServiceCards";
import ServiceFinder from "@/components/services/ServiceFinder";
import ServiceHero from "@/components/services/ServiceHero";
import TechList from "@/components/services/TechList";
import { SERVICE_ICONS } from "@/components/services/icons";
import { hubCrumbs, hubLd } from "@/components/services/ld";
import { SERVICES, SERVICES_HUB, SERVICE_UI } from "@/lib/services";
import { resolveTech } from "@/lib/tech";

function FinderPanel({ service, lang, index, open }) {
  const copy = service[lang];
  const Icon = SERVICE_ICONS[service.slug];
  return (
    <div className="panel relative h-full overflow-hidden p-6 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(circle,rgb(139_77_255/0.22),transparent_70%)]"
      />
      <div className="relative flex items-center gap-4">
        <span className="grid size-12 place-items-center rounded-2xl bg-accent/15 text-accent-soft ring-1 ring-accent/40">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
          {String(index + 1).padStart(2, "0")} / {copy.eyebrow}
        </span>
      </div>
      <h3 className="relative mt-6 text-[24px] font-semibold leading-tight tracking-[-0.02em] sm:text-[28px]">{copy.title}</h3>
      <p className="relative mt-3 max-w-xl text-[16px] leading-relaxed text-muted">{copy.pitch}</p>
      <ul className="relative mt-6 grid gap-2.5 sm:grid-cols-2">
        {copy.points.map((point) => (
          <li key={point} className="flex gap-2.5 text-[15px] leading-snug text-fg/90">
            <Check className="mt-0.5 size-4 shrink-0 text-accent-soft" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>
      <ul className="relative mt-6 flex flex-wrap gap-1.5" aria-label={SERVICE_UI[lang].techTitle}>
        {service.tech
          .filter((id) => resolveTech(id))
          .slice(0, 5)
          .map((id) => (
            <li key={id}>
              <TechChip id={id} size="sm" />
            </li>
          ))}
      </ul>
      <Link href={copy.path} className="btn btn-primary group relative mt-8">
        {open}
        <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

export default function ServicesHub({ lang }) {
  const hub = SERVICES_HUB[lang];
  const ui = SERVICE_UI[lang];

  return (
    <>
      <ServiceHero
        crumbs={hubCrumbs(lang)}
        crumbLabel={ui.breadcrumb}
        eyebrow={hub.eyebrow}
        heading={hub.heading}
        lead={hub.lead}
        actions={[
          { href: ui.contact, label: ui.start, primary: true },
          { href: "#services", label: ui.seeServices },
        ]}
      />

      <section aria-labelledby="finder-title" className="page-container py-14 sm:py-20">
        <SectionHeader
          id="finder-title"
          index="01"
          eyebrow={hub.finder.eyebrow}
          title={hub.finder.title}
          description={hub.finder.description}
        />
        <div className="mt-10">
          <ServiceFinder
            label={hub.finder.label}
            items={SERVICES.map((service) => service[lang].need)}
            panels={SERVICES.map((service, i) => (
              <FinderPanel key={service.slug} service={service} lang={lang} index={i} open={hub.finder.open} />
            ))}
          />
        </div>
      </section>

      <section id="services" aria-labelledby="services-title" className="page-container scroll-mt-24 py-14 sm:py-20">
        <SectionHeader
          id="services-title"
          index="02"
          eyebrow={hub.servicesEyebrow}
          title={hub.servicesTitle}
          description={hub.servicesDescription}
        />
        <div className="mt-10">
          <ServiceCards services={SERVICES} lang={lang} />
        </div>
      </section>

      <section aria-labelledby="process-title" className="page-container py-14 sm:py-20">
        <SectionHeader
          id="process-title"
          index="03"
          eyebrow={hub.processEyebrow}
          title={hub.processTitle}
          description={hub.processDescription}
        />
        <div className="mt-10">
          <ProcessSteps steps={hub.steps} />
        </div>
      </section>

      <section aria-labelledby="stack-title" className="page-container py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="self-start">
            <SectionHeader
              id="stack-title"
              index="04"
              eyebrow={hub.techEyebrow}
              title={hub.techTitle}
              description={hub.techDescription}
            />
          </div>
          <div className="flex flex-col">
            {hub.techGroups.map((group, i) => (
              <Reveal
                key={group.title}
                delay={i * 0.05}
                className="grid gap-4 border-t border-line py-7 first:border-t-0 first:pt-0 sm:grid-cols-[180px_1fr] sm:gap-8"
              >
                <h3 className="text-[15px] font-medium">{group.title}</h3>
                <TechList items={group.items} label={group.title} delay={0.06 + i * 0.05} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA lang={lang} />
      {hubLd(lang).map((data) => (
        <JsonLd key={data["@type"]} data={data} />
      ))}
    </>
  );
}
