import { SERVICES, SERVICES_HUB, SERVICE_UI } from "@/lib/services";
import { PERSON_ID, abs, breadcrumbLd } from "@/lib/seo";

const homePath = (lang) => (lang === "pl" ? "/pl" : "/");

export function hubCrumbs(lang) {
  const ui = SERVICE_UI[lang];
  return [
    { name: ui.home, path: homePath(lang) },
    { name: ui.services, path: SERVICES_HUB[lang].path },
  ];
}

export function serviceCrumbs(service, lang) {
  return [...hubCrumbs(lang), { name: service[lang].title, path: service[lang].path }];
}

export function hubLd(lang) {
  const hub = SERVICES_HUB[lang];
  return [
    breadcrumbLd(hubCrumbs(lang)),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: hub.metaTitle,
      url: abs(hub.path),
      itemListElement: SERVICES.map((service, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: service[lang].title,
        url: abs(service[lang].path),
      })),
    },
  ];
}

export function serviceLd(service, lang) {
  const copy = service[lang];
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${abs(copy.path)}#service`,
      name: copy.title,
      description: copy.description,
      serviceType: copy.serviceType,
      url: abs(copy.path),
      inLanguage: lang === "pl" ? "pl-PL" : "en-US",
      provider: { "@id": PERSON_ID },
    },
    breadcrumbLd(serviceCrumbs(service, lang)),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: copy.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];
}
