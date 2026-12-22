import ServicesHub from "@/components/services/ServicesHub";
import { SERVICES_HUB } from "@/lib/services";
import { pageMetadata } from "@/lib/site";

const hub = SERVICES_HUB.pl;

export const metadata = pageMetadata({
  title: hub.metaTitle,
  description: hub.description,
  path: hub.path,
  lang: "pl",
});

export default function UslugiPage() {
  return <ServicesHub lang="pl" />;
}
