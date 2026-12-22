import SiteShell from "@/components/SiteShell";
import NotFound from "./(en)/not-found";
import { SITE } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: `Page not found · ${SITE.author}`,
  description: "This page does not exist or has moved. Go back to the home page, browse the projects or get in touch.",
  openGraph: null,
  twitter: null,
  icons: { icon: "/favicon.ico", apple: "/icon.png" },
};

export const viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
};

export default function GlobalNotFound() {
  return (
    <SiteShell lang="en">
      <NotFound withPolish />
    </SiteShell>
  );
}
