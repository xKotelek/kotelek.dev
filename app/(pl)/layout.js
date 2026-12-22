import SiteShell from "@/components/SiteShell";
import { SITE, OG_IMAGE_PL } from "@/lib/site";

const defaultTitle = `${SITE.author} · ${SITE.role}`;

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: defaultTitle, template: `%s · ${SITE.author}` },
  description: SITE.descriptionPl,
  applicationName: SITE.name,
  authors: [{ name: SITE.author, url: SITE.url }],
  creator: SITE.author,
  icons: { icon: "/favicon.ico", apple: "/icon.png" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    title: defaultTitle,
    description: SITE.descriptionPl,
    locale: "pl_PL",
    images: [OG_IMAGE_PL],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: SITE.descriptionPl,
    images: [OG_IMAGE_PL.url],
  },
};

export const viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return <SiteShell lang="pl">{children}</SiteShell>;
}
