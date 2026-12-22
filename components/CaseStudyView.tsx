import PageHead from "@/components/PageHead";
import WorkNav from "@/components/WorkNav";
import JsonLd from "@/components/JsonLd";
import NextChapter from "@/components/NextChapter";
import RelatedLinks from "@/components/RelatedLinks";
import { Arrow, Drops, WhatsAppIcon, cycle, dropBg } from "@/components/Brand";
import { chapter, waLink } from "@/lib/content";
import { caseStudies, type CaseStudy } from "@/lib/caseStudies";
import { businessId, siteUrl } from "@/lib/seo";

export default function CaseStudyView({ study: c }: { study: CaseStudy }) {
  const next = caseStudies[(caseStudies.indexOf(c) + 1) % caseStudies.length];
  const work = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: c.metaTitle,
    description: c.seo,
    url: `${siteUrl}${c.path}`,
    image: c.posts.map((p) => `${siteUrl}${p.src}`),
    creator: { "@id": businessId },
    about: { "@type": "Organization", name: c.client, sameAs: `https://www.instagram.com/${c.handle}/` },
  };
  return (
    <>
      <PageHead
        num={chapter("/work/").num}
        title={c.title}
        line={c.line}
        crumbs={[
          { href: "/work/", label: "Work" },
          { href: "/work/social/", label: "Social" },
        ]}
      >
        <a href={`https://www.instagram.com/${c.handle}/`} target="_blank" rel="noopener" className="btn btn-line">
          @{c.handle} <Arrow />
        </a>
      </PageHead>
      <WorkNav />
      <JsonLd data={work} />

      <section aria-labelledby="answer-title" className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 md:grid-cols-[1.4fr_1fr] md:gap-16 md:px-8">
          <div>
            <h2 id="answer-title" className="h-section text-[clamp(32px,4vw,56px)]">
              {c.answerTitle}
            </h2>
            {c.answer.map((t, i) => (
              <p key={t.slice(0, 24)} data-answer={i === 0 ? "" : undefined} className={`mt-5 text-lg ${i === 0 ? "text-aakruti-ink" : "text-aakruti-grey"}`}>
                {t}
              </p>
            ))}
          </div>
          <dl className="grid h-fit grid-cols-2 gap-px overflow-hidden rounded-[24px] rounded-br-[6px] border border-aakruti-line bg-aakruti-line">
            {c.facts.map((f) => (
              <div key={f.k} className="bg-aakruti-cloud p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-aakruti-teal-ink">{f.k}</dt>
                <dd className="mt-1.5 font-semibold text-aakruti-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="posts-title" className="bg-aakruti-cloud py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <p className="eyebrow">
            <Drops size={8} /> The work
          </p>
          <h2 id="posts-title" className="h-section mt-4 text-[clamp(32px,4vw,56px)]">
            Post by post
          </h2>
          <ol className="mt-10 grid gap-12 md:gap-20">
            {c.posts.map((p, n) => (
              <li key={p.src} className="grid items-center gap-6 md:grid-cols-2 md:gap-16">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className={`mx-auto aspect-[4/5] w-full max-w-[460px] rounded-[24px] rounded-br-[6px] border border-aakruti-line bg-white object-cover ${n % 2 ? "md:order-2" : ""}`}
                />
                <div>
                  <span className={`drop block h-5 w-5 ${dropBg(cycle[n % 3])}`} aria-hidden="true" />
                  <h3 className="mt-4 text-2xl font-semibold text-aakruti-ink md:text-3xl">{p.title}</h3>
                  <p className="mt-3 max-w-lg text-lg text-aakruti-grey">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="lessons-title" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <h2 id="lessons-title" className="h-section text-[clamp(32px,4vw,56px)]">
            {c.lessonsTitle}
          </h2>
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {c.lessons.map((l) => (
              <li key={l.title} className="border-t border-aakruti-line py-5">
                <h3 className="text-lg font-semibold text-aakruti-ink">{l.title}</h3>
                <p className="mt-1 text-aakruti-grey">{l.text}</p>
              </li>
            ))}
          </ul>
          <a href={waLink(`Hi Aakruti! I saw your work for ${c.client} and would like to talk about my brand.`)} target="_blank" rel="noopener" className="btn btn-orange mt-8">
            <WhatsAppIcon /> Talk about your feed
          </a>
        </div>
      </section>

      <RelatedLinks title="Go deeper" paths={c.related} />
      <NextChapter href={next.path} label="Next case study" title={next.title} line={next.line} />
    </>
  );
}
