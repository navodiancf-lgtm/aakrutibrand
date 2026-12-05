"use client";

import { useRef, useState } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { faqs, waysToWork, whyUs } from "@/lib/content";
import { Drops, cycle, dropBg } from "./Brand";

export default function Why() {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(root, ({ desktop }) => {
    gsap.from("[data-why]", {
      y: 60,
      opacity: 0,
      stagger: 0.08,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: "[data-why-grid]", start: "top 78%" },
    });
    // raised fist punches up through the section
    gsap.fromTo(
      "[data-why-fist]",
      { yPercent: 45, rotate: desktop ? 8 : 4 },
      { yPercent: -10, rotate: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 20%", scrub: true } },
    );
  });

  return (
    <section ref={root} aria-labelledby="why-title" className="relative overflow-hidden bg-aakruti-cloud py-20 md:py-28">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        data-why-fist
        src="/gfx/fist-sketch.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -top-6 right-[2%] w-[150px] opacity-90 [mask-image:linear-gradient(to_bottom,black_55%,transparent_92%)] sm:w-[200px] md:right-[6%] md:w-[300px]"
      />
      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <p className="eyebrow">
          <Drops size={8} /> Why Aakruti
        </p>
        <h2 id="why-title" className="h-section layer-type mt-4 text-[clamp(40px,5.4vw,80px)]">
          Why brands
          <br />
          <span className="text-aakruti-orange">stay.</span>
        </h2>

        <ul data-why-grid className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w, i) => (
            <li
              key={w.title}
              data-why
              className="group relative overflow-hidden rounded-[28px] rounded-br-[6px] bg-white p-7 pb-20 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 md:p-8 md:pb-20"
            >
              {/* ink rises from the sharp drop corner on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom-right scale-0 rounded-[inherit] bg-aakruti-ink transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.6]"
              />
              <span
                aria-hidden="true"
                data-why-drop
                className={`drop absolute -bottom-16 -right-16 h-24 w-24 opacity-0 transition-all duration-700 group-hover:-bottom-8 group-hover:-right-8 group-hover:opacity-100 ${dropBg(cycle[i % 3])}`}
              />
              <span className="relative font-display text-5xl font-black italic leading-none text-aakruti-line transition-colors duration-500 group-hover:text-aakruti-yellow">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="relative mt-6 text-xl font-semibold text-aakruti-ink transition-colors duration-500 group-hover:text-white">{w.title}</h3>
              <p className="relative mt-2 text-aakruti-ink/75 transition-colors duration-500 group-hover:text-white/80">{w.text}</p>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}

// Ways to work with us (contact page)
export function Ways() {
  const root = useRef<HTMLElement>(null);
  useSectionMotion(root, () => {
    gsap.from("[data-way]", {
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: "[data-ways]", start: "top 85%" },
    });
    gsap.fromTo(
      "[data-way-stripe]",
      { scaleX: 0 },
      { scaleX: 1, duration: 1.1, stagger: 0.15, delay: 0.3, ease: "expo.out", scrollTrigger: { trigger: "[data-ways]", start: "top 85%" } },
    );
  });
  return (
    <section ref={root} aria-label="Ways to work with us" className="bg-aakruti-cloud py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        {/* ways to work */}
        <div data-ways className="">
          <h3 className="h-section text-[clamp(30px,3.4vw,48px)]">Ways to work with us</h3>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {waysToWork.map((w, i) => (
              <li key={w.title} data-way className="relative overflow-hidden rounded-[28px] rounded-br-[6px] border-2 border-aakruti-ink bg-white p-7">
                <span data-way-stripe aria-hidden="true" className="tri-stripe absolute left-0 top-0 !h-[6px] !w-full origin-left">
                  <i />
                  <i />
                  <i />
                </span>
                <span className={`drop block h-8 w-8 ${dropBg(cycle[i])}`} aria-hidden="true" />
                <h4 className="mt-6 text-2xl font-semibold text-aakruti-ink">{w.title}</h4>
                <p className="mt-2 text-aakruti-ink/75">{w.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-aakruti-grey">Pricing is shared in a written proposal, once we understand your brief.</p>
        </div>

      </div>
    </section>
  );
}

// Questions (contact page)
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section aria-label="Questions" className="bg-aakruti-cloud pb-20 md:pb-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        {/* FAQ */}
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h3 className="h-section text-[clamp(30px,3.4vw,48px)]">Questions</h3>
            <p className="mt-4 max-w-sm text-aakruti-grey">Maybe your question has been answered. If not, ask us on WhatsApp.</p>
          </div>
          <ul className="divide-y divide-aakruti-line border-y border-aakruti-line">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q}>
                  <h4>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-aakruti-ink"
                    >
                      {f.q}
                      <span
                        aria-hidden="true"
                        className={`drop grid h-8 w-8 shrink-0 place-items-center transition-all duration-500 ${
                          isOpen ? "rotate-[225deg] bg-aakruti-orange" : "bg-white"
                        }`}
                      >
                        <span className="text-lg leading-none">+</span>
                      </span>
                    </button>
                  </h4>
                  <div
                    id={`faq-${i}`}
                    role="region"
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-xl pb-6 text-aakruti-ink/75">{f.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
