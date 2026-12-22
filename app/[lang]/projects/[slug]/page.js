import { notFound } from "next/navigation";
import CaseStudyPage, { caseStudyMetadata } from "@/components/projects/CaseStudyPage";
import { hasCaseStudy } from "@/lib/case-studies";
import { PROJECTS } from "@/lib/projects";

export function generateStaticParams({ params }) {
  if (params?.lang !== "en") return [];
  return PROJECTS.filter((p) => hasCaseStudy(p.slug)).map((p) => ({ lang: "en", slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return caseStudyMetadata(slug, "en");
}

export default async function ProjectCaseStudy({ params }) {
  const { slug } = await params;
  if (!hasCaseStudy(slug)) notFound();
  return <CaseStudyPage slug={slug} lang="en" />;
}
