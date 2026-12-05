"use client";

import { useRef } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { products } from "@/lib/content";
import { Arrow, Drops, cycle, dropBg } from "./Brand";

export default function Apps() {
  const root = useRef<HTMLDivElement>(null);

  useSectionMotion(root, () => {
    const cards = gsap.utils.toArray<HTMLElement>("[data-app]");
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      // as the next card slides over, this one sinks back
      gsap.fromTo(card.querySelector("[data-app-inner]"), { scale: 1, filter: "brightness(1)" }, {
        scale: 0.93,
        filter: "brightness(0.93)",
        ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
      });
    });
    gsap.from("[data-apps-head] > *", {
      y: 40,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 75%" },
    });
  });

  return (
    <div id="apps" ref={root} className="scroll-mt-24 bg-white pb-10 pt-24 md:pb-16 md:pt-36">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div data-apps-head className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">
              <Drops size={8} /> Websites, apps &amp; software
            </p>
            <h2 className="h-section mt-4 text-[clamp(40px,5.4vw,80px)]">
              Built, shipped,
              <br />
              <span className="text-aakruti-orange">live.</span>
            </h2>
          </div>
          <p className="max-w-md text-aakruti-grey">
            Design that can be built. We ship real products end to end: a wedding-invite platform, Windows apps, a PDF
            editor, a scanner, a notes app and client websites.
          </p>
        </div>

        <ol className="mt-14 md:mt-20">
          {products.map((p, i) => (
            <li key={p.name} data-app className="sticky pb-6" style={{ top: `calc(88px + ${i * 14}px)` }}>
              <article
                data-app-inner
                className="grid origin-top overflow-hidden rounded-[30px] border border-aakruti-line bg-white shadow-[0_40px_80px_-50px_rgba(46,46,46,0.55)] md:grid-cols-[1.25fr_1fr]"
              >
                {/* browser frame */}
                <div className="relative bg-aakruti-cloud p-3 md:p-5">
                  <div className="overflow-hidden rounded-2xl border border-aakruti-line bg-white">
                    <div className="flex items-center gap-1.5 border-b border-aakruti-line px-3 py-2.5">
                      <i className="h-2.5 w-2.5 rounded-full bg-aakruti-orange" />
                      <i className="h-2.5 w-2.5 rounded-full bg-aakruti-yellow" />
                      <i className="h-2.5 w-2.5 rounded-full bg-aakruti-teal" />
                      <span className="ml-3 truncate rounded-full bg-aakruti-cloud px-3 py-0.5 text-[11px] text-aakruti-grey">
                        {p.link ?? p.platforms}
                      </span>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt={`${p.name} screenshot`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
                  </div>
                </div>
                <div className="flex flex-col p-7 md:p-10">
                  <div className="flex items-center gap-3">
                    <span className={`drop h-4 w-4 ${dropBg(cycle[i % 3])}`} aria-hidden="true" />
                    <span className="text-sm text-aakruti-grey">{p.type}</span>
                  </div>
                  <h4 className="mt-4 text-3xl font-semibold text-aakruti-ink md:text-4xl">{p.name}</h4>
                  <p className="mt-3 text-aakruti-ink/80">{p.text}</p>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                    <span className="font-display text-5xl font-black italic text-aakruti-line">{String(i + 1).padStart(2, "0")}</span>
                    {p.link ? (
                      <a
                        href={`https://${p.link}`}
                        target="_blank"
                        rel="noopener"
                        className="btn btn-line !py-3 text-sm"
                        aria-label={`Open ${p.name} (opens in a new tab)`}
                      >
                        Visit live <Arrow />
                      </a>
                    ) : (
                      <span className="rounded-full bg-aakruti-cloud px-4 py-2 text-sm text-aakruti-grey">{p.platforms}</span>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
