import { Check } from "lucide-react";
import ContactCTA from "@/components/ContactCTA";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import DrawLine from "@/components/motion/DrawLine";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import RelatedProjects from "@/components/services/RelatedProjects";
import ServiceCards from "@/components/services/ServiceCards";
import ServiceFaq from "@/components/services/ServiceFaq";
import ServiceHero from "@/components/services/ServiceHero";
import TechList from "@/components/services/TechList";
import Showcase from "@/components/services/showcase/Showcase";
import { serviceCrumbs, serviceLd } from "@/components/services/ld";
import { SERVICES, SERVICE_UI } from "@/lib/services";

const pad = (n) => String(n).padStart(2, "0");

export default function ServicePage({ service, lang }) {
  const copy = service[lang];
  const ui = SERVICE_UI[lang];
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <ServiceHero
        crumbs={serviceCrumbs(service, lang)}
        crumbLabel={ui.breadcrumb}
        eyebrow={copy.eyebrow}
        heading={copy.heading}
        lead={copy.lead}
        actions={[
          { href: ui.contact, label: ui.start, primary: true },
          { href: "#demo", label: ui.demo.cta },
        ]}
      />

      <Showcase service={service} lang={lang} index="01" />

      <section aria-labelledby="audience-title" className="page-container py-14 sm:py-20">
        <SectionHeader id="audience-title" index="02" eyebrow={ui.audienceEyebrow} title={copy.audienceTitle} />
        <Stagger as="ul" stagger={0.06} className="mt-10 grid gap-4 md:grid-cols-3">
          {copy.audience.map((text, i) => (
            <StaggerItem as="li" key={text} className="panel p-6 sm:p-7">
              <span className="font-mono text-xs text-accent-soft">{pad(i + 1)}</span>
              <p className="mt-4 text-[16px] leading-relaxed text-fg/90">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section aria-labelledby="builds-title" className="page-container py-14 sm:py-20">
        <SectionHeader id="builds-title" index="03" eyebrow={ui.buildsEyebrow} title={copy.buildsTitle} />
        <div className="mt-8 grid gap-x-12 md:grid-cols-2">
          {copy.builds.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 0.05} className="border-t border-line py-6 sm:py-7">
              <h3 className="text-[18px] font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="included-title" className="page-container py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <SectionHeader id="included-title" index="04" eyebrow={ui.includedEyebrow} title={ui.includedTitle} />
            <Stagger as="ul" stagger={0.04} className="mt-8 grid gap-3.5">
              {copy.included.map((item) => (
                <StaggerItem as="li" key={item} className="flex gap-3 text-[16px] leading-relaxed">
                  <Check className="mt-1 size-4 shrink-0 text-accent-soft" aria-hidden="true" />
                  <span className="text-fg/90">{item}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <Reveal className="panel self-start p-6 sm:p-8">
            <p className="eyebrow">
              <span className="eyebrow-index">05</span>
              <DrawLine />
              {ui.techEyebrow}
            </p>
            <h2 id="tech-title" className="mt-4 text-[26px] font-semibold leading-tight tracking-[-0.03em]">
              {ui.techTitle}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{ui.techDescription}</p>
            <TechList items={service.tech} label={ui.techTitle} delay={0.08} className="mt-6" />
          </Reveal>
        </div>
      </section>

      <section id="projects" aria-labelledby="projects-title" className="page-container scroll-mt-24 py-14 sm:py-20">
        <SectionHeader
          id="projects-title"
          index="06"
          eyebrow={ui.proofEyebrow}
          title={ui.proofTitle}
          description={ui.proofDescription}
        />
        <div className="mt-10">
          <RelatedProjects items={service.proof} notes={copy.proofNotes} lang={lang} />
        </div>
      </section>

      <section aria-labelledby="faq-title" className="page-container py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="self-start">
            <SectionHeader id="faq-title" index="07" eyebrow={ui.faqEyebrow} title={ui.faqTitle} />
          </div>
          <ServiceFaq items={copy.faq} />
        </div>
      </section>

      <section aria-labelledby="other-title" className="page-container py-14 sm:py-20">
        <SectionHeader id="other-title" index="08" eyebrow={ui.otherEyebrow} title={ui.otherTitle} />
        <div className="mt-10">
          <ServiceCards services={others} lang={lang} compact />
        </div>
      </section>

      <ContactCTA lang={lang} />
      {serviceLd(service, lang).map((data) => (
        <JsonLd key={data["@type"]} data={data} />
      ))}
    </>
  );
}
