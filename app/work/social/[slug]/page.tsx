import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/CaseStudyView";
import { pageMeta } from "@/lib/seo";
import { caseStudies } from "@/lib/caseStudies";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = caseStudies.find((x) => x.slug === slug);
  return p ? pageMeta(p.path, p.metaTitle, p.seo) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = caseStudies.find((x) => x.slug === slug);
  if (!page) notFound();
  return <CaseStudyView study={page} />;
}
