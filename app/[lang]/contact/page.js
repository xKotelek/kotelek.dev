import { Activity, ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import CopyEmail from "@/components/contact/CopyEmail";
import JsonLd from "@/components/JsonLd";
import SocialIcon from "@/components/SocialIcon";
import { onlyIn } from "@/lib/i18n";
import { pageMetadata, SITE, SOCIALS } from "@/lib/site";
import { PERSON_ID, WEBSITE_ID, abs } from "@/lib/seo";

const DESCRIPTION =
  "Need a website, web app, online store or Stripe integration? Send xKotelek a message through the form or by email and get a reply to your inbox.";

export const metadata = pageMetadata({
  title: "Contact: Websites, Web Apps & Stripe Projects",
  description: DESCRIPTION,
  path: "/contact",
});

export const generateStaticParams = onlyIn("en");

const CONTACT_LD = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${abs("/contact")}#webpage`,
  url: abs("/contact"),
  name: "Contact xKotelek",
  description: DESCRIPTION,
  inLanguage: "en-US",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": PERSON_ID },
  mainEntity: { "@id": PERSON_ID },
};

const DETAILS = [
  "What you want to build: a website, a web app, an online store or payments",
  "Links to your current site or examples you like",
  "Your timeline and anything already decided, such as hosting or payment providers",
];

export default function ContactPage() {
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 sm:pb-32 sm:pt-44">
      <JsonLd data={CONTACT_LD} />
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
            </span>{" "}
            <span className="line-mask">
              <span className="text-gradient" style={{ "--d": "150ms" }}>
                together.
              </span>
            </span>
          </h1>
          <p className="text-lead enter mt-5 max-w-md" style={{ "--d": "160ms" }}>
            Need a website for your business, a web application, an online store or Stripe payments? Tell me
            about it and I&apos;ll reply to your email. Job offers and other ideas are welcome too.
          </p>

          <div className="enter mt-10 flex flex-col gap-8" style={{ "--d": "225ms" }}>
            <div>
              <p className="eyebrow">Email</p>
              <div className="mt-3">
                <CopyEmail email={SITE.email} />
              </div>
            </div>

            <div>
              <h2 className="eyebrow">Helpful to include</h2>
              <ul className="mt-3 flex max-w-md flex-col gap-2 text-[15px] leading-relaxed text-muted">
                {DETAILS.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] size-1 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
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
          <ContactForm lang="en" />
        </div>
      </div>
    </section>
  );
}
