import { PAIRS, languageAlternates } from "@/lib/i18n";
import { caseStudyPath, hasCaseStudy } from "@/lib/case-studies";
import { PROJECTS } from "@/lib/projects";
import { abs } from "@/lib/seo";

export default function sitemap() {
  const paths = [
    ...PAIRS.flat(),
    ...PROJECTS.filter((p) => hasCaseStudy(p.slug)).map((p) => caseStudyPath(p.slug)),
  ];

  return [...new Set(paths)].map((path) => {
    const languages = languageAlternates(path);
    return {
      url: abs(path),
      ...(languages
        ? { alternates: { languages: Object.fromEntries(Object.entries(languages).map(([k, v]) => [k, abs(v)])) } }
        : {}),
    };
  });
}
