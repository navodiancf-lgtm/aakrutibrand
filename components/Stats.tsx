"use client";

import { useRef } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { stats } from "@/lib/content";
import { TriStripe } from "./Brand";

const numColor = ["text-aakruti-yellow", "text-aakruti-orange", "text-aakruti-teal", "text-white", "text-aakruti-yellow"];

export default function Stats() {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(root, () => {
    gsap.fromTo(
      "[data-band]",
      { clipPath: "inset(0 50% 0 50% round 0px)" },
      {
        clipPath: "inset(0 0% 0 0% round 0px)",
        ease: "power3.out",
        duration: 1.2,
        scrollTrigger: { trigger: root.current, start: "top 85%" },
      },
    );
    gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el, i) => {
      const end = Number(el.dataset.count);
      const obj = { v: 0 };
      gsap.to(obj, {
        v: end,
        duration: 1.6,
        delay: 0.3 + i * 0.08,
        ease: "power2.out",
        onUpdate: () => (el.textContent = String(Math.round(obj.v))),
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    });
    gsap.from("[data-stat]", {
      y: 30,
      opacity: 0,
      stagger: 0.08,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 80%" },
    });
  });

  return (
    <section ref={root} aria-label="Aakruti in numbers" className="relative">
      <div data-band className="relative bg-aakruti-ink">
        <TriStripe className="absolute left-1/2 top-0 -translate-x-1/2" />
        <ul className="mx-auto grid max-w-[1240px] grid-cols-2 gap-y-8 px-5 py-12 md:grid-cols-5 md:px-8 md:py-14">
          {stats.map((s, i) => (
            <li
              key={s.label}
              data-stat
              className={`flex items-center gap-4 md:justify-center ${
                i > 0 ? "md:border-l md:border-white/15" : ""
              } ${i === stats.length - 1 ? "col-span-2 md:col-span-1" : ""}`}
            >
              <span className={`font-display text-[clamp(44px,5vw,64px)] font-black italic leading-none ${numColor[i]}`}>
                <span data-count={s.value}>{s.value}</span>
                {s.suffix}
              </span>
              <span className="text-[13px] leading-tight text-white/75">
                <b className="block font-semibold text-white">{s.label}</b>
                {s.sub}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
