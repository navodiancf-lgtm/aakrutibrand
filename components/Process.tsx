"use client";

import { useRef } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { process } from "@/lib/content";
import { Drops, cycle, dropBg } from "./Brand";

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(root, ({ desktop }) => {
    // the sketch draws itself from the scribble to the finished form
    gsap.fromTo(
      "[data-idea]",
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        ease: "none",
        scrollTrigger: { trigger: "[data-idea]", start: "top 85%", end: "bottom 45%", scrub: true },
      },
    );
    gsap.fromTo(
      "[data-line]",
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: "[data-steps]", start: "top 60%", end: "bottom 60%", scrub: true },
      },
    );
    gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step, i) => {
      const fromX = desktop ? (i % 2 === 0 ? -60 : 60) : 40;
      gsap.from(step.querySelector("[data-step-card]"), {
        x: fromX,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: step, start: "top 75%" },
      });
      gsap.from(step.querySelector("[data-step-dot]"), {
        scale: 0,
        rotate: -180,
        duration: 0.8,
        ease: "back.out(2.2)",
        scrollTrigger: { trigger: step, start: "top 62%" },
      });
    });
  });

  return (
    <section id="process" ref={root} className="relative overflow-x-clip bg-white pb-16 pt-24 md:pb-20 md:pt-36">
      <div className="mx-auto max-w-[1100px] px-5 md:px-8">
        <div className="text-left md:text-center">
          <p className="eyebrow md:justify-center">
            <Drops size={8} /> Process
          </p>
          <h2 className="h-section layer-type mt-4 text-[clamp(40px,5.4vw,76px)]">
            Idea to <span className="text-aakruti-orange">form.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-aakruti-grey">
            Here is how we&apos;ll give your idea a form, step by step.
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-idea
            src="/gfx/idea-to-form.webp"
            alt="Pencil sketch of a scribbled lightbulb turning into a clean, solid shape"
            loading="lazy"
            className="mx-auto mt-10 w-full max-w-[760px]"
          />
        </div>

        <ol data-steps className="relative mt-16 md:mt-24">
          {/* spine */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[19px] top-0 w-[2px] bg-aakruti-line md:left-1/2 md:-translate-x-1/2"
          />
          <span
            data-line
            aria-hidden="true"
            className="absolute bottom-0 left-[19px] top-0 w-[2px] origin-top bg-[linear-gradient(180deg,var(--yellow),var(--orange),var(--teal))] md:left-1/2 md:-translate-x-1/2"
          />

          {process.map((p, i) => {
            const right = i % 2 === 1;
            return (
              <li
                key={p.title}
                data-step
                className="relative grid grid-cols-[40px_1fr] gap-5 pb-12 last:pb-0 md:grid-cols-[1fr_80px_1fr] md:gap-0 md:pb-16"
              >
                <div aria-hidden="true" className={`hidden md:block ${right ? "md:order-1" : "md:order-3"}`} />
                <div className="relative z-10 order-1 flex justify-center md:order-2">
                  <span
                    data-step-dot
                    className={`drop grid h-10 w-10 place-items-center font-display text-sm font-black italic text-aakruti-ink shadow-[0_10px_20px_-8px_rgba(46,46,46,0.5)] ${dropBg(cycle[i % 3])}`}
                  >
                    {i + 1}
                  </span>
                </div>
                <div
                  data-step-card
                  className={`rounded-3xl border border-aakruti-line bg-white p-6 shadow-[0_24px_50px_-40px_rgba(46,46,46,0.5)] md:p-7 order-2 ${
                    right ? "md:order-3" : "md:order-1 md:text-right"
                  }`}
                >
                  <h3 className="h-section text-[26px] md:text-[30px]">{p.title}</h3>
                  <p className="mt-2 text-aakruti-ink/80">{p.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
