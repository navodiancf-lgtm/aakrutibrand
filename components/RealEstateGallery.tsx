"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap, ScrollTrigger, useSectionMotion } from "@/lib/gsap";
import { reImg, realEstateWork, type ReCreative } from "@/lib/content";
import { Drops } from "./Brand";

type Item = ReCreative & { project: string; area: string };

export default function RealEstateGallery() {
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<number | null>(null);

  const all: Item[] = useMemo(
    () => realEstateWork.flatMap((p) => p.creatives.map((c) => ({ ...c, project: p.name, area: p.area }))),
    [],
  );
  const list = filter === "all" ? all : all.filter((i) => i.project === filter);

  useSectionMotion(root, () => {
    gsap.from("[data-re-head] > *", {
      y: 40,
      opacity: 0,
      stagger: 0.08,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 80%" },
    });
  });

  // tiles rise in, row by row, every time the filter changes
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tiles = gsap.utils.toArray<HTMLElement>("[data-re-tile]", root.current);
    const tw = gsap.fromTo(
      tiles,
      { y: 60, opacity: 0, clipPath: "inset(18% 0 0 0 round 22px)" },
      {
        y: 0,
        opacity: 1,
        clipPath: "inset(0% 0 0 0 round 22px)",
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.06,
        scrollTrigger: { trigger: "[data-re-grid]", start: "top 85%" },
      },
    );
    ScrollTrigger.refresh();
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
      gsap.set(tiles, { clearProps: "all" });
    };
  }, [filter]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null) {
      if (!d.open) d.showModal();
      window.dispatchEvent(new CustomEvent("aakruti:lock", { detail: true }));
    } else if (d.open) d.close();
  }, [open]);

  const step = (dir: number) => setOpen((o) => (o === null ? o : (o + dir + list.length) % list.length));
  const current = open !== null ? list[open] : null;
  const projects = ["all", ...realEstateWork.map((p) => p.name)];

  return (
    <section id="re-work" ref={root} aria-labelledby="re-work-title" className="scroll-mt-24 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div data-re-head className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">
              <Drops size={8} /> Real estate campaigns
            </p>
            <h2 id="re-work-title" className="h-section layer-type mt-4 text-[clamp(40px,5.6vw,84px)]">
              Homes sell on <br />
              a <span className="text-aakruti-orange">feeling.</span>
            </h2>
          </div>
          <p className="max-w-sm text-aakruti-grey">
            Launch teasers, amenity posts, festive greetings and possession ads for five Vadodara projects. Earlier work by our team,
            created before Aakruti Branding.
          </p>
        </div>

        <div role="group" aria-label="Filter by project" className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-1">
          {projects.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={filter === p}
              onClick={() => setFilter(p)}
              className="shrink-0 whitespace-nowrap rounded-full border border-aakruti-line px-4 py-2 text-sm text-aakruti-ink transition-colors hover:border-aakruti-ink aria-pressed:border-aakruti-ink aria-pressed:bg-aakruti-ink aria-pressed:text-white"
            >
              {p === "all" ? `All (${all.length})` : p}
            </button>
          ))}
        </div>

        <ul data-re-grid className="mt-8 columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
          {list.map((c, i) => (
            <li key={`${filter}-${c.id}`} data-re-tile className="mb-3 break-inside-avoid md:mb-5">
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block w-full overflow-hidden rounded-[22px] rounded-br-[6px] bg-aakruti-cloud text-left"
                aria-label={`Open: ${c.alt}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={reImg(c.id)}
                  alt={c.alt}
                  width={c.w}
                  height={c.h}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <span className="absolute inset-x-2 bottom-2 flex translate-y-2 items-center justify-between gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs text-aakruti-ink opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <b className="truncate">{c.project}</b>
                  <span className="shrink-0 text-aakruti-grey">View</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        onClose={() => {
          setOpen(null);
          window.dispatchEvent(new CustomEvent("aakruti:lock", { detail: false }));
        }}
        onClick={(e) => e.target === dialog.current && setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label={current ? current.project : "Real estate creative"}
        className="m-auto max-h-[94svh] w-[min(94vw,820px)] overflow-visible bg-transparent p-0 text-white"
      >
        {current && (
          <figure className="flex flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={current.id}
              src={reImg(current.id)}
              alt={current.alt}
              width={current.w}
              height={current.h}
              className="max-h-[76svh] w-auto max-w-full rounded-2xl bg-white object-contain"
            />
            <figcaption className="mt-4 flex w-full flex-wrap items-center justify-between gap-3">
              <span className="text-sm">
                <b>{current.project}</b> <span className="text-white/60">· {current.area}</span>
              </span>
              <span className="flex gap-2">
                <button type="button" onClick={() => step(-1)} className="btn btn-line !border-white !py-2.5 text-sm !text-white" aria-label="Previous">
                  ←
                </button>
                <button type="button" onClick={() => step(1)} className="btn btn-line !border-white !py-2.5 text-sm !text-white" aria-label="Next">
                  →
                </button>
                <button type="button" onClick={() => setOpen(null)} className="btn btn-orange !py-2.5 text-sm" autoFocus>
                  Close
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  );
}
