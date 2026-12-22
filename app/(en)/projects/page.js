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
import { APP_COUNT, CLIENT_COUNT, PRODUCT_COUNT, PROJECTS } from "@/lib/projects";
import { PERSON_ID, WEBSITE_ID, abs } from "@/lib/seo";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Projects and case studies",
  description:
    "Web products, client websites and mobile apps by xKotelek: quickshop, quickpay, mbio, SolidLayer, Kampery J&J and the Kakobuy and Oopbuy apps.",
  path: "/projects",
});

const NETWORK = PROJECTS.filter((p) => p.network);
const COUNTERS = [
  { value: PRODUCT_COUNT, label: "products" },
  { value: CLIENT_COUNT - APP_COUNT, label: "client websites" },
  { value: APP_COUNT, label: "mobile apps" },
];

const COLLECTION_LD = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${abs("/projects")}#webpage`,
  url: abs("/projects"),
  name: "Projects",
  description: metadata.description,
  inLanguage: "en-US",
  isPartOf: { "@id": WEBSITE_ID },
  author: { "@id": PERSON_ID },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: PROJECTS.length,
    itemListElement: PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: abs(`/projects/${p.slug}`),
    })),
  },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={COLLECTION_LD} />
      <section className="relative isolate overflow-hidden pb-12 pt-32 sm:pb-16 sm:pt-44">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden="true" className="bg-glow-top pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]" />
        <div className="page-container">
          <p className="eyebrow enter" style={{ "--d": "50ms" }}>
            <span className="eyebrow-line" aria-hidden="true" />
            Projects
          </p>
          <h1 className="text-title mt-5 max-w-3xl pb-2">
            <span className="line-mask">
              <span className="text-gradient" style={{ "--d": "100ms" }}>
                Things I&apos;ve built.
              </span>
            </span>
          </h1>
          <p className="text-lead enter mt-5 max-w-xl" style={{ "--d": "160ms" }}>
            Products of my own, plus websites and mobile apps built for clients. Open any project for a
            closer look.
          </p>
          <div className="enter mt-9 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[13px] text-subtle" style={{ "--d": "225ms" }}>
            {COUNTERS.map((c) => (
              <p key={c.label} className="flex items-baseline gap-2">
                <CountUp value={c.value} delay={0.25} className="text-xl font-semibold tracking-tight text-fg" />
                {c.label}
              </p>
            ))}
          </div>
        </div>
      </section>

      <ProjectDialogProvider>
        <section aria-labelledby="products-title" className="page-container pb-20 sm:pb-28" data-cursor-glow>
          <SectionHeader
            id="products-title"
            index="01"
            eyebrow="Products"
            title="My own products"
            description="Designed, built and maintained by me, from the interface to payments and infrastructure."
          />
          <div className="mt-12 grid grid-cols-12 gap-5">
            <Reveal y={40} className="col-span-12">
              <ProjectCard slug="quickshop" variant="feature" priority />
            </Reveal>
            <Reveal y={40} className="col-span-12 md:col-span-7">
              <ProjectCard slug="quickpay" />
            </Reveal>
            <Reveal y={40} delay={0.06} className="col-span-12 md:col-span-5">
              <ProjectCard slug="mbio" />
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="clients-title" className="page-container pb-20 sm:pb-28" data-cursor-glow>
          <SectionHeader
            id="clients-title"
            index="02"
            eyebrow="Client work"
            title="Built for clients"
            description="Websites and mobile apps for businesses and partners, from a 3D printing studio to a camper rental company."
          />
          <div className="mt-12 grid grid-cols-12 gap-5">
            <Reveal y={40} className="col-span-12 md:col-span-7">
              <ProjectCard slug="solidlayer" />
            </Reveal>
            <Reveal y={40} delay={0.06} className="col-span-12 md:col-span-5">
              <ProjectCard slug="kampery" />
            </Reveal>

            <Reveal className="col-span-12">
              <div className="panel grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] lg:gap-10">
                <div className="flex flex-col">
                  <p className="eyebrow">
                    <DrawLine delay={0.19} />
                    Platform
                  </p>
                  <MaskText
                    as="h3"
                    text="Spreadsheet network"
                    delay={0.09}
                    className="mt-4 text-[26px] font-semibold leading-tight tracking-[-0.03em]"
                  />
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">
                    Three finds catalogs for shopping agents on one shared platform, each leaning on a
                    different part of it: instant search and guides, product pages with QC photos, and
                    shopping tools like the link converter and cart.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    <TechChip id="nextjs" size="sm" />
                    <TechChip id="tailwind" size="sm" />
                  </div>
                </div>
                <Stagger as="ul" stagger={0.06} delay={0.09} className="grid gap-4 sm:grid-cols-3">
                  {NETWORK.map((project) => (
                    <StaggerItem as="li" key={project.slug}>
                      <ProjectCard slug={project.slug} variant="compact" />
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </Reveal>

            <Reveal className="col-span-12 mt-6 sm:mt-10">
              <p className="eyebrow">
                <DrawLine delay={0.12} />
                Mobile
              </p>
              <MaskText
                as="h3"
                text="Companion apps"
                delay={0.06}
                className="mt-4 text-[26px] font-semibold leading-tight tracking-[-0.03em]"
              />
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
                iPhone and Android apps for the spreadsheet network, published on the App Store and
                Google Play.
              </p>
            </Reveal>
            <Reveal y={40} className="col-span-12 md:col-span-6">
              <ProjectCard slug="kakobuy-app" />
            </Reveal>
            <Reveal y={40} delay={0.06} className="col-span-12 md:col-span-6">
              <ProjectCard slug="oopbuy-app" />
            </Reveal>
          </div>
        </section>
      </ProjectDialogProvider>

      <ContactCTA />
    </>
  );
}
