"use client";

import { useRef } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";

/**
 * Kinetic "text effect" block (reference: layered colour-offset display type).
 * A giant word sits on top of three tri-colour copies; on scroll the copies
 * fan out like an extrusion while outline words drift behind and a film card
 * rises through the middle.
 */
const rows = [
  "brands · films · websites · packaging · reels ·",
  "identity · motion · software · campaigns · print ·",
  "strategy · craft · launch · growth · legacy ·",
];

export default function TextFx() {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(root, ({ desktop }) => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root.current,
        start: "top top",
        end: desktop ? "+=140%" : "+=90%",
        scrub: 0.8,
        pin: true,
      },
      defaults: { ease: "none", duration: 1 },
    });
    const off = desktop ? 1 : 0.55;
    tl.fromTo("[data-fx-word]", { scale: 0.82, yPercent: 8 }, { scale: 1, yPercent: 0 }, 0)
      .fromTo("[data-fx='y']", { x: 0, y: 0 }, { x: -10 * off, y: 12 * off }, 0)
      .fromTo("[data-fx='o']", { x: 0, y: 0 }, { x: -20 * off, y: 24 * off }, 0)
      .fromTo("[data-fx='t']", { x: 0, y: 0 }, { x: -30 * off, y: 36 * off }, 0)
      .fromTo("[data-fx-row='0']", { xPercent: 0 }, { xPercent: -22 }, 0)
      .fromTo("[data-fx-row='1']", { xPercent: -22 }, { xPercent: 0 }, 0)
      .fromTo("[data-fx-row='2']", { xPercent: 0 }, { xPercent: -18 }, 0)
      .fromTo("[data-fx-card]", { yPercent: 70, rotate: 8, opacity: 0 }, { yPercent: 0, rotate: -3, opacity: 1, duration: 0.45 }, 0.05)
      .fromTo("[data-fx-caption]", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.25 }, 0.45);
  });

  const word = "LEGACIES";
  const layer = "absolute inset-0 select-none";

  return (
    <section
      ref={root}
      aria-label="We build legacies"
      className="relative flex h-[100svh] min-h-[560px] items-center overflow-hidden bg-aakruti-ink text-white"
    >
      {/* outline words */}
      <div aria-hidden="true" className="absolute inset-0 flex flex-col justify-center gap-[2vh] opacity-60">
        {rows.map((r, i) => (
          <p
            key={i}
            data-fx-row={i}
            className="whitespace-nowrap font-display text-[clamp(48px,9vw,140px)] font-black italic leading-none text-transparent [-webkit-text-stroke:1.2px_rgba(255,255,255,0.28)]"
          >
            {r} {r}
          </p>
        ))}
      </div>

      {/* giant layered word */}
      <div className="relative mx-auto w-full px-4 text-center">
        <div data-fx-word className="relative inline-block font-display text-[clamp(68px,19vw,300px)] font-black italic leading-[0.85] tracking-[-0.03em]">
          <span aria-hidden="true" data-fx="t" className={`${layer} text-aakruti-teal`}>
            {word}
          </span>
          <span aria-hidden="true" data-fx="o" className={`${layer} text-aakruti-orange`}>
            {word}
          </span>
          <span aria-hidden="true" data-fx="y" className={`${layer} text-aakruti-yellow`}>
            {word}
          </span>
          <h2 className="relative text-white">
            <span className="sr-only">We build </span>
            {word}
          </h2>
        </div>

        {/* film card rising through the word */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            data-fx-card
            className="w-[min(28vw,230px)] overflow-hidden rounded-[22px] bg-white p-1.5 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)]"
          >
            <video
              src="/films/f30-p.mp4"
              poster="/films/f30.webp"
              muted
              autoPlay
              loop
              playsInline
              aria-hidden="true"
              className="aspect-[9/16] w-full rounded-[16px] object-cover"
            />
          </div>
        </div>
      </div>

      <p
        data-fx-caption
        className="absolute inset-x-0 bottom-[7vh] mx-auto max-w-[560px] px-6 text-center text-[17px] text-white/80 md:text-lg"
      >
        Your logo is the first handshake. Make it a firm one. Then make every reel, page and pitch after it just as
        sure.
      </p>
    </section>
  );
}
