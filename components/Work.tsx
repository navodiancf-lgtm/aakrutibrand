"use client";

import { useRef } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { company, designWork } from "@/lib/content";
import { Arrow, Drops } from "./Brand";
import Films from "./Films";
import Social from "./Social";
import Apps from "./Apps";

// md+ grid spans for the 11 design pieces (3 columns): 2x2 feature, then rows of three, then a wide tile
const bento: Record<number, string> = {
  0: "md:col-span-2 md:row-span-2",
  7: "md:col-span-2",
};

export default function Work() {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(root, () => {
    gsap.utils.toArray<HTMLElement>("[data-tile]").forEach((tile) => {
      const img = tile.querySelector("img");
      gsap.fromTo(
        tile,
        { clipPath: "inset(18% 12% 18% 12% round 28px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          ease: "power2.out",
          scrollTrigger: { trigger: tile, start: "top 92%", end: "top 45%", scrub: true },
        },
      );
      if (img)
        gsap.fromTo(
          img,
          { scale: 1.3, yPercent: -6 },
          { scale: 1.05, yPercent: 6, ease: "none", scrollTrigger: { trigger: tile, start: "top bottom", end: "bottom top", scrub: true } },
        );
    });
  });

  return (
    <section id="work" ref={root} className="relative bg-white">
      <div className="mx-auto max-w-[1240px] px-5 pt-20 md:px-8 md:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">
              <Drops size={8} /> Selected work
            </p>
            <h2 className="h-section layer-type mt-4 text-[clamp(44px,6.4vw,96px)]">
              Work that
              <br />
              <span className="text-aakruti-orange">speaks</span> first.
            </h2>
          </div>
          <nav aria-label="Work categories" className="flex flex-wrap gap-2 text-sm">
            {[
              ["Design", "#design"],
              ["Films & motion", "#films"],
              ["Social", "#social"],
              ["Web & apps", "#apps"],
            ].map(([l, h]) => (
              <a key={h} href={h} className="rounded-full border border-aakruti-line px-4 py-2 transition-colors hover:border-aakruti-ink hover:bg-aakruti-ink hover:text-white">
                {l}
              </a>
            ))}
          </nav>
        </div>

        {/* Design */}
        <div id="design" data-design className="scroll-mt-24 pt-16 md:pt-24">
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h3 className="text-2xl font-semibold text-aakruti-ink md:text-3xl">
              Design <span className="font-light text-aakruti-grey">— identity, print, packaging</span>
            </h3>
            <a href={company.behance} target="_blank" rel="noopener" className="hidden items-center gap-2 text-sm font-semibold text-aakruti-teal-ink hover:underline sm:inline-flex">
              More on Behance <Arrow />
            </a>
          </div>
          {/* Bento: rows always line up; a big feature tile and a wide tile break the rhythm on purpose */}
          <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
            {designWork.map((w, i) => (
              <li key={w.src} className={bento[i] ?? ""}>
                <figure
                  data-tile
                  className={`group relative aspect-[808/632] overflow-hidden rounded-3xl bg-aakruti-cloud ${bento[i] ? "md:aspect-auto md:h-full" : ""}`}
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={w.src}
                      alt={`${w.title}${w.client ? ` for ${w.client}` : ""}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-[filter] duration-500 group-hover:brightness-90"
                    />
                    <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-white/92 px-4 py-2.5 text-[14px] shadow-[0_12px_30px_-18px_rgba(46,46,46,0.6)] backdrop-blur md:inset-x-4 md:bottom-4">
                      <span className="truncate font-semibold text-aakruti-ink">{w.title}</span>
                      <span className="flex shrink-0 items-center gap-2 text-aakruti-grey">
                        {w.client}
                        <span className="drop grid h-7 w-7 place-items-center bg-aakruti-yellow text-aakruti-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45">
                          <Arrow className="h-3.5 w-3.5 -rotate-45" />
                        </span>
                      </span>
                    </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Films />
      <Social />
      <Apps />
    </section>
  );
}
