import { Activity, ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import CopyEmail from "@/components/contact/CopyEmail";
import JsonLd from "@/components/JsonLd";
import SocialIcon from "@/components/SocialIcon";
import { onlyIn } from "@/lib/i18n";
import { pageMetadata, SITE, SOCIALS } from "@/lib/site";
import { PERSON_ID, WEBSITE_ID, abs } from "@/lib/seo";

const DESCRIPTION =
  "Potrzebujesz strony internetowej, aplikacji webowej, sklepu lub płatności Stripe? Napisz przez formularz albo e-mailem, a odpowiem na twój adres.";

export const metadata = pageMetadata({
  title: "Kontakt: wycena strony, aplikacji lub sklepu",
  description: DESCRIPTION,
  path: "/pl/kontakt",
  lang: "pl",
});

export const generateStaticParams = onlyIn("pl");

const CONTACT_LD = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${abs("/pl/kontakt")}#webpage`,
  url: abs("/pl/kontakt"),
  name: "Kontakt z xKotelkiem",
  description: DESCRIPTION,
  inLanguage: "pl-PL",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": PERSON_ID },
  mainEntity: { "@id": PERSON_ID },
};

const DETAILS = [
  "Co chcesz zbudować: stronę, aplikację webową, sklep internetowy czy płatności",
  "Linki do obecnej strony albo przykładów, które ci się podobają",
  "Termin i to, co już jest ustalone, na przykład hosting lub operator płatności",
];

export default function ContactPagePl() {
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 sm:pb-32 sm:pt-44">
      <JsonLd data={CONTACT_LD} />
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="bg-glow-top pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px]" />

      <div className="page-container grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <p className="eyebrow enter" style={{ "--d": "50ms" }}>
            <span className="eyebrow-line" aria-hidden="true" />
            Kontakt
          </p>
          <h1 className="text-title mt-5 pb-2">
            <span className="line-mask">
              <span className="text-gradient" style={{ "--d": "100ms" }}>
                Popracujmy
              </span>
            </span>{" "}
            <span className="line-mask">
              <span className="text-gradient" style={{ "--d": "150ms" }}>
                razem.
              </span>
            </span>
          </h1>
          <p className="text-lead enter mt-5 max-w-md" style={{ "--d": "160ms" }}>
            Potrzebujesz strony internetowej dla firmy, aplikacji webowej, sklepu internetowego albo płatności
            Stripe? Opisz, czego szukasz, a odpowiem na twój e-mail. Oferty pracy i inne pomysły też są mile
            widziane.
          </p>

          <div className="enter mt-10 flex flex-col gap-8" style={{ "--d": "225ms" }}>
            <div>
              <p className="eyebrow">E-mail</p>
              <div className="mt-3">
                <CopyEmail email={SITE.email} lang="pl" />
              </div>
            </div>

            <div>
              <h2 className="eyebrow">Co warto napisać</h2>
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
              <p className="eyebrow">Znajdziesz mnie też tu</p>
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
              Status usług
              <ArrowUpRight className="btn-arrow btn-arrow-diag size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="enter" style={{ "--d": "175ms" }}>
          <ContactForm lang="pl" />
        </div>
      </div>
    </section>
  );
}
