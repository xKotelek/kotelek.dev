import ContactCTA from "@/components/ContactCTA";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import ProcessSteps from "@/components/services/ProcessSteps";
import ServiceCards from "@/components/services/ServiceCards";
import ServiceHero from "@/components/services/ServiceHero";
import TechList from "@/components/services/TechList";
import { hubCrumbs, hubLd } from "@/components/services/ld";
import { SERVICES, SERVICES_HUB, SERVICE_UI } from "@/lib/services";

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

      <section id="services" aria-labelledby="services-title" className="page-container scroll-mt-24 py-14 sm:py-20">
        <SectionHeader
          id="services-title"
          index="01"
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
          index="02"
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
              index="03"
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
