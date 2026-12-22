import ProjectsPage, { projectsMetadata } from "@/components/projects/ProjectsPage";
import { onlyIn } from "@/lib/i18n";

export const metadata = projectsMetadata("en");

export const generateStaticParams = onlyIn("en");

export default function Projects() {
  return <ProjectsPage lang="en" />;
}
