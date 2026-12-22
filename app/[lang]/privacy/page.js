import Link from "next/link";
import { PrivacySettingsButton } from "@/components/CookieConsent";
import { onlyIn } from "@/lib/i18n";
import { pageMetadata, SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How kotelek.dev handles your data: what the contact form sends by email, optional cookieless Vercel Web Analytics after consent, and hosting on Vercel.",
  path: "/privacy",
});

export const generateStaticParams = onlyIn("en");

const email = (
  <a href={`mailto:${SITE.email}`} className="link-underline text-fg">
    {SITE.email}
  </a>
);

const SECTIONS = [
  {
    id: "controller",
    title: "Who is responsible",
    body: [
      <p key="1">
        kotelek.dev is run by me, xKotelek, a frontend and backend developer. I am the controller of the personal data
        described on this page. For anything about your data, write to {email}.
      </p>,
    ],
  },
  {
    id: "contact-form",
    title: "Contact form and email",
    body: [
      <p key="1">
        When you send a message through the <Link href="/contact" className="link-underline text-fg">contact form</Link>,
        your name, email address, subject and message go to the site&apos;s server, which emails them to me. That
        email also contains the date and time it was sent and your IP address. The address you entered receives a
        confirmation email. Both emails are delivered through the email provider set up for this site.
      </p>,
      <p key="2">
        To filter out spam, the form has a hidden field that people do not fill in and records when the form was
        opened. The server also counts how many messages each IP address sends within 10 minutes. That count is kept
        only in the server&apos;s memory, not in a database.
      </p>,
      <p key="3">
        I use this information only to read and answer your message. The legal basis is taking steps at your request
        before a possible contract (Art. 6(1)(b) GDPR) and my legitimate interest in replying to messages and
        preventing spam (Art. 6(1)(f) GDPR). Messages stay in my mailbox while they are needed for our conversation
        or a project that follows from it, and you can ask me to delete them at any time. If you email me directly,
        the same applies.
      </p>,
    ],
  },
  {
    id: "analytics",
    title: "Analytics",
    body: [
      <p key="1">
        This site can use Vercel Web Analytics to count page views. It loads only after you accept it in the
        analytics banner. If you decline or ignore the banner, it does not load. Vercel Web Analytics does not use
        cookies.
      </p>,
      <p key="2">
        Your choice is saved in your browser&apos;s local storage under the key xk-consent, so the banner does not
        return on every page. The site itself sets no cookies. You can change your choice at any time with the
        Privacy settings button in the footer or the one below. The legal basis is your consent (Art. 6(1)(a) GDPR), and
        withdrawing it does not affect anything counted before.
      </p>,
      <PrivacySettingsButton key="3" lang="en" className="btn btn-secondary btn-sm mt-1 w-fit" />,
    ],
  },
  {
    id: "hosting",
    title: "Hosting",
    body: [
      <p key="1">
        The site is hosted on Vercel. When you open a page, your browser connects to Vercel&apos;s servers, which,
        like any web server, process technical data such as your IP address and browser details to deliver the page
        and keep the service secure. The legal basis is my legitimate interest in running a working and secure
        website (Art. 6(1)(f) GDPR).
      </p>,
    ],
  },
  {
    id: "third-parties",
    title: "Fonts and other services",
    body: [
      <p key="1">
        Fonts are served from kotelek.dev itself, so your browser does not contact Google Fonts. Links to GitHub,
        Discord, YouTube and project websites take you to services with their own privacy policies. Nothing from
        them loads until you click.
      </p>,
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    body: [
      <p key="1">
        Under the GDPR you can ask for access to your data, its correction or deletion, restriction of processing
        and a copy of the data you gave me, and you can object to processing based on legitimate interest. Write to{" "}
        {email}. You can also lodge a complaint with a data protection supervisory authority, for example the one in
        the country where you live.
      </p>,
    ],
  },
  {
    id: "changes",
    title: "Changes",
    body: [
      <p key="1">
        If the site starts handling data differently, I will update this page. Last updated: 22 December 2026.
      </p>,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pb-12 pt-32 sm:pb-16 sm:pt-44">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden="true" className="bg-glow-top pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px]" />
        <div className="page-container">
          <p className="eyebrow enter" style={{ "--d": "50ms" }}>
            <span className="eyebrow-line" aria-hidden="true" />
            Privacy
          </p>
          <h1 className="text-title mt-5 max-w-3xl pb-2">
            <span className="line-mask">
              <span className="text-gradient" style={{ "--d": "100ms" }}>
                Privacy policy
              </span>
            </span>
          </h1>
          <p className="text-lead enter mt-5 max-w-2xl" style={{ "--d": "160ms" }}>
            What happens to your data on kotelek.dev. In short: the contact form sends me an email, analytics run
            only if you agree, and the site sets no cookies.
          </p>
        </div>
      </section>

      <div className="page-container pb-24 sm:pb-32">
        <div className="enter max-w-3xl" style={{ "--d": "225ms" }}>
          {SECTIONS.map((section) => (
            <section
              key={section.id}
              aria-labelledby={section.id}
              className="flex flex-col gap-4 border-t border-line py-8 first:border-t-0 first:pt-0"
            >
              <h2 id={section.id} className="text-[22px] font-semibold tracking-[-0.025em] sm:text-2xl">
                {section.title}
              </h2>
              <div className="flex flex-col gap-4 text-[16px] leading-[1.75] text-muted">{section.body}</div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
