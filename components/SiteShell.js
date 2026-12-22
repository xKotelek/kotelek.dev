import "@/app/globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import CursorComponent from "@/components/CursorComponent";
import CookieConsent from "@/components/CookieConsent";
import JsonLd from "@/components/JsonLd";
import IntroLoader, { INTRO_SCRIPT, MEMOJI } from "@/components/IntroLoader";
import { geistSans, geistMono } from "@/lib/fonts";
import { siteGraph } from "@/lib/seo";
import { NAV } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { COUNTERPARTS, HOME, PROJECTS_INDEX, localeOf } from "@/lib/i18n";

const COPY = {
  en: {
    skip: "Skip to content",
    noscript: "Some interactions on this site need JavaScript. The content still works without it.",
  },
  pl: {
    skip: "Przejdź do treści",
    noscript: "Część interakcji na tej stronie wymaga JavaScriptu. Treść działa również bez niego.",
  },
};

export default function SiteShell({ lang = "en", children }) {
  const copy = COPY[lang];
  const warm = [...new Set([...NAV[lang].map((l) => l.href), ...SERVICES.map((s) => s[lang].path)])].filter(
    (href) => localeOf(href) === lang
  );
  return (
    <html lang={lang} className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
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
              {copy.skip}
            </a>
            <Nav
              lang={lang}
              memoji={MEMOJI}
              links={NAV[lang]}
              home={HOME}
              projects={PROJECTS_INDEX}
              counterparts={COUNTERPARTS}
              warm={warm}
            />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer lang={lang} memoji={MEMOJI} />
          </div>
        </Providers>
        <noscript>
          <div className="noscript-message">{copy.noscript}</div>
        </noscript>
        <CookieConsent lang={lang} />
        <JsonLd data={siteGraph(lang)} />
      </body>
    </html>
  );
}
