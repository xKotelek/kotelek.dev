import { notFound } from "next/navigation";
import ServicePage from "@/components/services/ServicePage";
import { SERVICES, segmentOf, serviceBySegment } from "@/lib/services";
import { pageMetadata } from "@/lib/site";

export function generateStaticParams({ params }) {
  if (params?.lang !== "pl") return [];
  return SERVICES.map((service) => ({ lang: "pl", slug: segmentOf(service.pl.path) }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = serviceBySegment("pl", slug);
  if (!service) return {};
  return pageMetadata({
    title: service.pl.metaTitle,
    description: service.pl.description,
    path: service.pl.path,
    lang: "pl",
  });
}

export default async function UslugaRoute({ params }) {
  const { slug } = await params;
  const service = serviceBySegment("pl", slug);
  if (!service) notFound();
  return <ServicePage service={service} lang="pl" />;
}
