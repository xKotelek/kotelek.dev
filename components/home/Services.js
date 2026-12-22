import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { SERVICES } from "@/lib/services";

const COPY = {
  en: {
    eyebrow: "Services",
    title: "What I can build for you.",
    description:
      "Freelance development for companies, startups and creators: Next.js and React on the web with Node.js, PostgreSQL and Stripe behind it, plus native iOS apps and Discord bots.",
    all: "All services",
    allHref: "/services",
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
      "Jako programista Next.js i React przyjmuję zlecenia od firm, startupów i twórców: strony i aplikacje webowe z Node.js, PostgreSQL i Stripe, a także aplikacje iOS i boty Discord.",
    all: "Wszystkie usługi",
    allHref: "/pl/uslugi",
    unsure: {
      title: "Nie wiesz, czego potrzebujesz?",
      text: "Opisz swój projekt w kilku zdaniach, a podpowiem, od czego zacząć.",
      cta: "Napisz do mnie",
      href: "/pl/kontakt",
    },
  },
};

export default function Services({ lang = "en" }) {
  const t = COPY[lang];

  return (
    <section aria-labelledby="services-title" className="page-container py-20 sm:py-28">
      <SectionHeader
        id="services-title"
        index="02"
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
        action={
          <Link href={t.allHref} className="btn btn-secondary group">
            {t.all}
            <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
          </Link>
        }
      />
      <Stagger as="ul" stagger={0.06} delay={0.06} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service, i) => {
          const page = service[lang];
          return (
            <StaggerItem as="li" key={service.slug} className="flex">
              <Link
                href={page.path}
                className="panel group relative flex w-full flex-col p-6 transition-[box-shadow,background-color] duration-250 ease-in-out hover:bg-white/[0.035] hover:shadow-[inset_0_0_0_1px_rgb(164_107_255/0.35)] sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    aria-hidden="true"
                    className="grid size-8 place-items-center rounded-full bg-white/[0.04] text-muted shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)] transition-[color,background-color,rotate] duration-300 ease-in-out group-hover:rotate-45 group-hover:bg-accent group-hover:text-white"
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em]">{page.title}</h3>
                {page.summary && <p className="mt-2 text-[15px] leading-relaxed text-muted">{page.summary}</p>}
              </Link>
            </StaggerItem>
          );
        })}
        <StaggerItem as="li" className="flex">
          <div className="relative flex w-full flex-col justify-between gap-6 rounded-[var(--radius-panel)] border border-dashed border-line-strong p-6 sm:p-7">
            <div>
              <p className="text-xl font-semibold tracking-[-0.025em]">{t.unsure.title}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{t.unsure.text}</p>
            </div>
            <Link href={t.unsure.href} className="btn btn-secondary btn-sm group w-fit">
              {t.unsure.cta}
              <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
            </Link>
          </div>
        </StaggerItem>
      </Stagger>
    </section>
  );
}
