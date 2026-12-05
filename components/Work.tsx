"use client";

import { useRef } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { company, designWork } from "@/lib/content";
import { Arrow, Drops } from "./Brand";
import Films from "./Films";
import Social from "./Social";
import Apps from "./Apps";

export default function Work() {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(root, ({ desktop }) => {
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
    if (desktop) {
      gsap.to("[data-col='1']", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: "[data-design]", start: "top bottom", end: "bottom top", scrub: true },
      });
    }
  });

  const cols = [designWork.filter((_, i) => i % 3 === 0), designWork.filter((_, i) => i % 3 === 1), designWork.filter((_, i) => i % 3 === 2)];

  return (
    <section id="work" ref={root} className="relative bg-white">
      <div className="mx-auto max-w-[1240px] px-5 pt-24 md:px-8 md:pt-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">
              <Drops size={8} /> Selected work
            </p>
            <h2 className="h-section mt-4 text-[clamp(44px,6.4vw,96px)]">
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
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
            {cols.map((col, ci) => (
              <div key={ci} data-col={ci} className={`flex flex-col gap-4 md:gap-6 ${ci === 1 ? "md:pt-24" : ""}`}>
                {col.map((w) => (
                  <figure key={w.src} className="group">
                    <div data-tile className="relative aspect-[808/632] overflow-hidden rounded-3xl bg-aakruti-cloud">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={w.src} alt={`${w.title}${w.client ? ` for ${w.client}` : ""}`} loading="lazy" className="h-full w-full object-cover transition-[filter] duration-500 group-hover:brightness-90" />
                      <span className="drop absolute right-4 top-4 grid h-10 w-10 scale-0 place-items-center bg-aakruti-yellow text-aakruti-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100">
                        <Arrow className="h-4 w-4 -rotate-45" />
                      </span>
                    </div>
                    <figcaption className="mt-3 flex items-center justify-between gap-3 px-1 text-[15px]">
                      <span className="font-semibold text-aakruti-ink">{w.title}</span>
                      {w.client && <span className="text-aakruti-grey">{w.client}</span>}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Films />
      <Social />
      <Apps />
    </section>
  );
}
