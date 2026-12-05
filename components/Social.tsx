"use client";

import { useRef } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { socialClients } from "@/lib/content";
import { Drops } from "./Brand";

type Post = { src: string; name: string; handle: string };

const posts: Post[] = socialClients.flatMap((c) =>
  Array.from({ length: c.posts }, (_, i) => ({ src: `/social/${c.slug}-${i + 1}.webp`, name: c.name, handle: c.handle })),
);
// interleave clients so neighbouring posts differ
const byIndex = (n: number) => posts.filter((_, i) => i % 4 === n);
const columns = [byIndex(0), byIndex(1), byIndex(2), byIndex(3)];

export default function Social() {
  const root = useRef<HTMLDivElement>(null);

  useSectionMotion(root, ({ desktop }) => {
    gsap.utils.toArray<HTMLElement>("[data-scol]").forEach((col, i) => {
      const dir = i % 2 === 0 ? -1 : 1;
      gsap.fromTo(
        col,
        { yPercent: dir === -1 ? 0 : -30 },
        {
          yPercent: dir === -1 ? -30 : 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: desktop ? 0.6 : true },
        },
      );
    });
    gsap.from("[data-social-copy] > *", {
      y: 40,
      opacity: 0,
      stagger: 0.08,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 70%" },
    });
  });

  return (
    <div id="social" ref={root} className="relative scroll-mt-24 overflow-hidden bg-aakruti-cloud">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-24 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-8 md:py-0">
        <div data-social-copy className="relative z-10 self-center md:py-32">
          <p className="eyebrow">
            <Drops size={8} /> Social media marketing
          </p>
          <h2 className="h-section mt-4 text-[clamp(40px,5vw,72px)]">
            Feeds people
            <br />
            <span className="text-aakruti-teal-ink">stop</span> for.
          </h2>
          <p className="mt-5 max-w-md text-aakruti-grey">
            Real posts from the feeds we plan, design and run: festive campaigns, product launches and everyday content
            for brands in India, the USA and Canada.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {socialClients.map((c) => (
              <li key={c.handle}>
                <a
                  href={`https://www.instagram.com/${c.handle}/`}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 rounded-full border border-aakruti-line bg-white px-3 py-1.5 text-[13px] text-aakruti-ink transition-colors hover:border-aakruti-ink"
                >
                  @{c.handle}
                  {c.where && <span className="text-aakruti-teal-ink">· {c.where}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div
          aria-label="Social media posts designed by Aakruti"
          role="region"
          className="relative grid h-[640px] grid-cols-3 gap-3 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] md:h-[100svh] md:max-h-[980px] md:grid-cols-4 md:gap-4"
        >
          {columns.map((col, ci) => (
            <div key={ci} data-scol className={`flex flex-col gap-3 md:gap-4 ${ci === 3 ? "hidden md:flex" : ""}`}>
              {[...col, ...col].map((p, i) => (
                <figure key={i} className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_40px_-30px_rgba(46,46,46,0.6)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.src}
                    alt={i < col.length ? `Instagram post for ${p.name}` : ""}
                    aria-hidden={i >= col.length || undefined}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
