import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SocialIcon from "@/components/SocialIcon";
import { PrivacySettingsButton } from "@/components/CookieConsent";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { NAV, SITE, SOCIALS } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { getVersions } from "@/lib/versions";

const COPY = {
  en: {
    home: "/",
    role: SITE.role,
    nav: "Footer",
    pages: "Pages",
    services: "Services",
    elsewhere: "Elsewhere",
    privacy: "Privacy policy",
    privacyHref: "/privacy",
    built: (v) => `Built with Next.js ${v.next} & Tailwind CSS ${v.tailwind}`,
  },
  pl: {
    home: "/pl",
    role: "Programista frontend i backend",
    nav: "Stopka",
    pages: "Strony",
    services: "Usługi",
    elsewhere: "W sieci",
    privacy: "Polityka prywatności",
    privacyHref: "/pl/prywatnosc",
    built: (v) => `Zbudowane na Next.js ${v.next} i Tailwind CSS ${v.tailwind}`,
  },
};

const LINK = "link-underline text-muted transition-colors hover:text-fg";

export default function Footer({ lang = "en", memoji = "/memoji.png" }) {
  const versions = getVersions();
  const year = new Date().getFullYear();
  const copy = COPY[lang] ?? COPY.en;

  return (
    <footer className="relative mt-auto">
      <div className="page-container">
        <div className="hairline" />
        <Stagger
          stagger={0.06}
          amount={0.4}
          className="grid grid-cols-2 gap-x-6 gap-y-9 py-10 sm:grid-cols-3 sm:gap-10 sm:py-14 lg:grid-cols-[1.3fr_0.8fr_1.2fr_0.8fr]"
        >
          <StaggerItem className="col-span-2 flex flex-col gap-4 sm:col-span-3 lg:col-span-1">
            <Link href={copy.home} className="flex w-fit items-center gap-3">
              <Image
                src={memoji}
                alt=""
                width={72}
                height={72}
                className="size-9 rounded-full bg-surface-3 ring-1 ring-white/10"
              />
              <span className="flex flex-col leading-tight">
                <span className="font-semibold tracking-tight">xKotelek</span>
                <span className="text-sm text-subtle">{copy.role}</span>
              </span>
            </Link>
            <a
              href={`mailto:${SITE.email}`}
              className="link-underline w-fit text-sm text-muted transition-colors hover:text-fg"
            >
              {SITE.email}
            </a>
          </StaggerItem>

          <StaggerItem as="nav" aria-label={copy.nav}>
            <p className="eyebrow mb-4">{copy.pages}</p>
            <ul className="flex flex-col gap-2.5 text-sm">
              {NAV[lang].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={SITE.status}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-muted transition-colors hover:text-fg"
                >
                  Status
                  <ArrowUpRight className="btn-arrow btn-arrow-diag size-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </StaggerItem>

          <StaggerItem>
            <p className="eyebrow mb-4">{copy.services}</p>
            <ul className="flex flex-col gap-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link href={service[lang].path} className={LINK}>
                    {service[lang].title}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <p className="eyebrow mb-4">{copy.elsewhere}</p>
            <ul className="flex flex-col gap-2.5 text-sm">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-muted transition-colors hover:text-fg"
                  >
                    <SocialIcon name={social.icon} size={16} />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>
        </Stagger>

        <div className="flex flex-col gap-2 border-t border-line py-6 text-[13px] text-subtle sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>© {year} xKotelek</p>
            <Link href={copy.privacyHref} className="link-underline w-fit transition-colors hover:text-fg">
              {copy.privacy}
            </Link>
            <PrivacySettingsButton lang={lang} className="link-underline w-fit transition-colors hover:text-fg" />
          </div>
          <p className="font-mono text-xs">{copy.built(versions)}</p>
        </div>
      </div>
    </footer>
  );
}
