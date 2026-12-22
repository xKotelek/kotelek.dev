import { PL_CASE_STUDIES, caseStudyPath, hasCaseStudy } from "@/lib/case-studies";
import { SERVICES, SERVICES_HUB } from "@/lib/services";

export const LOCALES = ["en", "pl"];

export const OG_LOCALE = { en: "en_US", pl: "pl_PL" };

export const HOME = { en: "/", pl: "/pl" };

export const PROJECTS_INDEX = { en: "/projects", pl: "/pl/projekty" };

export const isLocale = (value) => LOCALES.includes(value);

export const PAIRS = [
  [HOME.en, HOME.pl],
  [PROJECTS_INDEX.en, PROJECTS_INDEX.pl],
  ...PL_CASE_STUDIES.filter((slug) => hasCaseStudy(slug, "en")).map((slug) => [
    caseStudyPath(slug, "en"),
    caseStudyPath(slug, "pl"),
  ]),
  [SERVICES_HUB.en.path, SERVICES_HUB.pl.path],
  ...SERVICES.map((service) => [service.en.path, service.pl.path]),
  ["/contact", "/pl/kontakt"],
  ["/privacy", "/pl/prywatnosc"],
];

export const COUNTERPARTS = Object.fromEntries(PAIRS.flatMap(([en, pl]) => [[en, pl], [pl, en]]));

export function localeOf(path) {
  return path === "/pl" || path.startsWith("/pl/") ? "pl" : "en";
}

export function counterpart(path) {
  return COUNTERPARTS[path] ?? null;
}

export function languageAlternates(path) {
  const pair = PAIRS.find(([en, pl]) => en === path || pl === path);
  if (!pair) return undefined;
  return { en: pair[0], pl: pair[1], "x-default": pair[0] };
}

export function onlyIn(lang) {
  return function generateStaticParams({ params }) {
    return params?.lang === lang ? [{ lang }] : [];
  };
}
