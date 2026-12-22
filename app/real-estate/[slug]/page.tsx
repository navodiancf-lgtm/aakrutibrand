import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePageView from "@/components/ServicePageView";
import { pageMeta } from "@/lib/seo";
import { realEstatePages } from "@/lib/servicePages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return realEstatePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = realEstatePages.find((x) => x.slug === slug);
  return p ? pageMeta(p.path, p.metaTitle, p.seo) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = realEstatePages.find((x) => x.slug === slug);
  if (!page) notFound();
  return <ServicePageView page={page} siblings={realEstatePages} section={{ href: "/real-estate/", label: "Real estate" }} />;
}
