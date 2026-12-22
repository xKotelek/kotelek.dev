import { SITE, SOCIALS } from "@/lib/site";

export const PERSON_ID = `${SITE.url}/#person`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export const abs = (path) => (path.startsWith("http") ? path : `${SITE.url}${path === "/" ? "" : path}`);

export function personLd() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE.author,
    alternateName: "Kotelek",
    url: SITE.url,
    image: abs("/memoji.png"),
    jobTitle: SITE.role,
    email: `mailto:${SITE.email}`,
    sameAs: SOCIALS.map((s) => s.href),
    knowsAbout: ["Next.js", "React", "JavaScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Prisma", "Stripe", "Swift", "Web performance"],
  };
}

export function websiteLd(lang = "en") {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    inLanguage: lang === "pl" ? ["pl-PL", "en-US"] : ["en-US", "pl-PL"],
    publisher: { "@id": PERSON_ID },
  };
}

export function siteGraph(lang = "en") {
  return { "@context": "https://schema.org", "@graph": [personLd(), websiteLd(lang)] };
}

export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}
