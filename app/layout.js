import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import CursorComponent from "@/components/CursorComponent";
import IntroLoader, { INTRO_SCRIPT } from "@/components/IntroLoader";
import { SITE } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const defaultTitle = `${SITE.author} · ${SITE.role}`;

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: defaultTitle, template: `%s · ${SITE.author}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.author, url: SITE.url }],
  creator: SITE.author,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.ico", apple: "/icon.png" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    title: defaultTitle,
    description: SITE.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: SITE.description,
  },
};

export const viewport = {
  themeColor: "#08080a",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body>
        <IntroLoader />
        <Providers>
          <CursorComponent />
          <div id="site-root" className="relative flex min-h-dvh flex-col overflow-x-clip">
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-surface-2 focus:px-4 focus:py-2 focus:text-sm"
            >
              Skip to content
            </a>
            <Nav />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
        <noscript>
          <div className="noscript-message">
            Some interactions on this site need JavaScript. The content still works without it.
          </div>
        </noscript>
        <Analytics />
      </body>
    </html>
  );
}
