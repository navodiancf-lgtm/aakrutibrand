"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useSectionMotion } from "@/lib/gsap";
import { clients, industries } from "@/lib/content";
import { Drops, cycle, dropBg } from "./Brand";

export default function Clients() {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(root, () => {
    // marquees speed up and skew with scroll velocity
    const tracks = gsap.utils.toArray<HTMLElement>("[data-marquee]");
    const anims = tracks.map((t) => t.getAnimations()[0]).filter(Boolean) as Animation[];
    const wrap = root.current!.querySelector("[data-marquee-wrap]");
    const skew = wrap && gsap.quickTo(wrap, "skewX", { duration: 0.4, ease: "power3" });
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const v = self.getVelocity();
        const rate = 1 + Math.min(Math.abs(v) / 400, 5);
        anims.forEach((a) => (a.playbackRate = rate));
        skew?.(gsap.utils.clamp(-8, 8, v / -300));
      },
    });
    let idle: ReturnType<typeof setTimeout>;
    const settle = () => {
      clearTimeout(idle);
      idle = setTimeout(() => {
        anims.forEach((a) => (a.playbackRate = 1));
        skew?.(0);
      }, 120);
    };
    window.addEventListener("scroll", settle, { passive: true });

    gsap.from("[data-industry]", {
      y: 40,
      opacity: 0,
      stagger: { each: 0.05, grid: "auto", from: "start" },
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: "[data-industries]", start: "top 80%" },
    });
    return () => {
      st.kill();
      window.removeEventListener("scroll", settle);
    };
  });

  const half = Math.ceil(clients.length / 2);
  const rowA = clients.slice(0, half);
  const rowB = clients.slice(half);

  const Row = ({ list, reverse }: { list: string[]; reverse?: boolean }) => (
    <div className="overflow-hidden py-2">
      <div data-marquee className={`marquee-track ${reverse ? "reverse" : ""}`} style={{ ["--dur" as string]: "70s" }}>
        {[0, 1].map((k) => (
          <ul key={k} aria-hidden={k === 1 || undefined} className="flex shrink-0 items-center">
            {list.map((c, i) => (
              <li key={c} className="flex items-center">
                <span
                  className={`whitespace-nowrap px-6 font-display text-[clamp(30px,4.2vw,60px)] font-black uppercase italic leading-none ${
                    i % 4 === 1 ? "text-aakruti-ink" : "text-aakruti-grey"
                  }`}
                >
                  {c}
                </span>
                <span className={`drop h-3.5 w-3.5 shrink-0 ${dropBg(cycle[i % 3])}`} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );

  return (
    <section id="clients" ref={root} className="relative overflow-hidden bg-white py-24 md:py-36">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <p className="eyebrow">
          <Drops size={8} /> Clients
        </p>
        <h2 className="h-section layer-type mt-4 text-[clamp(40px,5.4vw,80px)]">
          40+ brands.
          <br />
          <span className="text-aakruti-teal-ink">3 countries.</span>
        </h2>
        <p className="mt-5 max-w-lg text-aakruti-grey">
          From healthcare and real estate to food, energy, sports and travel, in India, the USA and Canada.
        </p>
      </div>

      {clients.length > 0 && (
        <>
          <div data-marquee-wrap className="mt-14 space-y-2 md:mt-20">
            <Row list={rowA} />
            <Row list={rowB} reverse />
          </div>
          <ul className="sr-only">
            {clients.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </>
      )}

      <div className="mx-auto mt-24 max-w-[1240px] px-5 md:mt-32 md:px-8">
        <h3 className="h-section text-[clamp(32px,3.6vw,52px)]">Industries we know</h3>
        <ul data-industries className="mt-10 grid gap-px overflow-hidden rounded-[28px] border border-aakruti-line bg-aakruti-line sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <li key={ind} data-industry className="group relative bg-white p-6 transition-colors duration-500 hover:bg-aakruti-cloud md:p-7">
              <div className="flex items-start justify-between gap-4">
                <h4 className="text-lg font-semibold text-aakruti-ink">{ind}</h4>
                <span
                  aria-hidden="true"
                  className={`drop h-4 w-4 shrink-0 transition-transform duration-500 group-hover:rotate-[225deg] group-hover:scale-150 ${dropBg(cycle[i % 3])}`}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
