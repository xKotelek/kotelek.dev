import SiteShell from "@/components/SiteShell";
import { LOCALES, OG_LOCALE } from "@/lib/i18n";
import { SITE, OG_IMAGE, OG_IMAGE_PL } from "@/lib/site";

const defaultTitle = `${SITE.author} · ${SITE.role}`;

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const description = lang === "pl" ? SITE.descriptionPl : SITE.description;
  const image = lang === "pl" ? OG_IMAGE_PL : OG_IMAGE;
  return {
    metadataBase: new URL(SITE.url),
    title: { default: defaultTitle, template: `%s · ${SITE.author}` },
    description,
    applicationName: SITE.name,
    authors: [{ name: SITE.author, url: SITE.url }],
    creator: SITE.author,
    icons: { icon: "/favicon.ico", apple: "/icon.png" },
    openGraph: {
      type: "website",
      url: "/",
      siteName: SITE.name,
      title: defaultTitle,
      description,
      locale: OG_LOCALE[lang],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description,
      images: [image.url],
    },
  };
}

export const viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
};

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  return <SiteShell lang={lang}>{children}</SiteShell>;
}
