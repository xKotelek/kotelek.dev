import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SocialIcon from "@/components/SocialIcon";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { NAV_LINKS, SITE, SOCIALS } from "@/lib/site";
import { getVersions } from "@/lib/versions";

export default function Footer() {
  const versions = getVersions();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto">
      <div className="page-container">
        <div className="hairline" />
        <Stagger stagger={0.06} amount={0.4} className="grid grid-cols-2 gap-x-6 gap-y-9 py-10 sm:grid-cols-[1.4fr_1fr_1fr] sm:gap-10 sm:py-14">
          <StaggerItem className="col-span-2 flex flex-col gap-4 sm:col-span-1">
            <Link href="/" className="flex w-fit items-center gap-3">
              <Image
                src="/memoji.png"
                alt=""
                width={72}
                height={72}
                className="size-9 rounded-full bg-surface-3 ring-1 ring-white/10"
              />
              <span className="flex flex-col leading-tight">
                <span className="font-semibold tracking-tight">xKotelek</span>
                <span className="text-sm text-subtle">{SITE.role}</span>
              </span>
            </Link>
            <a
              href={`mailto:${SITE.email}`}
              className="link-underline w-fit text-sm text-muted transition-colors hover:text-fg"
            >
              {SITE.email}
            </a>
          </StaggerItem>

          <StaggerItem as="nav" aria-label="Footer">
            <p className="eyebrow mb-4">Pages</p>
            <ul className="flex flex-col gap-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-underline text-muted transition-colors hover:text-fg">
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
            <p className="eyebrow mb-4">Elsewhere</p>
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
          <p>© {year} xKotelek</p>
          <p className="font-mono text-xs">
            Built with Next.js {versions.next} &amp; Tailwind CSS {versions.tailwind}
          </p>
        </div>
      </div>
    </footer>
  );
}
