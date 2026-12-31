"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { company, waLink } from "@/lib/content";
import { Arrow, Drops, TriStripe, WhatsAppIcon } from "./Brand";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(root, ({ desktop }) => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
      defaults: { ease: "none" },
    });
    tl.to("[data-hero-copy]", { yPercent: desktop ? -18 : -8, opacity: 0.15 }, 0)
      .to("[data-hero-phone]", { y: desktop ? -140 : -60, rotate: 3, scale: 1.06 }, 0)
      .to("[data-hero-glow]", { scale: 1.35, opacity: 0.4 }, 0);
    gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
      const s = parseFloat(el.dataset.speed || "1");
      // sideways drift only on desktop: on phones it pushed the cards off the screen edge
      const drift = desktop ? (parseFloat(el.dataset.drift || "0") || 0) * 80 : 0;
      tl.to(el, { y: (desktop ? -220 : -120) * s, x: drift, rotate: s * (desktop ? 8 : 4) }, 0);
    });
  });

  return (
    <section
      id="top"
      ref={root}
      className="relative overflow-hidden bg-[radial-gradient(120%_80%_at_80%_0%,#eefafa_0%,#ffffff_55%)] pt-[72px]"
    >
      <TriStripe className="absolute left-1/2 top-[75px] -translate-x-1/2" />

      {/* soft dotted texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-72px)] max-w-[1240px] items-center gap-10 px-5 pb-16 pt-14 md:grid-cols-[1.08fr_0.92fr] md:px-8 md:pb-24 md:pt-10">
        {/* Copy */}
        <div data-hero-copy className="relative z-10">
          <p className="eyebrow anim-fade-up" style={{ animationDelay: "0.05s" }}>
            <Drops size={8} /> Real estate branding · India &amp; Dubai
          </p>

          {/* doodle sparks, like a hand-drawn accent */}
          <svg
            aria-hidden="true"
            viewBox="0 0 80 60"
            className="absolute -top-2 left-[min(60vw,470px)] hidden h-14 w-20 text-aakruti-teal md:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path pathLength={1} className="anim-draw" style={{ animationDelay: "1.1s" }} d="M10 40 L22 20" />
            <path pathLength={1} className="anim-draw" style={{ animationDelay: "1.2s" }} d="M30 44 L36 14" />
            <path pathLength={1} className="anim-draw" style={{ animationDelay: "1.3s" }} d="M44 48 C52 24 70 22 72 38 C74 52 58 52 60 40" />
          </svg>

          <h1 className="mt-6 text-[clamp(46px,7.4vw,104px)] leading-[0.98] tracking-[-0.02em] text-aakruti-ink">
            <span className="line-mask">
              <span className="font-light" style={{ animationDelay: "0.1s" }}>
                We don&apos;t create
              </span>
            </span>
            <span className="line-mask">
              <span className="font-display font-black italic text-aakruti-cyan" style={{ animationDelay: "0.2s" }}>
                Brands.
              </span>
            </span>
            <span className="line-mask">
              <span className="font-light" style={{ animationDelay: "0.3s" }}>
                We build
              </span>
            </span>
            <span className="line-mask relative !overflow-visible">
              <span className="relative font-display font-black italic text-aakruti-orange" style={{ animationDelay: "0.4s" }}>
                Legacies.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 24"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[0.12em] left-0 h-[0.22em] w-[96%] text-aakruti-ink"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                >
                  <path pathLength={1} className="anim-draw" style={{ animationDelay: "1s" }} d="M4 14 C 70 4, 160 6, 296 10" />
                  <path
                    pathLength={1}
                    className="anim-draw text-aakruti-orange"
                    stroke="var(--orange)"
                    style={{ animationDelay: "1.25s" }}
                    d="M30 20 C 110 13, 190 14, 270 17"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p className="anim-fade-up mt-8 max-w-[520px] text-[17px] text-aakruti-grey md:text-lg" style={{ animationDelay: "0.6s" }}>
            Aakruti Branding is a full-service branding, design, film and digital studio based in Vadodara, Gujarat. We
            help businesses look as good as they really are, and then get seen by the people who matter.
          </p>

          <div className="anim-fade-up mt-9 flex flex-wrap gap-3" style={{ animationDelay: "0.75s" }}>
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-ink">
              <WhatsAppIcon /> Start a project on WhatsApp
            </a>
            <Link href="/work/" className="btn btn-line">
              See our work <Arrow />
            </Link>
          </div>

          <p className="anim-fade-up mt-8 text-sm text-aakruti-grey" style={{ animationDelay: "0.9s" }}>
            Call or WhatsApp{" "}
            <a href={company.phoneHref} className="font-semibold text-aakruti-ink underline-offset-4 hover:underline">
              {company.phoneDisplay}
            </a>
          </p>
        </div>

        {/* Visual */}
        <div className="relative mx-auto h-[560px] w-full max-w-[520px] md:h-[680px]">
          <div
            data-hero-glow
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(68,192,198,0.22),transparent_65%)] md:h-[560px] md:w-[560px]"
          />
          {/* hand-drawn flight path */}
          <svg
            aria-hidden="true"
            viewBox="0 0 520 640"
            className="absolute inset-0 h-full w-full text-aakruti-teal"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path
              pathLength={1}
              className="anim-draw"
              style={{ animationDelay: "1.2s", animationDuration: "2.4s" }}
              d="M40 520 C 10 420, 120 400, 90 300 C 60 200, 200 120, 300 150 C 420 185, 520 90, 470 40"
            />
            <path
              pathLength={1}
              className="anim-draw"
              style={{ animationDelay: "1.6s", animationDuration: "2s" }}
              d="M300 600 C 400 610, 500 560, 470 470 C 450 410, 380 440, 400 480"
            />
          </svg>

          {/* Sketched hand holding the phone (brand pencil-sketch style) */}
          <div data-hero-phone className="absolute -bottom-24 left-1/2 -translate-x-[46%] md:-bottom-32">
            <div className="anim-phone">
              <div className="anim-bob">
                <HandPhone />
              </div>
            </div>
          </div>

          {/* Floating cards */}
          <div data-speed="1.4" data-drift="-1" className="absolute left-0 top-[12%] md:-left-6">
            <div className="anim-pop anim-bob" style={{ animationDelay: "0.9s, 0s" }}>
              <div className="rounded-2xl bg-white p-4 shadow-[0_24px_50px_-24px_rgba(46,46,46,0.45)]">
                <p className="font-display text-4xl font-black italic leading-none text-aakruti-ink">40+</p>
                <p className="mt-1 text-xs text-aakruti-grey">brands built &amp; grown</p>
                <Drops size={7} className="mt-3" />
              </div>
            </div>
          </div>

          <div data-speed="0.9" data-drift="1" className="absolute right-0 top-[4%] md:-right-4">
            <div className="anim-pop" style={{ animationDelay: "1.05s" }}>
              <div className="w-[118px] rotate-[6deg] overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_24px_50px_-24px_rgba(46,46,46,0.45)] md:w-[138px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/social/canstarlightca-1.webp" alt="Holiday lighting post for Canstar Light, Canada" className="aspect-[4/5] w-full rounded-xl object-cover" />
                <p className="px-1.5 py-1.5 text-[10px] font-semibold text-aakruti-ink">Social · Canada</p>
              </div>
            </div>
          </div>

          <div data-speed="1.8" data-drift="1" className="absolute bottom-[10%] right-0 md:-right-8">
            <div className="anim-pop" style={{ animationDelay: "1.2s" }}>
              <div className="w-[190px] -rotate-[4deg] overflow-hidden rounded-2xl bg-aakruti-ink p-1.5 shadow-[0_24px_50px_-20px_rgba(46,46,46,0.6)] md:w-[220px]">
                <video
                  src="/films/f20-p.mp4"
                  poster="/films/f20.webp"
                  muted
                  autoPlay
                  loop
                  playsInline
                  aria-hidden="true"
                  className="aspect-video w-full rounded-xl object-cover"
                />
                <div className="flex items-center justify-between px-2 py-2 text-[11px] text-white">
                  <span className="font-semibold">51 films &amp; motion</span>
                  <span className="h-2 w-2 animate-pulse rounded-full bg-aakruti-orange" />
                </div>
              </div>
            </div>
          </div>

          <div data-speed="1.2" data-drift="-1" className="absolute bottom-[4%] left-0 md:left-2">
            <div className="anim-pop" style={{ animationDelay: "1.35s" }}>
              <div className="flex items-center gap-3 rounded-full bg-white py-2.5 pl-2.5 pr-5 shadow-[0_24px_50px_-24px_rgba(46,46,46,0.45)]">
                <span className="drop grid h-9 w-9 place-items-center bg-aakruti-yellow text-xs font-bold text-aakruti-ink">3</span>
                <span className="text-xs leading-tight text-aakruti-ink">
                  <b className="block">Countries</b>India · USA · Canada
                </span>
              </div>
            </div>
          </div>

          {/* floating 3D drops */}
          {/* eslint-disable @next/next/no-img-element */}
          <img data-speed="2.2" src="/gfx/drop-yellow.webp" fetchPriority="low" alt="" aria-hidden="true" className="anim-pop absolute right-[24%] top-[0%] w-12 md:w-16" style={{ animationDelay: "1.4s" }} />
          <img data-speed="0.7" src="/gfx/drop-teal.webp" fetchPriority="low" alt="" aria-hidden="true" className="anim-pop absolute left-[10%] top-[48%] w-9 md:w-11" style={{ animationDelay: "1.5s" }} />
          <img data-speed="1.6" src="/gfx/drop-orange.webp" fetchPriority="low" alt="" aria-hidden="true" className="anim-pop absolute bottom-[34%] right-[2%] w-14 md:w-20" style={{ animationDelay: "1.6s" }} />
          {/* eslint-enable @next/next/no-img-element */}
        </div>
      </div>

      {/* scroll cue */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-aakruti-grey md:flex">
        Scroll
        <span className="relative h-10 w-[1.5px] overflow-hidden bg-aakruti-line">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[marquee_1.6s_ease-in-out_infinite] bg-aakruti-ink [animation-name:scrollcue]" />
        </span>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}

// Screen area of /gfx/hero-hand.webp, measured from the artwork (percent of image box).
const SCREEN = { left: "19.43%", top: "4.17%", width: "47.95%", height: "66.41%" };

function HandPhone() {
  return (
    <div className="relative aspect-[1024/1536] w-[330px] [--s:0.618] md:w-[440px] md:[--s:0.824]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/gfx/hero-hand.webp"
        fetchPriority="high"
        alt="Pencil sketch of a hand holding a phone showing Aakruti's work"
        className="absolute inset-0 h-full w-full select-none"
        draggable={false}
      />
      <div className="absolute overflow-hidden rounded-[13px] md:rounded-[18px]" style={SCREEN}>
        {/* the UI is laid out at 256x531 and scaled to the drawn screen */}
        <div className="h-[531px] w-[256px] origin-top-left" style={{ transform: "scale(var(--s))" }}>
          <PhoneScreen />
        </div>
      </div>
    </div>
  );
}

function PhoneScreen() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(180deg,#e9f8f8_0%,#ffffff_38%)]">
          {/* status */}
          <div className="flex items-center justify-between px-6 pt-4 text-[10px] font-semibold text-aakruti-ink">
            <span>9:41</span>
            <span className="flex gap-1">
              <i className="h-1.5 w-3 rounded-sm bg-aakruti-ink" />
              <i className="h-1.5 w-1.5 rounded-full bg-aakruti-ink" />
            </span>
          </div>
          <div className="mt-5 flex items-center justify-between px-4">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white shadow">
              <i className="block h-[2px] w-3 bg-aakruti-ink shadow-[0_4px_0_var(--ink)]" />
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-white py-1 pl-1 pr-2.5 text-[10px] font-semibold shadow">
              <Drops size={6} /> Aakruti
            </span>
          </div>
          <p className="mt-4 px-4 text-[19px] font-semibold leading-[1.15] text-aakruti-ink">
            Give your idea
            <br />a <span className="font-display font-black italic text-aakruti-orange">form.</span>
          </p>
  
          <div className="mt-4 flex items-center justify-between px-4 text-[11px]">
            <b className="text-aakruti-ink">Recent work</b>
            <span className="text-aakruti-grey">See all ›</span>
          </div>
          <div className="mt-2 flex gap-2.5 pl-4">
            {[
              { src: "/work/p1.webp", t: "Goa Daddy", s: "Identity" },
              { src: "/work/p10.webp", t: "Beverages", s: "Packaging" },
            ].map((c) => (
              <div key={c.t} className="w-[126px] shrink-0 overflow-hidden rounded-2xl bg-white shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.src} alt="" className="h-[92px] w-full object-cover" />
                <div className="px-2.5 py-2">
                  <p className="text-[11px] font-semibold text-aakruti-ink">{c.t}</p>
                  <p className="text-[9px] text-aakruti-grey">{c.s}</p>
                </div>
              </div>
            ))}
          </div>
  
          <div className="mt-4 flex items-center justify-between px-4 text-[11px]">
            <b className="text-aakruti-ink">Now playing</b>
            <span className="text-aakruti-grey">Reels ›</span>
          </div>
          <div className="mx-4 mt-2 flex items-center gap-2.5 rounded-2xl bg-white p-2 shadow-md">
            <video
              src="/films/f19-p.mp4"
              poster="/films/f19.webp"
              muted
              autoPlay
              loop
              playsInline
              aria-hidden="true"
              className="h-[64px] w-[40px] rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold text-aakruti-ink">Conquer the World</p>
              <p className="text-[9px] text-aakruti-grey">Bagline · 9:16</p>
            </div>
            <span className="rounded-full bg-aakruti-teal px-2.5 py-1 text-[9px] font-semibold text-aakruti-ink">Live</span>
          </div>
  
          {/* tab bar */}
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-around rounded-2xl bg-white py-2.5 shadow-[0_-6px_20px_-12px_rgba(0,0,0,0.25)]">
            <i className="h-2 w-2 rounded-sm bg-aakruti-teal" />
            <i className="h-2 w-2 rounded-sm border border-aakruti-grey/50" />
            <span className="drop grid h-9 w-9 -translate-y-1 place-items-center bg-aakruti-orange shadow-lg">
              <i className="h-2.5 w-2.5 rounded-full border-2 border-aakruti-ink" />
            </span>
            <i className="h-2 w-2 rounded-full border border-aakruti-grey/50" />
            <i className="h-2 w-2 rounded-full border border-aakruti-grey/50" />
          </div>
        </div>
  );
}
