import SiteShell from "@/components/SiteShell";
import ByPathLocale from "@/app/_components/ByPathLocale";
import NotFoundView from "@/app/_components/NotFoundView";
import { NOT_FOUND_META } from "./[lang]/not-found";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = {
  metadataBase: new URL(SITE.url),
  openGraph: null,
  twitter: null,
  icons: { icon: "/favicon.ico", apple: "/icon.png" },
};

export const viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
};

function LocalizedNotFound({ lang }) {
  const meta = NOT_FOUND_META[lang];
  return (
    <SiteShell lang={lang}>
      <title>{`${meta.title} · ${SITE.author}`}</title>
      <meta name="description" content={meta.description} />
      <NotFoundView lang={lang} withPolish={lang === "en"} />
    </SiteShell>
  );
}

export default function GlobalNotFound() {
  return <ByPathLocale en={<LocalizedNotFound lang="en" />} pl={<LocalizedNotFound lang="pl" />} />;
}
