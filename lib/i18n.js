export const LOCALES = ["en", "pl"];

export const OG_LOCALE = { en: "en_US", pl: "pl_PL" };

export const PAIRS = [
  ["/", "/pl"],
  ["/contact", "/pl/kontakt"],
  ["/services", "/pl/uslugi"],
  ["/services/websites", "/pl/uslugi/strony-internetowe"],
  ["/services/web-applications", "/pl/uslugi/aplikacje-webowe"],
  ["/services/stripe-payments", "/pl/uslugi/platnosci-stripe"],
  ["/services/ecommerce", "/pl/uslugi/sklepy-internetowe"],
  ["/services/frontend-backend", "/pl/uslugi/frontend-i-backend"],
  ["/services/ios-apps", "/pl/uslugi/aplikacje-ios"],
  ["/services/discord-bots", "/pl/uslugi/boty-discord"],
  ["/projects/solidlayer", "/pl/projekty/solidlayer"],
  ["/projects/kampery", "/pl/projekty/kampery"],
  ["/privacy", "/pl/prywatnosc"],
];

export function localeOf(path) {
  return path === "/pl" || path.startsWith("/pl/") ? "pl" : "en";
}

export function counterpart(path) {
  const pair = PAIRS.find(([en, pl]) => en === path || pl === path);
  if (!pair) return null;
  return localeOf(path) === "pl" ? pair[0] : pair[1];
}

export function languageAlternates(path) {
  const pair = PAIRS.find(([en, pl]) => en === path || pl === path);
  if (!pair) return undefined;
  return { en: pair[0], pl: pair[1], "x-default": pair[0] };
}
