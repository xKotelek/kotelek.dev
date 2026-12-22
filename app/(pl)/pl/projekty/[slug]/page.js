import { notFound } from "next/navigation";
import CaseStudyPage, { caseStudyMetadata } from "@/components/projects/CaseStudyPage";
import { PL_CASE_STUDIES, hasCaseStudy } from "@/lib/case-studies";

export const dynamicParams = false;

export function generateStaticParams() {
  return PL_CASE_STUDIES.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return caseStudyMetadata(slug, "pl");
}

export default async function ProjektCaseStudy({ params }) {
  const { slug } = await params;
  if (!hasCaseStudy(slug, "pl")) notFound();
  return <CaseStudyPage slug={slug} lang="pl" />;
}
