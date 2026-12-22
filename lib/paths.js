export function caseStudyPath(slug, lang = "en") {
  return lang === "pl" ? `/pl/projekty/${slug}` : `/projects/${slug}`;
}
