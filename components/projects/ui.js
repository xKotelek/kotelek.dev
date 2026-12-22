const EN = {
  locale: "en-US",
  kind: { product: "Own product", client: "Client website", app: "Client app" },
  details: "Details",
  viewDetails: (name) => `${name}: view project details`,
  visitSite: "Visit site",
  open: (name) => `Open ${name}`,
  close: "Close project details",
  caseStudy: "Full case study",
  overview: "Overview",
  features: "Key features",
  type: "Type",
  client: "Client",
  website: "Website",
  platforms: "Platforms",
  availableOn: "Available on",
  stack: "Stack",
  downloads: "Downloads",
  iphone: "iPhone",
  android: "Android",
  screenshot: "Screenshot",
  of: "of",
  prev: "Previous screenshot",
  next: "Next screenshot",
  shots: "Screenshots",
  show: (i, alt) => `Show screenshot ${i}: ${alt}`,
  store: (name, store) => `${name} on ${store}`,
};

const PL = {
  locale: "pl-PL",
  kind: { product: "Własny produkt", client: "Strona dla klienta", app: "Aplikacja dla klienta" },
  details: "Szczegóły",
  viewDetails: (name) => `${name}: zobacz szczegóły projektu`,
  visitSite: "Zobacz stronę",
  open: (name) => `Otwórz ${name}`,
  close: "Zamknij szczegóły projektu",
  caseStudy: "Pełny opis projektu",
  overview: "Opis",
  features: "Najważniejsze funkcje",
  type: "Rodzaj",
  client: "Klient",
  website: "Strona",
  platforms: "Platformy",
  availableOn: "Do pobrania w",
  stack: "Technologie",
  downloads: "Pobrania",
  iphone: "iPhone",
  android: "Android",
  screenshot: "Zrzut ekranu",
  of: "z",
  prev: "Poprzedni zrzut ekranu",
  next: "Następny zrzut ekranu",
  shots: "Zrzuty ekranu",
  show: (i, alt) => `Pokaż zrzut ekranu ${i}: ${alt}`,
  store: (name, store) => `${name} w ${store}`,
};

export function projectUi(lang = "en") {
  return lang === "pl" ? PL : EN;
}

export function kindOf(project) {
  if (project.kind === "product") return "product";
  return project.platform === "mobile" ? "app" : "client";
}

export function fanItems(project) {
  if (project.platform !== "mobile") return (project.phones ?? []).slice(0, 3).map((shot) => ({ ...shot, device: "ios" }));
  const ios = project.shots.map((shot) => ({ ...shot, device: "ios" }));
  const android = (project.androidShots ?? []).map((shot) => ({ ...shot, device: "android" }));
  if (!android.length) return ios.slice(0, 3);
  return [ios[0], ios[1] ?? android[1], android[0]].filter(Boolean);
}
