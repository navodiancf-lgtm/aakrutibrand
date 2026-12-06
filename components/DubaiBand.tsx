"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { realEstate, waLink } from "@/lib/content";
import { Drops, WhatsAppIcon } from "./Brand";

// Line art, drawn by hand in code: Vadodara's palace and clock tower on the left, a generic Dubai skyline on the right
// (a stepped spire, a sail, a frame, towers), joined by a flight path. No photos, no landmarks traced from images.
const vadodara = [
  "M40 280 V205 H360 V280",
  "M60 280 V258 a10 10 0 0 1 20 0 V280 M92 280 V258 a10 10 0 0 1 20 0 V280 M124 280 V258 a10 10 0 0 1 20 0 V280 M256 280 V258 a10 10 0 0 1 20 0 V280 M288 280 V258 a10 10 0 0 1 20 0 V280 M320 280 V258 a10 10 0 0 1 20 0 V280",
  "M160 205 V172 H240 V205 M166 172 Q200 104 234 172 M200 124 V104",
  "M178 280 V240 a22 22 0 0 1 44 0 V280",
  "M64 205 Q86 168 108 205 M292 205 V112 H322 V205 M292 112 L307 82 L322 112",
  "M307 128 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M307 128 V122 M307 128 L312 131",
];
const dubai = [
  "M730 280 V150 H800 V280 M745 280 V166 H785 V280",
  "M820 280 V182 L836 166 L852 182 V280",
  "M870 280 V202 H880 V152 H889 V102 H895 V42 L900 8 L905 42 V102 H911 V152 H920 V202 H930 V280",
  "M948 280 V172 H984 V280 M956 186 H976 M956 204 H976 M956 222 H976 M956 240 H976",
  "M996 280 V206 Q1013 184 1030 206 V280",
  "M1056 280 V118 L1050 98 M1056 118 Q1138 150 1116 280 M1056 146 L1104 172 M1056 184 L1112 212 M1056 222 L1115 248",
];
const ARC = "M310 70 Q640 -46 905 34";

function Clock({ zone, label }: { zone: string; label: string }) {
  const [t, setT] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit" });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, [zone]);
  return (
    <p className="flex items-baseline gap-3">
      <span className="font-display text-[clamp(34px,4vw,54px)] font-black italic tabular-nums leading-none text-white">{t}</span>
      <span className="text-xs uppercase tracking-[0.2em] text-white/60">{label}</span>
    </p>
  );
}

export default function DubaiBand() {
  const root = useRef<HTMLElement>(null);
  const plane = useRef<SVGGElement>(null);
  const arc = useRef<SVGPathElement>(null);

  useSectionMotion(root, () => {
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: "[data-sky]", start: "top 85%", end: "bottom 45%", scrub: 0.8 },
    });
    tl.fromTo("[data-sky-v]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.15, duration: 1 }, 0)
      .fromTo("[data-sky-arc]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2 }, 0.6)
      .fromTo("[data-sky-d]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.15, duration: 1 }, 1.4);
    // the drop flies along the arc
    const path = arc.current;
    const p = { t: 0 };
    tl.to(
      p,
      {
        t: 1,
        duration: 1.2,
        onUpdate: () => {
          if (!path || !plane.current) return;
          const len = path.getTotalLength();
          const pt = path.getPointAtLength(len * p.t);
          plane.current.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
        },
      },
      0.6,
    );
    gsap.from("[data-dubai-copy] > *", {
      y: 40,
      opacity: 0,
      stagger: 0.08,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 75%" },
    });
  });

  return (
    <section ref={root} aria-labelledby="dubai-title" data-wa-zone className="relative overflow-hidden bg-aakruti-ink py-20 text-white md:py-24">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div data-dubai-copy className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="eyebrow !text-white/70">
              <Drops size={8} /> Where we work
            </p>
            <h2 id="dubai-title" className="mt-4 font-display text-[clamp(44px,6.6vw,100px)] font-black uppercase italic leading-[0.9]">
              From Vadodara
              <br />
              to <span className="text-aakruti-teal">Dubai.</span>
            </h2>
            <p className="mt-6 max-w-xl text-white/75">
              Building in Dubai or anywhere in the UAE? We work with developers wherever they build. Briefs, reviews and approvals happen
              over WhatsApp and email, and every file is delivered print-ready and web-ready.
            </p>
          </div>
          <div className="space-y-4 md:justify-self-end">
            <Clock zone="Asia/Kolkata" label="Vadodara · IST" />
            <Clock zone="Asia/Dubai" label="Dubai · GST" />
            <p className="max-w-xs text-sm text-white/60">Studio hours: {realEstate.dubaiHours}.</p>
            <a href={waLink(realEstate.waText)} target="_blank" rel="noopener" className="btn btn-orange">
              <WhatsAppIcon className="h-5 w-5" /> Talk about your project
            </a>
          </div>
        </div>
      </div>

      <svg data-sky viewBox="0 0 1200 300" className="mx-auto mt-12 block w-full max-w-[1240px] md:mt-14" aria-hidden="true">
        <path d="M0 280 H1200" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
        {vadodara.map((d, i) => (
          <path key={`v${i}`} data-sky-v pathLength={1} className="draw-path" d={d} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
        ))}
        <path ref={arc} data-sky-arc pathLength={1} className="draw-path" d={ARC} fill="none" stroke="var(--orange)" strokeWidth="1.8" strokeLinecap="round" />
        <g ref={plane} transform="translate(905 34)">
          <path d="M0 -12 a12 12 0 1 1 -12 12 h12z" fill="var(--yellow)" transform="rotate(45)" />
        </g>
        {dubai.map((d, i) => (
          <path key={`d${i}`} data-sky-d pathLength={1} className="draw-path" d={d} fill="none" stroke="var(--teal)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
        ))}
        <text x="200" y="298" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="13" letterSpacing="4">VADODARA</text>
        <text x="930" y="298" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="13" letterSpacing="4">DUBAI</text>
      </svg>
    </section>
  );
}
