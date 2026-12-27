import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailPage from "@/components/marketing/service-detail-page";
import { SERVICE_SLUGS, getServiceDetail, serviceHref } from "@/lib/how-it-works-services";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_SLUGS.map((service) => ({ service }));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const s = getServiceDetail((await params).service);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: serviceHref(s.slug) },
    openGraph: { title: s.metaTitle, description: s.metaDescription, url: serviceHref(s.slug) },
  };
}

export default async function Page({ params }: { params: Promise<{ service: string }> }) {
  const s = getServiceDetail((await params).service);
  if (!s) notFound();
  return <ServiceDetailPage service={s} />;
}
