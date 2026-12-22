"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { services, waLink } from "@/lib/content";
import { servicePageFor } from "@/lib/servicePages";
import { Arrow, Drops, cycle, dropBg } from "./Brand";

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useSectionMotion(root, ({ desktop }) => {
    if (!desktop || !track.current) return;
    const t = track.current;
    // stop when the last card reaches the right edge (track keeps its own right padding)
    const distance = () => Math.max(0, t.scrollWidth - window.innerWidth);
    const tween = gsap.to(t, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: root.current,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    });
    gsap.fromTo("[data-svc-bar]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true } });
    // each card tilts in as it enters from the right
    gsap.utils.toArray<HTMLElement>("[data-svc]").forEach((card) => {
      gsap.fromTo(
        card.querySelector("[data-svc-inner]"),
        { rotate: 5, y: 40, opacity: 0.4 },
        {
          rotate: 0,
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 95%", end: "left 55%", scrub: true },
        },
      );
    });
  });

  return (
    <section
      id="services"
      ref={root}
      className="relative overflow-hidden bg-aakruti-cloud py-20 md:flex md:h-[100svh] md:flex-col md:justify-center md:py-0"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">
              <Drops size={8} /> What we do
            </p>
            <h2 className="h-section layer-type mt-4 text-[clamp(40px,5.4vw,76px)]">
              Nine crafts.
              <br />
              One <span className="text-aakruti-teal-ink">roof.</span>
            </h2>
          </div>
          <p className="max-w-sm text-aakruti-grey">
            From the first sketch of a logo to the campaign that keeps it growing. Scroll through what we make.
          </p>
        </div>
      </div>

      <div
        ref={track}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 md:mt-14 md:gap-6 md:motion-safe:w-max md:motion-safe:snap-none md:motion-safe:overflow-visible md:scroll-px-8 md:px-8 md:pr-[max(32px,calc((100vw-1240px)/2+32px))] md:pl-[max(32px,calc((100vw-1240px)/2+32px))]"
      >
        {services.map((s, i) => {
          const c = cycle[i % 3];
          const page = servicePageFor(s.title);
          return (
            <article key={s.title} data-svc className="w-[82vw] shrink-0 snap-start sm:w-[380px] md:w-[400px]">
              <div
                data-svc-inner
                className="group relative flex h-full min-h-[400px] flex-col overflow-hidden rounded-[30px] bg-white p-7 shadow-[0_30px_60px_-40px_rgba(46,46,46,0.4)] md:min-h-[440px] md:p-8"
              >
                <span
                  aria-hidden="true"
                  className={`drop absolute -right-10 -top-10 h-36 w-36 opacity-90 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.6] ${dropBg(c)}`}
                />
                <span className="relative font-display text-6xl font-black italic leading-none text-aakruti-ink/90">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="h-section relative mt-10 text-[30px] !text-aakruti-ink">{s.title}</h3>
                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <li key={it} className="rounded-full border border-aakruti-line px-3 py-1.5 text-[13px] text-aakruti-grey">
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="relative mt-auto flex flex-wrap items-center justify-between gap-3 pt-8 text-sm font-semibold text-aakruti-ink">
                {page && (
                  <Link href={`/services/${page.slug}/`} className="underline decoration-aakruti-orange decoration-2 underline-offset-4">
                    More on {page.title.toLowerCase()}
                  </Link>
                )}
                <a
                  href={waLink(`Hi Aakruti! I'd like to talk about ${s.title}.`)}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2"
                >
                  Ask about this
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-aakruti-ink text-white transition-transform group-hover:translate-x-1">
                    <Arrow className="h-3.5 w-3.5" />
                  </span>
                </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mx-auto mt-8 hidden w-full max-w-[1240px] px-8 md:block" aria-hidden="true">
        <div className="h-[3px] w-full bg-aakruti-line">
          <div
            data-svc-bar
            className="h-full origin-left bg-[linear-gradient(90deg,var(--yellow)_0_33.3%,var(--orange)_33.3%_66.6%,var(--teal)_66.6%)]"
          />
        </div>
      </div>
    </section>
  );
}
