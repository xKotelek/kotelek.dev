import { PAIRS, languageAlternates } from "@/lib/i18n";
import { PROJECTS } from "@/lib/projects";
import { SERVICES } from "@/lib/services";
import { abs } from "@/lib/seo";

const BASE_PATHS = ["/", "/projects", "/contact", "/privacy"];

function priorityOf(path) {
  if (path === "/" || path === "/pl") return 1;
  if (path === "/privacy" || path === "/pl/prywatnosc") return 0.3;
  return 0.8;
}

export default function sitemap() {
  const lastModified = new Date();
  const paths = [
    ...BASE_PATHS,
    ...PAIRS.flat(),
    ...SERVICES.flatMap((s) => [s.en.path, s.pl.path]),
    ...PROJECTS.map((p) => `/projects/${p.slug}`),
  ];

  return [...new Set(paths)].map((path) => {
    const languages = languageAlternates(path);
    return {
      url: abs(path),
      lastModified,
      changeFrequency: "monthly",
      priority: priorityOf(path),
      ...(languages
        ? { alternates: { languages: Object.fromEntries(Object.entries(languages).map(([k, v]) => [k, abs(v)])) } }
        : {}),
    };
  });
}
