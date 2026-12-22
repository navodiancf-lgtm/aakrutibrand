import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePageView from "@/components/ServicePageView";
import { pageMeta } from "@/lib/seo";
import { servicePages } from "@/lib/servicePages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = servicePages.find((x) => x.slug === slug);
  return p ? pageMeta(p.path, p.metaTitle, p.seo) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = servicePages.find((x) => x.slug === slug);
  if (!page) notFound();
  return <ServicePageView page={page} siblings={servicePages} section={{ href: "/services/", label: "Services" }} />;
}
