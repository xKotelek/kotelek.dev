import { HOME, PAIRS, languageAlternates } from "@/lib/i18n";
import { caseStudyPath, hasCaseStudy } from "@/lib/case-studies";
import { PROJECTS } from "@/lib/projects";
import { abs } from "@/lib/seo";

const LOW_PRIORITY = new Set(["/privacy", "/pl/prywatnosc"]);

function priorityOf(path) {
  if (path === HOME.en || path === HOME.pl) return 1;
  if (LOW_PRIORITY.has(path)) return 0.3;
  return 0.8;
}

export default function sitemap() {
  const lastModified = new Date();
  const paths = [
    ...PAIRS.flat(),
    ...PROJECTS.filter((p) => hasCaseStudy(p.slug)).map((p) => caseStudyPath(p.slug)),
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
