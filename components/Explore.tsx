"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { chapters, industries, services } from "@/lib/content";
import { Arrow, Drops } from "./Brand";

const ch = (href: string) => chapters.find((c) => c.href === href)!;

// Home hub: one tile per chapter, so the home page stays short and every page is one tap away.
export default function Explore() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useSectionMotion(root, () => {
    gsap.from("[data-tile-x]", {
      y: 70,
      opacity: 0,
      scale: 0.96,
      stagger: 0.08,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: "[data-explore-grid]", start: "top 85%" },
    });
    gsap.from("[data-explore-head] > *", {
      y: 40,
      opacity: 0,
      stagger: 0.08,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 80%" },
    });
  });

  // the showreel tile only plays while it is on screen
  useEffect(() => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const work = ch("/work/");
  const about = ch("/about/");
  const svc = ch("/services/");
  const cl = ch("/clients/");
  const re = ch("/real-estate/");

  const tile =
    "group relative block h-full overflow-hidden rounded-[30px] rounded-br-[8px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5";
  const go = (
    <span className="drop absolute left-5 top-5 z-10 grid h-11 w-11 place-items-center bg-white text-aakruti-ink shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[-45deg] group-hover:scale-110">
      <Arrow className="h-4 w-4" />
    </span>
  );

  return (
    <section ref={root} aria-labelledby="explore-title" className="relative bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div data-explore-head className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">
              <Drops size={8} /> Explore the studio
            </p>
            <h2 id="explore-title" className="h-section layer-type mt-4 text-[clamp(44px,6.4vw,96px)]">
              Pick a <span className="text-aakruti-orange">chapter.</span>
            </h2>
          </div>
          <p className="max-w-sm text-aakruti-grey">
            Six chapters, one studio. Start with real estate, the work, or the people behind it.
          </p>
        </div>

        <ul
          data-explore-grid
          className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-3 md:mt-16 md:auto-rows-[280px] md:gap-5 lg:grid-cols-4"
        >
          {/* WORK: the big showreel tile */}
          <li data-tile-x className="col-span-2 row-span-2">
            <Link href={work.href} className={`${tile} bg-aakruti-ink text-white`}>
              <video
                ref={video}
                src="/films/f49-p.mp4"
                poster="/films/f49.webp"
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover opacity-70 transition-[opacity,transform] duration-700 group-hover:scale-105 group-hover:opacity-90"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(46,46,46,0.1)_30%,rgba(46,46,46,0.92)_100%)]" />
              {go}
              <span className="absolute inset-x-6 bottom-6 md:inset-x-9 md:bottom-9">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">Chapter {work.num}</span>
                <span className="layer-type mt-2 block font-display text-[clamp(56px,8vw,120px)] font-black uppercase italic leading-[0.88]">
                  {work.title}
                </span>
                <span className="mt-3 block max-w-md text-white/80">{work.line}</span>
                <span aria-hidden="true" className="mt-5 flex flex-wrap gap-2 text-[13px]">
                  {["Design", "Films & motion", "Web & apps", "Projects"].map((t) => (
                    <span key={t} className="rounded-full border border-white/30 px-3 py-1 backdrop-blur">
                      {t}
                    </span>
                  ))}
                </span>
              </span>
            </Link>
          </li>

          {/* ABOUT: founder in the drop */}
          <li data-tile-x>
            <Link href={about.href} className={`${tile} bg-aakruti-cloud`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/umang-patel.webp"
                alt=""
                loading="lazy"
                className="drop absolute right-4 top-4 aspect-square h-[40%] object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:rotate-[-4deg] md:h-[56%]"
              />
              {go}
              <ChapterLabel num={about.num} title={about.title} line="We give ideas a form." />
            </Link>
          </li>

          {/* SERVICES: the nine crafts as numbers */}
          <li data-tile-x>
            <Link href={svc.href} className={`${tile} bg-aakruti-yellow`}>
              <span
                aria-hidden="true"
                className="absolute right-4 top-4 grid grid-cols-3 gap-x-3 font-display text-[15px] font-black italic leading-[1.05] text-aakruti-ink/20 transition-colors duration-500 group-hover:text-aakruti-ink/35 md:text-[30px]"
              >
                {services.map((_, i) => (
                  <span key={i}>{String(i + 1).padStart(2, "0")}</span>
                ))}
              </span>
              {go}
              <ChapterLabel num={svc.num} title={svc.title} line="Nine crafts. One roof." />
            </Link>
          </li>

          {/* CLIENTS: a mini marquee of industries */}
          <li data-tile-x>
            <Link href={cl.href} className={`${tile} border border-aakruti-line bg-white`}>
              <span aria-hidden="true" className="absolute inset-x-0 top-[24%] overflow-hidden">
                <span className="marquee-track" style={{ ["--dur" as string]: "28s" }}>
                  {[0, 1].map((k) => (
                    <span key={k} className="flex shrink-0">
                      {industries.map((c) => (
                        <span key={c} className="whitespace-nowrap px-3 font-display text-2xl font-black uppercase italic text-aakruti-grey/45">
                          {c} ·
                        </span>
                      ))}
                    </span>
                  ))}
                </span>
              </span>
              {go}
              <ChapterLabel num={cl.num} title={cl.title} line="40+ brands. 3 countries." />
            </Link>
          </li>

          {/* REAL ESTATE: a launch website concept, tilted like a hoarding */}
          <li data-tile-x>
            <Link href={re.href} className={`${tile} bg-aakruti-teal`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/sahrova/m1.webp"
                alt=""
                loading="lazy"
                className="absolute -right-3 top-5 w-[52%] rotate-[-6deg] rounded-xl border-4 border-white/80 shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[-2deg] group-hover:scale-105 md:-right-4 md:w-[60%]"
              />
              {go}
              <ChapterLabel num={re.num} title={re.title} line="India & Dubai." />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}

function ChapterLabel({ num, title, line }: { num: string; title: string; line: string }) {
  return (
    <span className="absolute inset-x-5 bottom-5 md:inset-x-6 md:bottom-6">
      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-aakruti-ink/75">Chapter {num}</span>
      <span className="mt-1 block font-display text-[clamp(26px,2.6vw,38px)] font-black uppercase italic leading-none text-aakruti-ink">
        {title}
      </span>
      <span className="mt-1.5 block text-[13px] leading-snug text-aakruti-ink/75 md:text-sm">{line}</span>
    </span>
  );
}
