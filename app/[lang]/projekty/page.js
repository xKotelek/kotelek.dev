import ProjectsPage, { projectsMetadata } from "@/components/projects/ProjectsPage";
import { onlyIn } from "@/lib/i18n";

export const metadata = projectsMetadata("pl");

export const generateStaticParams = onlyIn("pl");

export default function Projekty() {
  return <ProjectsPage lang="pl" />;
}
