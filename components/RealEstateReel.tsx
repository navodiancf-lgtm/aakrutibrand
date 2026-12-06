"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { reImg, realEstateWork } from "@/lib/content";
import { Arrow, Drops } from "./Brand";

// Home: real estate creatives stand side by side like a skyline on one ground line.
// On desktop the section pins and the skyline slides past, each "building" rising as it enters.
const picks = ["037", "010", "016", "033", "020", "024", "017"];
const widths = [290, 340, 270, 320, 290, 350, 300];

export default function RealEstateReel() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  const byId = new Map(realEstateWork.flatMap((p) => p.creatives.map((c) => [c.id, { ...c, project: p.name }] as const)));
  const items = picks.map((id) => byId.get(id)!);
  const total = realEstateWork.reduce((n, p) => n + p.creatives.length, 0);

  useSectionMotion(root, ({ desktop }) => {
    gsap.from("[data-reel-head] > *", {
      y: 40,
      opacity: 0,
      stagger: 0.08,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 75%" },
    });
    if (!desktop || !track.current) {
      // phones: the buildings rise as the row scrolls into view
      gsap.from("[data-bld]", { yPercent: 40, opacity: 0, stagger: 0.07, duration: 1, ease: "power3.out", scrollTrigger: { trigger: track.current, start: "top 85%" } });
      return;
    }
    const t = track.current;
    const distance = () => Math.max(0, t.scrollWidth - window.innerWidth);
    const tween = gsap.to(t, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
    });
    gsap.utils.toArray<HTMLElement>("[data-bld]").forEach((b, i) => {
      gsap.fromTo(
        b,
        { yPercent: 55 + (i % 3) * 10, rotate: i % 2 ? 3 : -3 },
        { yPercent: 0, rotate: 0, ease: "power2.out", scrollTrigger: { trigger: b, containerAnimation: tween, start: "left 100%", end: "left 60%", scrub: true } },
      );
    });
    gsap.fromTo("[data-reel-sun]", { y: 120, scale: 0.6 }, { y: -40, scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true } });
  });

  return (
    <section
      ref={root}
      aria-labelledby="reel-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#fffbe0_100%)] py-20 md:flex md:h-[100svh] md:flex-col md:justify-center md:py-0"
    >
      <span
        data-reel-sun
        aria-hidden="true"
        className="drop pointer-events-none absolute right-[8%] top-[14%] hidden h-40 w-40 bg-aakruti-yellow opacity-70 blur-[2px] md:block"
      />
      <div className="mx-auto w-full max-w-[1240px] px-5 md:px-8">
        <div data-reel-head className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">
              <Drops size={8} /> Real estate
            </p>
            <h2 id="reel-title" className="h-section layer-type mt-4 text-[clamp(40px,5.6vw,84px)]">
              Your project, <br />
              before it&apos;s <span className="text-aakruti-orange">built.</span>
            </h2>
          </div>
          <p className="max-w-sm text-aakruti-grey">
            Teasers, amenity posts, festive greetings and possession ads that make buyers want to visit the site. Scroll the skyline.
            <span data-reel-credit className="mt-2 block text-xs text-aakruti-grey">
              Shown: earlier work by our team, created before Aakruti Branding.
            </span>
          </p>
        </div>
      </div>

      <div className="relative mt-10 md:mt-12">
        <div
          ref={track}
          className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 items-end gap-3 overflow-x-auto px-5 pb-0 md:gap-5 md:px-8 md:pl-[max(32px,calc((100vw-1240px)/2+32px))] md:pr-[max(32px,calc((100vw-1240px)/2+32px))] md:motion-safe:w-max md:motion-safe:snap-none md:motion-safe:overflow-visible"
        >
          {items.map((c, i) => (
            <figure key={c.id} data-bld className="shrink-0 snap-start" style={{ width: `min(${widths[i]}px, 68vw)` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={reImg(c.id)}
                alt={c.alt}
                width={c.w}
                height={c.h}
                loading="eager"
                decoding="async"
                className="block h-auto w-full rounded-t-[22px] rounded-bl-[4px] rounded-br-[22px] shadow-[0_30px_60px_-30px_rgba(46,46,46,0.5)]"
              />
              <figcaption className="sr-only">{c.project}</figcaption>
            </figure>
          ))}
          <Link
            href="/real-estate/#re-work"
            data-bld
            className="group flex h-[260px] w-[min(260px,60vw)] shrink-0 snap-start flex-col justify-between rounded-t-[22px] rounded-br-[22px] bg-aakruti-ink p-6 text-white"
          >
            <span className="drop grid h-12 w-12 place-items-center bg-aakruti-yellow text-aakruti-ink transition-transform duration-500 group-hover:rotate-[-45deg]">
              <Arrow />
            </span>
            <span>
              <span className="block font-display text-4xl font-black uppercase italic leading-none">{total} ads</span>
              <span className="mt-2 block text-white/70">See every real estate campaign by our team</span>
            </span>
          </Link>
        </div>
        {/* the ground line */}
        <div aria-hidden="true" className="mx-5 h-[3px] bg-[linear-gradient(90deg,var(--yellow)_0_33.3%,var(--orange)_33.3%_66.6%,var(--teal)_66.6%)] md:mx-0" />
      </div>
    </section>
  );
}
