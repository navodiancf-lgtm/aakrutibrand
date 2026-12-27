"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { designWork, films, products, projects, socialClients, workPages } from "@/lib/content";
import { Arrow } from "./Brand";

const previews: Record<string, React.ReactNode> = {
  "/work/design/": (
    <span className="absolute inset-0 grid grid-cols-2 gap-2 p-3">
      {[1, 4, 10, 6].map((n) => designWork[n - 1]).map((w) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={w.src} src={w.src} alt={w.title} loading="lazy" className="h-full w-full rounded-2xl object-cover" />
      ))}
    </span>
  ),
  "/work/films/": (
    <video
      src="/films/f20-p.mp4"
      poster="/films/f20.webp"
      muted
      loop
      autoPlay
      playsInline
      preload="metadata"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full object-cover"
    />
  ),
  "/work/social/": (
    <span className="absolute inset-0 grid grid-cols-3 gap-2 p-3">
      {socialClients.slice(0, 6).map((c) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={c.slug} src={`/social/${c.slug}-1.webp`} alt={`Social media post for ${c.name}`} loading="lazy" className="h-full w-full rounded-xl object-cover" />
      ))}
    </span>
  ),
  "/work/apps/": (
    <span className="absolute inset-0 p-5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/apps/site-folio.webp" alt="Folio, a PDF editor that runs in the browser" loading="lazy" className="absolute left-5 top-5 w-[78%] rotate-[-4deg] rounded-xl border border-aakruti-line shadow-xl" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/apps/pramukh.webp" alt="Pramukh Solar website" loading="lazy" className="absolute bottom-5 right-5 w-[70%] rotate-[3deg] rounded-xl border border-aakruti-line shadow-xl" />
    </span>
  ),
  "/work/projects/": (
    <span className="absolute inset-0 grid grid-cols-3 gap-2 p-3 sm:grid-cols-5">
      {projects.filter((p) => p.mobile).map((p, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={p.slug} src={p.mobile!.src} alt={p.mobile!.alt} loading="lazy" className={`h-full w-full rounded-2xl object-cover object-top ${i > 2 ? "hidden sm:block" : ""}`} />
      ))}
    </span>
  ),
};

const counts: Record<string, string> = {
  "/work/design/": "11 selected projects",
  "/work/films/": `${films.length} of 51 films`,
  "/work/social/": `${socialClients.length} brand feeds`,
  "/work/apps/": `${products.length} live products`,
  "/work/projects/": `${projects.length} website case studies`,
};

// /work/: four doors, one per kind of work
export default function WorkHub() {
  const root = useRef<HTMLElement>(null);
  useSectionMotion(root, () => {
    gsap.from("[data-door]", {
      y: 80,
      opacity: 0,
      rotate: 2,
      stagger: 0.1,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 85%" },
    });
  });

  return (
    <section ref={root} aria-label="Kinds of work" className="bg-white pb-6">
      <ul className="mx-auto grid max-w-[1240px] gap-4 px-5 sm:grid-cols-2 md:gap-6 md:px-8">
        {workPages.map((w, i) => {
          const wide = i === workPages.length - 1 && workPages.length % 2 === 1;
          return (
          <li key={w.href} data-door className={wide ? "sm:col-span-2" : ""}>
            <Link
              href={w.href}
              className="group block overflow-hidden rounded-[30px] rounded-br-[8px] border border-aakruti-line bg-aakruti-cloud transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
            >
              <span className={`relative block aspect-[16/10] overflow-hidden ${wide ? "sm:aspect-[16/6]" : ""} bg-aakruti-ink/5 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]`}>
                {previews[w.href]}
              </span>
              <span className="flex items-end justify-between gap-4 p-6 md:p-7">
                <span>
                  <span className="font-display text-sm font-black italic text-aakruti-teal-ink">0{i + 1}</span>
                  <span className="mt-1 block font-display text-[clamp(30px,3.4vw,46px)] font-black uppercase italic leading-none text-aakruti-grey transition-colors group-hover:text-aakruti-ink">
                    {w.label}
                  </span>
                  <span className="mt-2 block text-aakruti-grey">
                    {w.line} · <span className="text-aakruti-ink">{counts[w.href]}</span>
                  </span>
                </span>
                <span className="drop grid h-12 w-12 shrink-0 place-items-center bg-aakruti-orange text-aakruti-ink transition-transform duration-500 group-hover:rotate-[-45deg] group-hover:scale-110">
                  <Arrow />
                </span>
              </span>
            </Link>
          </li>
          );
        })}
      </ul>
    </section>
  );
}
