import Link from "next/link";
import PageHead from "@/components/PageHead";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import NextChapter from "@/components/NextChapter";
import RelatedLinks from "@/components/RelatedLinks";
import RichText from "@/components/RichText";
import { WhatsAppIcon } from "@/components/Brand";
import { chapter, founder, waLink } from "@/lib/content";
import { guides, type Guide } from "@/lib/guides";
import { articleLd } from "@/lib/seo";

const day = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function GuideView({ guide: g }: { guide: Guide }) {
  const next = guides[(guides.indexOf(g) + 1) % guides.length];
  return (
    <>
      <PageHead num={chapter("/services/").num} title={g.title} headline={g.headline} line={g.line} crumbs={[{ href: "/guides/", label: "Guides" }]}>
        <p className="text-sm text-aakruti-grey">
          By {founder.name}, {founder.role} of Aakruti Branding · Updated <time dateTime={g.updated}>{day(g.updated)}</time>
        </p>
      </PageHead>
      <JsonLd data={articleLd({ path: g.path, headline: g.headline ?? g.metaTitle, description: g.seo, published: g.published, updated: g.updated })} />

      <section aria-labelledby="answer-title" className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-6 px-5 md:grid-cols-[1fr_1.4fr] md:gap-16 md:px-8">
          <h2 id="answer-title" className="h-section text-[clamp(32px,4vw,56px)]">
            {g.answerTitle}
          </h2>
          <div>
            {g.answer.map((t, i) => (
              <p key={t.slice(0, 24)} data-answer={i === 0 ? "" : undefined} className={i === 0 ? "text-lg text-aakruti-ink md:text-xl" : "mt-5 text-lg text-aakruti-grey"}>
                <RichText text={t} />
              </p>
            ))}
          </div>
        </div>
      </section>

      {g.sections.map((s, i) => (
        <section key={s.title} aria-labelledby={`part-${i + 1}`} className={`py-16 md:py-20 ${i % 2 ? "bg-white" : "bg-aakruti-cloud"}`}>
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <h2 id={`part-${i + 1}`} className="h-section text-[clamp(32px,4vw,56px)]">
              {s.title}
            </h2>
            {[s.intro ?? []].flat().map((t) => (
              <p key={t.slice(0, 24)} className="mt-5 max-w-3xl text-lg text-aakruti-ink">
                <RichText text={t} />
              </p>
            ))}
            {s.items.length > 0 && (
              <ol className="mt-10 grid gap-x-12 md:grid-cols-2">
                {s.items.map((x, n) => (
                  <li key={x.title} className="flex gap-4 border-t border-aakruti-line py-5">
                    <span aria-hidden="true" className="w-8 shrink-0 font-display text-2xl font-black italic text-aakruti-teal-ink">
                      {n + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-aakruti-ink">
                        {x.href ? (
                          <Link href={x.href} className="text-aakruti-teal-ink underline underline-offset-4">
                            {x.title}
                          </Link>
                        ) : (
                          x.title
                        )}
                      </h3>
                      <p className="mt-1 text-aakruti-grey"><RichText text={x.text} /></p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
            {[s.outro ?? []].flat().map((t) => (
              <p key={t.slice(0, 24)} className="mt-6 max-w-3xl text-lg text-aakruti-ink">
                <RichText text={t} />
              </p>
            ))}
          </div>
        </section>
      ))}

      {(g.note || g.sources) && (
        <section aria-labelledby="sources-title" className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <h2 id="sources-title" className="text-xl font-semibold text-aakruti-ink">
              Good to know
            </h2>
            {g.note && <p className="mt-3 max-w-3xl text-aakruti-ink">{g.note}</p>}
            {g.sources && (
              <ul className="mt-4 grid gap-2">
                {g.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener" className="font-semibold text-aakruti-teal-ink underline underline-offset-4">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      <FaqList faqs={g.faqs} />
      <section aria-label="Ask us" className="bg-white py-12 md:py-16">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-5 md:px-8">
          <p className="max-w-xl text-lg text-aakruti-ink">Stuck on one of these points? Send us your question. We are happy to look.</p>
          <a href={waLink(`Hi Aakruti! I read your guide "${g.title}" and have a question.`)} target="_blank" rel="noopener" className="btn btn-orange">
            <WhatsAppIcon /> Ask on WhatsApp
          </a>
        </div>
      </section>
      <RelatedLinks title="Read next" paths={g.related} />
      <NextChapter href={next.path} label="Next guide" title={next.title} line={next.line} />
    </>
  );
}
