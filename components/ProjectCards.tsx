import Link from "next/link";
import { projects } from "@/lib/content";
import { Arrow, Drops, cycle, dropBg } from "./Brand";

// /work/projects/: one big card per website, each opening its own case-study page
export default function ProjectCards() {
  return (
    <section aria-labelledby="projects-title" className="bg-white pb-10 pt-16 md:pb-16 md:pt-24">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">
              <Drops size={8} /> Website projects
            </p>
            <h2 id="projects-title" className="h-section mt-4 text-[clamp(40px,5.4vw,80px)]">
              Whole sites,
              <br />
              <span className="text-aakruti-orange">one story.</span>
            </h2>
          </div>
          <p className="max-w-md text-aakruti-grey">
            Design, motion and code by one team. Open a project to see how it was built, or visit it live. Concept work is
            marked as concept work.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 md:gap-7">
          {projects.map((p, i) => (
            <li key={p.slug} className={i === 0 ? "md:col-span-2" : ""}>
              <Link
                href={`/work/projects/${p.slug}/`}
                className="group block overflow-hidden rounded-[30px] rounded-br-[8px] border border-aakruti-line bg-aakruti-cloud transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
              >
                <span className={`relative block overflow-hidden ${i === 0 ? "aspect-[16/9] md:aspect-[16/7]" : "aspect-[16/10]"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.shots[0].src}
                    alt={p.shots[0].alt}
                    loading={i < 2 ? "eager" : "lazy"}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  {p.concept && (
                    <span className="absolute left-4 top-4 rounded-full bg-aakruti-ink/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                      Concept
                    </span>
                  )}
                </span>
                <span className="flex items-end justify-between gap-4 p-6 md:p-7">
                  <span>
                    <span className="flex items-center gap-2 text-sm text-aakruti-grey">
                      <span className={`drop h-3 w-3 ${dropBg(cycle[i % 3])}`} aria-hidden="true" />
                      {p.kind} · {p.sector}
                    </span>
                    <span className="mt-2 block font-display text-[clamp(30px,3.4vw,46px)] font-black uppercase italic leading-none text-aakruti-grey transition-colors group-hover:text-aakruti-ink">
                      {p.name}
                    </span>
                    <span className="mt-2 block text-aakruti-ink/80">{p.line}</span>
                  </span>
                  <span className="drop grid h-12 w-12 shrink-0 place-items-center bg-aakruti-orange text-aakruti-ink transition-transform duration-500 group-hover:rotate-[-45deg] group-hover:scale-110">
                    <Arrow />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
