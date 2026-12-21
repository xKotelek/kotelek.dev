import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import ContactCTA from "@/components/ContactCTA";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import TechChip from "@/components/TechChip";
import DrawLine from "@/components/motion/DrawLine";
import MaskText from "@/components/motion/MaskText";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import ProjectDialogProvider from "@/components/projects/ProjectDialog";
import ProjectCard from "@/components/projects/ProjectCard";
import { STACK_GROUPS } from "@/lib/tech";
import { pageMetadata, SITE } from "@/lib/site";

export const metadata = pageMetadata({
  description: SITE.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />

      <section aria-labelledby="work-title" className="page-container py-20 sm:py-28" data-cursor-glow>
        <SectionHeader
          id="work-title"
          index="01"
          eyebrow="Selected work"
          title="Products I design, build and ship."
          description="Payment-ready platforms for Minecraft and Discord communities, built end to end."
          action={
            <Link href="/projects" className="btn btn-secondary group">
              All projects
              <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
            </Link>
          }
        />
        <ProjectDialogProvider>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <Reveal y={40}>
              <ProjectCard slug="quickshop" />
            </Reveal>
            <Reveal y={40} delay={0.06}>
              <ProjectCard slug="quickpay" />
            </Reveal>
          </div>
        </ProjectDialogProvider>
      </section>

      <section aria-labelledby="about-title" className="page-container py-20 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow-index">02</span>
                <DrawLine />
                About
              </p>
            </Reveal>
            <h2 id="about-title" className="text-heading mt-4 pb-1">
              <MaskText text="One developer," className="block" wordClassName="text-gradient" />
              <MaskText text="the whole stack." className="block" wordClassName="text-gradient" delay={0.07} />
            </h2>
            <Reveal delay={0.05} className="mt-6 space-y-4 text-[17px] leading-[1.75] text-muted">
              <p>
                I&apos;m xKotelek. I like owning a product from the first sketch to production: on
                the frontend, fast and accessible interfaces with attention to motion and detail; on
                the backend, APIs, databases and payment flows that hold up when real money is
                involved.
              </p>
              <p>
                Besides my own products, I build websites and mobile apps for clients, from a 3D printing
                studio and a camper rental company to iPhone and Android apps on the App Store and Google
                Play.
              </p>
            </Reveal>
            <Reveal delay={0.09} className="mt-8 flex items-center gap-4">
              <Image
                src="/memoji.png"
                alt="xKotelek's memoji"
                width={112}
                height={112}
                className="size-14 rounded-full bg-surface-3 ring-1 ring-white/10"
              />
              <div className="leading-tight">
                <p className="font-semibold tracking-tight">xKotelek</p>
                <p className="text-sm text-subtle">{SITE.role}</p>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col">
            {STACK_GROUPS.map((group, i) => (
              <Reveal
                key={group.title}
                delay={i * 0.05}
                className="grid gap-4 border-t border-line py-7 first:border-t-0 first:pt-0 sm:grid-cols-[180px_1fr] sm:gap-8 lg:first:pt-2"
              >
                <div>
                  <h3 className="text-[15px] font-medium">{group.title}</h3>
                  <p className="mt-1 text-sm text-subtle">{group.note}</p>
                </div>
                <Stagger
                  as="ul"
                  delay={0.06 + i * 0.05}
                  className="flex flex-wrap gap-2"
                  aria-label={`${group.title} technologies`}
                >
                  {group.items.map((id) => (
                    <StaggerItem as="li" key={id}>
                      <TechChip id={id} interactive />
                    </StaggerItem>
                  ))}
                </Stagger>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
