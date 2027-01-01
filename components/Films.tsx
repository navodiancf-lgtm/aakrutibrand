"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useSectionMotion } from "@/lib/gsap";
import { filmBreakdown, filmCats, films, type Film, type FilmCat } from "@/lib/content";

const ratioClass: Record<Film["ratio"], string> = {
  "9:16": "aspect-[9/16]",
  "1:1": "aspect-square",
  "16:9": "aspect-video",
  "4:5": "aspect-[4/5]",
};
// only the kinds that have a film to show get a filter
const shownCats = filmCats.filter((c) => films.some((f) => f.cat === c.id));
const catLabel = (c: FilmCat) => filmCats.find((x) => x.id === c)!.label;

export default function Films() {
  const root = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<FilmCat | "all">("all");
  const [playing, setPlaying] = useState<Film | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useSectionMotion(root, () => {
    gsap.from("[data-film-head] > *", {
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 75%" },
    });
    gsap.utils.toArray<HTMLElement>("[data-fcount]").forEach((el) => {
      const end = Number(el.dataset.fcount);
      const o = { v: 0 };
      gsap.to(o, {
        v: end,
        duration: 1.4,
        ease: "power2.out",
        onUpdate: () => (el.textContent = String(Math.round(o.v))),
        scrollTrigger: { trigger: el, start: "top 90%" },
      });
    });
  });

  // animate cards in whenever the filter changes
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = root.current?.querySelectorAll("[data-film]");
    if (!cards?.length) return;
    const tw = gsap.fromTo(
      cards,
      { y: 60, opacity: 0, rotate: 2 },
      {
        y: 0,
        opacity: 1,
        rotate: 0,
        duration: 0.9,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current?.querySelector("[data-film-grid]"), start: "top 85%" },
      },
    );
    ScrollTrigger.refresh();
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, [filter]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (playing) {
      d.showModal();
      window.dispatchEvent(new CustomEvent("aakruti:lock", { detail: true }));
    } else if (d.open) d.close();
  }, [playing]);

  const list = films.filter((f) => filter === "all" || f.cat === filter);

  return (
    <div id="films" ref={root} className="scroll-mt-24 bg-aakruti-ink py-24 text-white md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div data-film-head className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow !text-white/70">Films, animation &amp; motion</p>
            <h2 className="mt-4 font-display text-[clamp(44px,6.4vw,96px)] font-black uppercase italic leading-[0.95]">
              <span className="text-white">Design in</span>
              <br />
              <span className="text-aakruti-orange">motion.</span>
            </h2>
            <p className="mt-5 max-w-lg text-white/70">
              Brand ads, motion graphics, reels, corporate films and AI cinema. Each film here is shown in its real format. Hover to
              preview, tap to watch.
            </p>
          </div>
          <dl className="grid grid-cols-5 gap-3 md:gap-6">
            {filmBreakdown.map((b, i) => (
              <div key={b.label} className="text-center md:text-left">
                <dt className="sr-only">{b.label}</dt>
                <dd
                  className={`font-display text-3xl font-black italic md:text-5xl ${
                    ["text-aakruti-yellow", "text-aakruti-orange", "text-aakruti-teal", "text-white", "text-aakruti-cyan"][i]
                  }`}
                >
                  <span data-fcount={b.n}>{b.n}</span>
                </dd>
                <p aria-hidden="true" className="mt-1 text-[11px] leading-tight text-white/60 md:text-xs">
                  {b.label}
                </p>
              </div>
            ))}
          </dl>
        </div>

        <div role="group" aria-label="Filter films" className="no-scrollbar mt-12 flex gap-2 overflow-x-auto pb-1">
          {[{ id: "all" as const, label: "All" }, ...shownCats].map((c) => {
            const n = c.id === "all" ? films.length : films.filter((f) => f.cat === c.id).length;
            const on = filter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(c.id)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
                  on ? "border-aakruti-orange bg-aakruti-orange text-aakruti-ink" : "border-white/20 text-white/80 hover:border-white"
                }`}
              >
                {c.label} <span className="opacity-60">{n}</span>
              </button>
            );
          })}
        </div>

        <ul
          data-film-grid
          className="mt-8 columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4"
        >
          {list.map((f) => (
            <li key={f.id} data-film className="mb-5 break-inside-avoid md:mb-7">
              <FilmCard film={f} onPlay={() => setPlaying(f)} />
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-white/60">
          {films.length} of 51 films &amp; motion pieces shown here. 19 brand ads, 17 motion graphics, 8 reels, 6 corporate
          &amp; docs and an AI series in total.
        </p>
      </div>

      <dialog
        ref={dialog}
        onClose={() => {
          setPlaying(null);
          window.dispatchEvent(new CustomEvent("aakruti:lock", { detail: false }));
        }}
        onClick={(e) => e.target === dialog.current && setPlaying(null)}
        aria-label={playing ? `${playing.title}${playing.client ? `, ${playing.client}` : ""}` : "Film player"}
        className="m-auto max-h-[92svh] w-[min(92vw,1100px)] overflow-visible bg-transparent p-0 text-white"
      >
        {playing && (
          <div className="flex flex-col items-center">
            <video
              key={playing.id}
              src={`/films/f${playing.id}.mp4`}
              poster={`/films/f${playing.id}.webp`}
              controls
              autoPlay
              playsInline
              className={`max-h-[80svh] max-w-full rounded-2xl bg-black ${ratioClass[playing.ratio]}`}
            />
            <div className="mt-4 flex w-full max-w-[720px] items-center justify-between gap-4">
              <p className="text-sm">
                <b>{playing.title}</b>
                {playing.client && <span className="text-white/60"> · {playing.client}</span>}
              </p>
              <button type="button" onClick={() => setPlaying(null)} className="btn btn-orange !py-2.5 text-sm" autoFocus>
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

function FilmCard({ film, onPlay }: { film: Film; onPlay: () => void }) {
  const v = useRef<HTMLVideoElement>(null);
  const start = () => {
    const el = v.current;
    if (!el) return;
    if (!el.src) el.src = `/films/f${film.id}-p.mp4`;
    el.play().catch(() => {});
  };
  const stop = () => {
    v.current?.pause();
  };
  return (
    <button
      type="button"
      onClick={onPlay}
      onPointerEnter={(e) => e.pointerType === "mouse" && start()}
      onPointerLeave={stop}
      onFocus={start}
      onBlur={stop}
      className="group block w-full text-left"
      aria-label={`Play ${film.title}${film.client ? `, ${film.client}` : ""}`}
    >
      <span className={`relative block overflow-hidden rounded-2xl bg-white/5 ${ratioClass[film.ratio]}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/films/f${film.id}.webp`}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <video
          ref={v}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        />
        <span className="absolute left-2.5 top-2.5 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold backdrop-blur">
          {catLabel(film.cat)}
        </span>
        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/55 px-2.5 py-1 text-[10px] backdrop-blur">
          {film.ratio} · {film.length}
        </span>
        <span className="drop absolute bottom-2.5 left-2.5 grid h-10 w-10 place-items-center bg-aakruti-orange text-aakruti-ink transition-transform duration-500 group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="h-4 w-4 translate-x-[1px]" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
      <span className="mt-2.5 block px-0.5">
        <span className="block text-[14px] font-semibold leading-snug text-white">{film.title}</span>
        <span className="block text-[12px] text-white/55">{film.client ?? catLabel(film.cat)}</span>
      </span>
    </button>
  );
}
