import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideView from "@/components/GuideView";
import { pageMeta } from "@/lib/seo";
import { guides } from "@/lib/guides";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = guides.find((x) => x.slug === slug);
  return p ? pageMeta(p.path, p.metaTitle, p.seo) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = guides.find((x) => x.slug === slug);
  if (!page) notFound();
  return <GuideView guide={page} />;
}
