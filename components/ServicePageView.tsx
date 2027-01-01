import Link from "next/link";
import PageHead from "@/components/PageHead";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import NextChapter from "@/components/NextChapter";
import { Arrow, Drops, WhatsAppIcon, cycle, dropBg } from "@/components/Brand";
import { chapter, process, waLink } from "@/lib/content";
import { businessId, siteUrl } from "@/lib/seo";
import type { ServicePage } from "@/lib/servicePages";
import RelatedLinks from "@/components/RelatedLinks";
import RichText from "@/components/RichText";

// one crop per kind of work: print mockups, phone-shaped posts and films, website screens
const shapes = {
  wide: { height: 632, crop: "aspect-[808/632] object-center" },
  tall: { height: 1010, crop: "aspect-[4/5] object-top" },
  screen: { height: 505, crop: "aspect-[16/10] object-left-top" },
} as const;

export default function ServicePageView({ page: p, siblings, section }: { page: ServicePage; siblings: ServicePage[]; section: { href: string; label: string } }) {
  const next = siblings[(siblings.indexOf(p) + 1) % siblings.length];
  const [lead, ...rest] = p.answer;
  const shape = shapes[p.workShape ?? "wide"];
  const url = `${siteUrl}${p.path}`;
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
      <PageHead num={chapter(section.href).num} title={p.title} headline={p.headline} line={p.line} crumbs={[section]}>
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
                <RichText text={t} />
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

      {p.guide && (
        <section aria-labelledby="guide-title" className="bg-white pt-16 md:pt-24">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <h2 id="guide-title" className="h-section text-[clamp(32px,4vw,56px)]">
              {p.guide.title}
            </h2>
            <p className="mt-5 max-w-3xl text-lg text-aakruti-ink">{p.guide.intro}</p>
            <ol className="mt-10 grid gap-x-12 md:grid-cols-2">
              {p.guide.items.map((g, n) => (
                <li key={g.title} className="flex gap-4 border-t border-aakruti-line py-5">
                  <span aria-hidden="true" className="w-8 shrink-0 font-display text-2xl font-black italic text-aakruti-teal-ink">
                    {n + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-aakruti-ink">{g.title}</h3>
                    <p className="mt-1 text-aakruti-grey">{g.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            {p.guide.note && (
              <p className="mt-6 max-w-3xl rounded-[24px] rounded-br-[6px] bg-aakruti-cloud p-6 text-aakruti-ink">
                {p.guide.note.text}{" "}
                <a href={p.guide.note.href} target="_blank" rel="noopener" className="font-semibold text-aakruti-teal-ink underline underline-offset-4">
                  {p.guide.note.source}
                </a>
              </p>
            )}
          </div>
        </section>
      )}

      {p.work && (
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
              {p.workHref && (
                <Link href={p.workHref.href} className="btn btn-line">
                  {p.workHref.label} <Arrow />
                </Link>
              )}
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
            {p.workNote && <p className="mt-6 text-sm text-aakruti-grey">{p.workNote}</p>}
          </div>
        </section>
      )}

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
      <RelatedLinks paths={p.related} />
      <NextChapter href={next.path} label={section.href === "/services/" ? "Next service" : "Next in real estate"} title={next.title} line={next.line} />
    </>
  );
}
