import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import NextChapter from "@/components/NextChapter";
import { Arrow, Drops, WhatsAppIcon, cycle, dropBg } from "@/components/Brand";
import { chapter, process, waLink } from "@/lib/content";
import { businessId, pageMeta, siteUrl } from "@/lib/seo";
import { servicePages } from "@/lib/servicePages";

// one crop per kind of work: print mockups, phone-shaped posts and films, website screens
const shapes = {
  wide: { height: 632, crop: "aspect-[808/632] object-center" },
  tall: { height: 1010, crop: "aspect-[4/5] object-top" },
  screen: { height: 505, crop: "aspect-[16/10] object-left-top" },
} as const;

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = servicePages.find((x) => x.slug === slug);
  return p ? pageMeta(`/services/${p.slug}/`, p.metaTitle, p.seo) : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const i = servicePages.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = servicePages[i];
  const next = servicePages[(i + 1) % servicePages.length];
  const [lead, ...rest] = p.answer;
  const shape = shapes[p.workShape];
  const url = `${siteUrl}/services/${p.slug}/`;
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: p.title,
    serviceType: p.service,
    description: lead,
    url,
    provider: { "@id": businessId },
    areaServed: [
      { "@type": "City", name: "Vadodara" },
      { "@type": "Country", name: "India" },
    ],
  };

  return (
    <>
      <PageHead num={chapter("/services/").num} title={p.title} line={p.line} crumbs={[{ href: "/services/", label: "Services" }]}>
        <a href={waLink(`Hi Aakruti! I'd like to talk about ${p.title.toLowerCase()}.`)} target="_blank" rel="noopener" className="btn btn-orange">
          <WhatsAppIcon /> Talk to us on WhatsApp
        </a>
      </PageHead>
      <JsonLd data={serviceLd} />

      <section aria-labelledby="answer-title" className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-6 px-5 md:grid-cols-[1fr_1.4fr] md:gap-16 md:px-8">
          <h2 id="answer-title" className="h-section text-[clamp(32px,4vw,56px)]">
            {p.answerTitle}
          </h2>
          <div>
            <p data-answer className="text-lg text-aakruti-ink md:text-xl">
              {lead}
            </p>
            {rest.map((t) => (
              <p key={t.slice(0, 24)} className="mt-5 text-lg text-aakruti-grey">
                {t}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="includes-title" className="bg-aakruti-cloud py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <p className="eyebrow">
            <Drops size={8} /> What you can ask for
          </p>
          <h2 id="includes-title" className="h-section mt-4 text-[clamp(32px,4vw,56px)]">
            What we do
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.includes.map((f, n) => (
              <li key={f.title} className="rounded-[24px] rounded-br-[6px] border border-aakruti-line bg-white p-6">
                <span className={`drop block h-5 w-5 ${dropBg(cycle[n % 3])}`} aria-hidden="true" />
                <h3 className="mt-4 text-xl font-semibold text-aakruti-ink">{f.title}</h3>
                <p className="mt-2 text-aakruti-grey">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="work-title" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">
                <Drops size={8} /> Our work
              </p>
              <h2 id="work-title" className="h-section mt-4 text-[clamp(32px,4vw,56px)]">
                {p.workTitle}
              </h2>
            </div>
            <Link href={p.workHref.href} className="btn btn-line">
              {p.workHref.label} <Arrow />
            </Link>
          </div>
          <ul className={`mt-10 grid gap-6 sm:grid-cols-2 ${p.work.length > 2 ? "md:grid-cols-3" : ""}`}>
            {p.work.map((w) => (
              <li key={w.src}>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={w.src}
                    alt={w.alt}
                    loading="lazy"
                    width={808}
                    height={shape.height}
                    className={`w-full rounded-[24px] rounded-br-[6px] border border-aakruti-line bg-aakruti-cloud object-cover ${shape.crop}`}
                  />
                  <figcaption className="mt-3 text-sm text-aakruti-grey">{w.label}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="bg-aakruti-ink py-16 text-white md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <h2 id="steps-title" className="h-section !text-white text-[clamp(32px,4vw,56px)]">
            How it works
          </h2>
          <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((s, n) => (
              <li key={s.title} className="border-t border-white/20 pt-5">
                <h3 className="text-xl font-semibold">
                  <span className="mr-2 font-display font-black italic text-aakruti-yellow">{n + 1}</span>
                  {s.title}
                </h3>
                <p className="mt-2 text-white/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqList faqs={p.faqs} />
      {p.slug === "brochure-design" && (
        <p className="bg-aakruti-cloud px-5 pb-16 text-center text-aakruti-ink md:pb-24">
          Launching a property project?{" "}
          <Link href="/real-estate/" className="font-semibold text-aakruti-teal-ink underline underline-offset-4">
            See our real estate branding
          </Link>
        </p>
      )}
      <NextChapter href={`/services/${next.slug}/`} label="Next service" title={next.title} line={next.line} />
    </>
  );
}
