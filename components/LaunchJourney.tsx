"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useSectionMotion } from "@/lib/gsap";
import { launchStages } from "@/lib/content";
import { Arrow, Drops } from "./Brand";

// A line-art tower that rises floor by floor while the four stages of a real estate launch scroll past.
// Without motion (or JS) the tower is simply drawn in full and every stage reads normally.

const FLOORS = 20;
const PER_STAGE = FLOORS / 4;
const FLOOR_H = 24;
const GROUND = 600;
const stageFill = ["var(--yellow)", "var(--orange)", "var(--teal)"];

function Tower() {
  return (
    <svg viewBox="0 0 360 640" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* crane */}
      <g data-crane stroke="var(--grey)" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M300 600 V58" />
        <path d="M292 600 V58 M308 600 V58" strokeWidth="1" opacity="0.5" />
        <path d="M140 64 H352 M300 40 L140 64 M300 40 L352 64 M300 40 V58" />
        <g data-trolley>
          <rect x="196" y="62" width="16" height="8" rx="2" fill="var(--white)" />
          <path data-hook d="M204 70 V150" strokeWidth="1.5" />
          <path d="M198 150 h12 v8 a6 6 0 0 1 -12 0z" fill="var(--orange)" stroke="none" />
        </g>
      </g>

      {/* ground */}
      <path d="M0 600 H360" stroke="var(--grey)" strokeWidth="2" />
      <path d="M20 612 H120 M180 612 H340" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" />

      {/* sides */}
      <path data-side pathLength={1} className="draw-path" d={`M60 ${GROUND} V${GROUND - FLOORS * FLOOR_H}`} stroke="var(--ink)" strokeWidth="2.5" fill="none" />
      <path data-side pathLength={1} className="draw-path" d={`M240 ${GROUND} V${GROUND - FLOORS * FLOOR_H}`} stroke="var(--ink)" strokeWidth="2.5" fill="none" />

      {/* floors: slab + five windows, coloured by the stage they belong to */}
      {Array.from({ length: FLOORS }, (_, i) => {
        const top = GROUND - (i + 1) * FLOOR_H;
        const stage = Math.floor(i / PER_STAGE);
        return (
          <g key={i} data-floor data-stage-of={stage}>
            <path d={`M56 ${top} H244`} stroke="var(--ink)" strokeWidth="2" />
            {Array.from({ length: 5 }, (_, k) => (
              <rect
                key={k}
                x={72 + k * 34}
                y={top + 6}
                width="22"
                height="13"
                rx="2"
                fill={stage < 3 ? stageFill[stage] : stageFill[(k + i) % 3]}
                fillOpacity={0.9}
                stroke="var(--ink)"
                strokeWidth="1"
              />
            ))}
          </g>
        );
      })}

      {/* roof and the Aakruti drop raised on top */}
      <g data-roof>
        <path d={`M50 ${GROUND - FLOORS * FLOOR_H} H250`} stroke="var(--ink)" strokeWidth="3" />
        <path d={`M150 ${GROUND - FLOORS * FLOOR_H} V52`} stroke="var(--ink)" strokeWidth="2" />
        <path d="M150 52 h28 a14 14 0 1 0 -14 -14 v14z" transform="translate(-14 0)" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export default function LaunchJourney({ detail = false }: { detail?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useSectionMotion(root, ({ el }) => {
    el.setAttribute("data-journey-on", "");
    const stages = gsap.utils.toArray<HTMLElement>("[data-stage]", el);
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: "[data-stages]",
        start: "top 65%",
        end: "bottom 70%",
        scrub: 0.6,
      },
    });
    tl.fromTo("[data-side]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: FLOORS }, 0)
      .from("[data-floor]", { opacity: 0, y: 18, stagger: 1, duration: 1 }, 0)
      .fromTo("[data-trolley]", { x: 0 }, { x: 110, duration: FLOORS }, 0)
      .fromTo("[data-hook]", { scaleY: 1 }, { scaleY: 0.3, transformOrigin: "50% 0%", duration: FLOORS }, 0)
      .from("[data-roof]", { opacity: 0, y: 30, duration: 1.5 }, FLOORS - 0.5)
      .to("[data-crane]", { opacity: 0.15, duration: 1 }, FLOORS);

    const triggers = stages.map((s, i) =>
      ScrollTrigger.create({
        trigger: s,
        start: "top 60%",
        end: "bottom 60%",
        onToggle: (self) => self.isActive && setActive(i),
      }),
    );
    return () => {
      triggers.forEach((t) => t.kill());
      el.removeAttribute("data-journey-on");
    };
  });

  return (
    <section ref={root} aria-labelledby="journey-title" className="journey relative bg-aakruti-cloud py-20 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow">
            <Drops size={8} /> How we launch a project
          </p>
          <h2 id="journey-title" className="h-section layer-type mt-4 text-[clamp(40px,5.6vw,84px)]">
            From teaser <br />
            to <span className="text-aakruti-orange">possession.</span>
          </h2>
          <p className="mt-5 max-w-lg text-aakruti-grey">
            A building takes years. Its brand has to work from the first hoarding to the last unit sold. Here is how we&apos;ll give your
            project a form, stage by stage.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-[96px_1fr] gap-5 sm:grid-cols-[150px_1fr] md:mt-16 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16">
          {/* the tower stays in view while the stages scroll */}
          <div className="relative">
            <div className="sticky top-[96px] h-[180px] sm:h-[270px] md:top-[14vh] md:h-[72vh]">
              <Tower />
              <p aria-hidden="true" className="mt-2 hidden text-center text-sm text-aakruti-grey md:block">
                Stage <span className="font-display text-lg font-black italic text-aakruti-ink">0{active + 1}</span> / 04 ·{" "}
                {launchStages[active].stage}
              </p>
            </div>
          </div>

          <ol data-stages className="relative">
            {launchStages.map((s, i) => (
              <li
                key={s.stage}
                data-stage
                data-active={active === i ? "" : undefined}
                className={`journey-stage flex flex-col justify-center border-l-2 border-aakruti-line py-8 pl-5 transition-[opacity,border-color] duration-500 md:pl-10 ${
                  detail ? "md:min-h-[62vh]" : "md:min-h-[42vh]"
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-aakruti-teal-ink">
                  Stage 0{i + 1} · {s.stage}
                </p>
                <h3 className="mt-3 font-display text-[clamp(26px,3.2vw,46px)] font-black uppercase italic leading-[0.95] text-aakruti-ink">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-md text-aakruti-grey">{s.text}</p>
                {detail && (
                  <ul className="mt-5 flex flex-wrap gap-2 text-sm">
                    {s.items.map((t) => (
                      <li key={t} className="rounded-full border border-aakruti-line bg-white px-3.5 py-1.5 text-aakruti-ink">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>

        {!detail && (
          <Link href="/real-estate/" className="btn btn-ink mt-6 md:ml-[calc(45%+64px)]">
            Real estate, in detail <Arrow />
          </Link>
        )}
      </div>
    </section>
  );
}
