import { OG_LOCALE, languageAlternates } from "@/lib/i18n";

export const SITE = {
  url: "https://www.kotelek.dev",
  name: "kotelek.dev",
  author: "xKotelek",
  role: "Frontend & Backend Developer",
  description:
    "xKotelek is a frontend and backend developer building web products like quickshop and quickpay, and websites for clients.",
  descriptionPl:
    "xKotelek, programista frontend i backend. Tworzę strony internetowe dla firm, aplikacje webowe i integracje płatności Stripe w Next.js.",
  email: "contact@kotelek.dev",
  status: "https://status.kotelek.dev",
};

export const NAV = {
  en: [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ],
  pl: [
    { href: "/pl", label: "Start" },
    { href: "/pl/projekty", label: "Projekty" },
    { href: "/pl/uslugi", label: "Usługi" },
    { href: "/pl/kontakt", label: "Kontakt" },
  ],
};

export const NAV_LINKS = NAV.en;

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/xKotelek", icon: "github" },
  { label: "Discord", href: "https://discord.com/users/803159847641284640", icon: "discord" },
  { label: "YouTube", href: "https://youtube.com/@xKotelek", icon: "youtube" },
];

export const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "xKotelek, frontend and backend developer" };

export const OG_IMAGE_PL = { url: "/og/pl", width: 1200, height: 630, alt: "xKotelek, programista frontend i backend" };

export function pageMetadata({ title, description, path, lang = "en", image, type = "website", publishedTime, modifiedTime, noindex }) {
  const fullTitle = title ? `${title} · ${SITE.author}` : `${SITE.author} · ${SITE.role}`;
  const images = [image ?? (lang === "pl" ? OG_IMAGE_PL : OG_IMAGE)];
  return {
    title: title ?? { absolute: fullTitle },
    description,
    alternates: { canonical: path, languages: languageAlternates(path) },
    openGraph: {
      type,
      url: path,
      siteName: SITE.name,
      title: fullTitle,
      description,
      locale: OG_LOCALE[lang],
      alternateLocale: languageAlternates(path) ? OG_LOCALE[lang === "en" ? "pl" : "en"] : undefined,
      images,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: images.map((i) => i.url),
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
