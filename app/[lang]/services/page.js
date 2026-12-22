import ServicesHub from "@/components/services/ServicesHub";
import { onlyIn } from "@/lib/i18n";
import { SERVICES_HUB } from "@/lib/services";
import { pageMetadata } from "@/lib/site";

const hub = SERVICES_HUB.en;

export const metadata = pageMetadata({
  title: hub.metaTitle,
  description: hub.description,
  path: hub.path,
});

export const generateStaticParams = onlyIn("en");

export default function ServicesPage() {
  return <ServicesHub lang="en" />;
}
