import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import WorkNav from "@/components/WorkNav";
import NextChapter from "@/components/NextChapter";
import { Arrow, Drops, WhatsAppIcon, cycle, dropBg } from "@/components/Brand";
import { chapter, projects, waLink } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta(`/work/projects/${p.slug}/`, `${p.name}: ${p.kind.toLowerCase()}`, `${p.line} ${p.intro[0]}`);
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const [cover, ...rest] = p.shots;
  const facts = [
    { k: "What", v: p.kind },
    { k: "Sector", v: p.sector },
    { k: "Where", v: p.place },
    { k: "By Aakruti", v: "Design, motion, build" },
  ];

  return (
    <>
      <PageHead
        num={chapter("/work/").num}
        title={p.name}
        line={p.line}
        crumbs={[
          { href: "/work/", label: "Work" },
          { href: "/work/projects/", label: "Projects" },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <a href={`https://${p.live}`} target="_blank" rel="noopener" className="btn btn-orange" aria-label={`Visit ${p.name} live (opens in a new tab)`}>
            Visit live site <Arrow />
          </a>
          {p.concept && (
            <span className="rounded-full border border-aakruti-line bg-white px-4 py-2 text-sm text-aakruti-grey">
              {p.note ?? (p.sector === "Real estate" ? "Concept: a fictional project, not a real development" : "Concept: an unsolicited redesign pitch")}
            </span>
          )}
        </div>
      </PageHead>
      <WorkNav />

      {/* cover in a browser frame */}
      <section aria-label={`${p.name} home page`} className="bg-white pt-12 md:pt-20">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <Browser host={p.live} src={cover.src} alt={cover.alt} eager />
        </div>
      </section>

      {/* story + facts */}
      <section aria-labelledby="story-title" className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 md:grid-cols-[1.4fr_1fr] md:gap-16 md:px-8">
          <div>
            <p className="eyebrow">
              <Drops size={8} /> The project
            </p>
            <h2 id="story-title" className="h-section mt-4 text-[clamp(32px,4vw,56px)]">
              The brief
            </h2>
            {p.intro.map((t) => (
              <p key={t.slice(0, 24)} className="mt-5 max-w-2xl text-lg text-aakruti-ink/80">
                {t}
              </p>
            ))}
          </div>
          <dl className="grid h-fit grid-cols-2 gap-px overflow-hidden rounded-[24px] rounded-br-[6px] border border-aakruti-line bg-aakruti-line">
            {facts.map((f) => (
              <div key={f.k} className="bg-aakruti-cloud p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-aakruti-teal-ink">{f.k}</dt>
                <dd className="mt-1.5 font-semibold text-aakruti-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* what we built */}
      <section aria-labelledby="built-title" className="bg-aakruti-cloud py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <p className="eyebrow">
            <Drops size={8} /> What we built
          </p>
          <h2 id="built-title" className="h-section mt-4 text-[clamp(32px,4vw,56px)]">
            Inside the site
          </h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f, n) => (
              <li key={f.title} className="rounded-[24px] rounded-br-[6px] border border-aakruti-line bg-white p-6">
                <span className="flex items-center gap-3">
                  <span className={`drop h-4 w-4 ${dropBg(cycle[n % 3])}`} aria-hidden="true" />
                  <span className="font-display text-sm font-black italic text-aakruti-teal-ink">{String(n + 1).padStart(2, "0")}</span>
                </span>
                <h3 className="mt-4 text-xl font-semibold text-aakruti-ink">{f.title}</h3>
                <p className="mt-2 text-aakruti-grey">{f.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* screens: desktop shots plus the phone */}
      <section aria-labelledby="screens-title" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <p className="eyebrow">
            <Drops size={8} /> Screens
          </p>
          <h2 id="screens-title" className="h-section mt-4 text-[clamp(32px,4vw,56px)]">
            Scroll by scroll
          </h2>
          <div className={`mt-10 grid gap-6 md:items-start md:gap-8 ${p.mobile ? "md:grid-cols-[1fr_280px]" : ""}`}>
            <ul className="grid gap-6">
              {rest.map((s) => (
                <li key={s.src}>
                  <Browser host={p.live} src={s.src} alt={s.alt} />
                </li>
              ))}
            </ul>
            {p.mobile && (
            <figure className="mx-auto w-full max-w-[280px] md:sticky md:top-32">
              <div className="overflow-hidden rounded-[36px] border-[6px] border-aakruti-ink bg-aakruti-ink shadow-[0_40px_80px_-50px_rgba(46,46,46,0.6)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.mobile.src} alt={p.mobile.alt} loading="lazy" width={390} height={844} className="block w-full rounded-[30px]" />
              </div>
              <figcaption className="mt-3 text-center text-sm text-aakruti-grey">On a phone</figcaption>
            </figure>
            )}
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-3">
            <a href={`https://${p.live}`} target="_blank" rel="noopener" className="btn btn-line" aria-label={`Visit ${p.name} live (opens in a new tab)`}>
              Visit live site <Arrow />
            </a>
            <a href={waLink(`Hi Aakruti, I saw the ${p.name} website. I'd like a site like this for my business.`)} target="_blank" rel="noopener" className="btn btn-ink">
              <WhatsAppIcon /> Want one like this?
            </a>
            <Link href="/work/projects/" className="btn btn-line">
              All projects
            </Link>
          </div>
        </div>
      </section>

      <NextChapter href={`/work/projects/${next.slug}/`} label="Next project" title={next.name} line={next.line} />
    </>
  );
}

function Browser({ host, src, alt, eager = false }: { host: string; src: string; alt: string; eager?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-aakruti-line bg-aakruti-cloud p-2 shadow-[0_40px_80px_-50px_rgba(46,46,46,0.55)] md:p-3">
      <div className="overflow-hidden rounded-2xl border border-aakruti-line bg-white">
        <div className="flex items-center gap-1.5 border-b border-aakruti-line px-3 py-2.5">
          <i className="h-2.5 w-2.5 rounded-full bg-aakruti-yellow" />
          <i className="h-2.5 w-2.5 rounded-full bg-aakruti-orange" />
          <i className="h-2.5 w-2.5 rounded-full bg-aakruti-teal" />
          <span className="ml-3 truncate rounded-full bg-aakruti-cloud px-3 py-0.5 text-[11px] text-aakruti-grey">{host}</span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} width={1440} height={900} className="block aspect-[16/10] w-full object-cover object-top" />
      </div>
    </div>
  );
}
