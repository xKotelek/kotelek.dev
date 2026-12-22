import { notFound } from "next/navigation";
import ServicePage from "@/components/services/ServicePage";
import { SERVICES, segmentOf, serviceBySegment } from "@/lib/services";
import { pageMetadata } from "@/lib/site";

export function generateStaticParams({ params }) {
  if (params?.lang !== "en") return [];
  return SERVICES.map((service) => ({ lang: "en", slug: segmentOf(service.en.path) }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = serviceBySegment("en", slug);
  if (!service) return {};
  return pageMetadata({
    title: service.en.metaTitle,
    description: service.en.description,
    path: service.en.path,
  });
}

export default async function ServiceRoute({ params }) {
  const { slug } = await params;
  const service = serviceBySegment("en", slug);
  if (!service) notFound();
  return <ServicePage service={service} lang="en" />;
}
