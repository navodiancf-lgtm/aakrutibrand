"use client";

import { useRef } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { about, founder, mission, pillars, values, vision } from "@/lib/content";
import { Drops, TriStripe, dropBg } from "./Brand";

export default function About() {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(root, ({ desktop }) => {
    // word-by-word ink-in, scrubbed by scroll
    gsap.fromTo(
      "[data-word]",
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: { trigger: "[data-reveal-text]", start: "top 80%", end: "bottom 45%", scrub: true },
      },
    );
    gsap.from("[data-pillar]", {
      y: 80,
      opacity: 0,
      rotate: (i: number) => (i - 1) * 4,
      stagger: 0.12,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: { trigger: "[data-pillars]", start: "top 80%" },
    });
    gsap.from("[data-pillar-icon]", {
      scale: 0.4,
      opacity: 0,
      rotate: -90,
      stagger: 0.12,
      duration: 1,
      delay: 0.3,
      ease: "back.out(2)",
      scrollTrigger: { trigger: "[data-pillars]", start: "top 80%" },
    });
    gsap.utils.toArray<HTMLElement>("[data-pillar-icon]").forEach((icon, i) => {
      gsap.fromTo(
        icon,
        { y: 30 + i * 10 },
        { y: -30 - i * 10, ease: "none", scrollTrigger: { trigger: "[data-pillars]", start: "top bottom", end: "bottom top", scrub: true } },
      );
    });
    // founder photo: round mask rotates into place
    gsap.fromTo(
      "[data-founder-img]",
      { rotate: -18, scale: 0.8 },
      {
        rotate: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: "[data-founder]", start: "top 90%", end: "center center", scrub: true },
      },
    );
    gsap.fromTo(
      "[data-founder-ring]",
      { rotate: 0 },
      { rotate: 120, ease: "none", scrollTrigger: { trigger: "[data-founder]", start: "top bottom", end: "bottom top", scrub: true } },
    );
    gsap.from("[data-founder-copy] > *", {
      y: 40,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: "[data-founder]", start: "top 70%" },
    });
    if (desktop) {
      gsap.to("[data-values-track]", {
        xPercent: -30,
        ease: "none",
        scrollTrigger: { trigger: "[data-values]", start: "top bottom", end: "bottom top", scrub: true },
      });
    }
    gsap.from("[data-vm] > *", {
      y: 40,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: "[data-vm]", start: "top 75%" },
    });
  });

  const words = about.split(" ");

  return (
    <section id="about" ref={root} className="relative overflow-hidden bg-white py-20 md:py-24">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div className="relative">
            <p className="eyebrow">
              <Drops size={8} /> About Aakruti
            </p>
            <h2 className="h-section layer-type mt-5 text-[clamp(44px,6vw,84px)]">
              We give ideas a <span className="text-aakruti-orange">form.</span>
            </h2>
            <p className="mt-6 max-w-sm text-aakruti-grey">
              <span className="font-semibold text-aakruti-ink">આકૃતિ</span> (Aakruti) is Gujarati and Sanskrit for
              &ldquo;form, shape, figure&rdquo;. That is the job: take an idea and give it a shape people remember.
            </p>
          </div>
          <p data-reveal-text className="text-[clamp(22px,2.6vw,36px)] font-medium leading-[1.3] text-aakruti-ink">
            {words.map((w, i) => (
              <span key={i} data-word className="inline">
                {w}{" "}
              </span>
            ))}
          </p>
        </div>

        {/* pillars */}
        <div data-pillars className="mt-14 grid gap-5 md:mt-16 md:grid-cols-3">
          {pillars.map((p) => (
            <article
              key={p.title}
              data-pillar
              className="group relative rounded-[28px] border border-aakruti-line bg-aakruti-cloud/60 p-7 transition-colors duration-500 hover:bg-white md:p-9"
            >
              <div className="flex items-start justify-between">
                <span
                  data-pillar-pop
                  className="-ml-2 -mt-3 block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:rotate-[-6deg]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    data-pillar-icon
                    src={p.icon}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="h-28 w-28 object-contain drop-shadow-[0_18px_22px_rgba(46,46,46,0.18)] md:h-32 md:w-32"
                  />
                </span>
                <span className={`drop mt-2 h-3 w-3 ${dropBg(p.color)}`} aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-aakruti-ink">{p.title}</h3>
              <p className="mt-3 text-aakruti-grey">{p.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-aakruti-grey">
          Graphic design, social media marketing, motion and film, photography, web development and custom software:{" "}
          <b className="text-aakruti-ink">one partner, one creative direction, one team accountable for the result.</b> Our
          style is bold, impactful and premium.
        </p>

        {/* founder */}
        <div data-founder className="mt-20 grid items-center gap-12 md:mt-24 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
          <div className="relative mx-auto w-full max-w-[420px]">
            <svg
              data-founder-ring
              aria-hidden="true"
              viewBox="0 0 200 200"
              className="absolute -inset-[8%] h-[116%] w-[116%] text-aakruti-teal"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeDasharray="2 4"
            >
              <circle cx="100" cy="100" r="96" />
            </svg>
            <div data-founder-img className="relative rounded-full aspect-square overflow-hidden bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/umang-patel.webp"
                alt="Umang Patel, Director of Aakruti Branding"
                loading="lazy"
                className="absolute left-[5%] top-[-4.5%] h-auto w-[90%] max-w-none"
              />
            </div>
            <span className="drop-3d absolute -right-2 bottom-6 h-12 w-12 bg-aakruti-orange" aria-hidden="true" />
            <span className="drop-3d absolute -left-3 top-10 h-8 w-8 bg-aakruti-yellow" aria-hidden="true" />
          </div>
          <div data-founder-copy>
            <p className="eyebrow">Founder&apos;s note</p>
            <blockquote className="mt-5 text-[clamp(24px,2.8vw,38px)] font-light leading-[1.25] text-aakruti-ink">
              &ldquo;We don&apos;t just design, we{" "}
              <span className="font-display font-black italic text-aakruti-orange">build legacies.</span> Every brand that
              walks into Aakruti deserves to walk out looking bigger, clearer and more confident than when it came in.&rdquo;
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <TriStripe width={72} />
              <p>
                <b className="text-aakruti-ink">{founder.name}</b>
                <span className="text-aakruti-grey">, {founder.role}</span>
              </p>
            </div>
            <p className="mt-4 max-w-lg text-aakruti-grey">{founder.bio}</p>
          </div>
        </div>
      </div>

      {/* values marquee, scroll-driven */}
      <div data-values className="mt-16 overflow-hidden border-y border-aakruti-line py-6 md:mt-20">
        <div data-values-track className="flex w-max gap-10 whitespace-nowrap">
          {[...values, ...values, ...values].map((v, i) => (
            <span key={i} className="h-section flex items-center gap-10 text-[clamp(32px,4.5vw,64px)]">
              {v}
              <span className={`drop inline-block h-5 w-5 ${dropBg((["yellow", "orange", "teal"] as const)[i % 3])}`} />
            </span>
          ))}
        </div>
      </div>

      {/* vision & mission */}
      <div data-vm className="mx-auto mt-16 grid max-w-[1240px] gap-12 px-5 md:mt-20 md:grid-cols-2 md:px-8">
        <div>
          <p className="eyebrow">Vision</p>
          <p className="mt-5 text-[clamp(22px,2.4vw,32px)] font-light leading-snug text-aakruti-ink">{vision}</p>
        </div>
        <div>
          <p className="eyebrow">Mission</p>
          <ol className="mt-5 space-y-4">
            {mission.map((m, i) => (
              <li key={i} className="flex gap-4 border-b border-aakruti-line pb-4">
                <span className="font-display text-lg font-black italic text-aakruti-teal-ink">0{i + 1}</span>
                <span className="text-aakruti-ink">{m}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
