import { Activity, ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import CopyEmail from "@/components/contact/CopyEmail";
import SocialIcon from "@/components/SocialIcon";
import { pageMetadata, SITE, SOCIALS } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Got a project, an idea or a job offer? Send xKotelek a message and get a reply by email.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 sm:pb-32 sm:pt-44">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="bg-glow-top pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px]" />

      <div className="page-container grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <p className="eyebrow enter" style={{ "--d": "50ms" }}>
            <span className="eyebrow-line" aria-hidden="true" />
            Contact
          </p>
          <h1 className="text-title mt-5 pb-2">
            <span className="line-mask">
              <span className="text-gradient" style={{ "--d": "100ms" }}>
                Let&apos;s work
              </span>
            </span>
            <span className="line-mask">
              <span className="text-gradient" style={{ "--d": "150ms" }}>
                together.
              </span>
            </span>
          </h1>
          <p className="text-lead enter mt-5 max-w-md" style={{ "--d": "160ms" }}>
            Got a project, an idea or a job offer? Drop me a message and I&apos;ll reply to your email.
          </p>

          <div className="enter mt-10 flex flex-col gap-8" style={{ "--d": "225ms" }}>
            <div>
              <p className="eyebrow">Email</p>
              <div className="mt-3">
                <CopyEmail email={SITE.email} />
              </div>
            </div>

            <div>
              <p className="eyebrow">Elsewhere</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {SOCIALS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm group"
                    >
                      <SocialIcon name={social.icon} size={15} />
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={SITE.status}
              target="_blank"
              rel="noopener noreferrer"
              className="status-pill group w-fit"
            >
              <Activity className="size-3.5 text-accent-soft" aria-hidden="true" />
              Service status
              <ArrowUpRight className="btn-arrow btn-arrow-diag size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="enter" style={{ "--d": "175ms" }}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
