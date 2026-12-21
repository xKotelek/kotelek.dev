import { SITE } from "@/lib/site";

export default function sitemap() {
  return ["", "/projects", "/contact"].map((path) => ({
    url: `${SITE.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
