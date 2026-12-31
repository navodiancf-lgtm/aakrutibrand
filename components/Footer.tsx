"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { company, nav, waLink } from "@/lib/content";
import { servicePages } from "@/lib/servicePages";
import { BrandMark, TriStripe, WhatsAppIcon } from "./Brand";

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useSectionMotion(root, () => {
    gsap.fromTo(
      "[data-skyline]",
      { yPercent: 12 },
      { yPercent: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true } },
    );
    gsap.fromTo(
      "[data-foot-big]",
      { xPercent: 8 },
      { xPercent: -8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true } },
    );
  });

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-white/10 bg-aakruti-ink pt-16 text-white">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_1fr_1fr] md:px-8">
        <div>
          <BrandMark inverse width={168} />
          <p className="mt-5 max-w-xs text-white/60">
            We don&apos;t create Brands, We build Legacies. A branding, design, film and digital studio in Vadodara.
          </p>
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-orange mt-6 !py-3 text-sm">
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
          </a>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs uppercase tracking-[0.2em] text-white/50">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1">
            {[{ label: "Home", href: "/" }, ...nav, { label: "Guides", href: "/guides/" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-white/80 hover:text-aakruti-yellow">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Services">
          <p className="text-xs uppercase tracking-[0.2em] text-white/50">Services</p>
          <ul className="mt-4 grid gap-2">
            {servicePages.map((p) => (
              <li key={p.slug}>
                <Link href={`/services/${p.slug}/`} className="text-white/80 hover:text-aakruti-yellow">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/50">Contact</p>
          <ul className="mt-4 space-y-2 text-white/80">
            <li>
              <a href={company.phoneHref} className="hover:text-aakruti-yellow">
                {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="hover:text-aakruti-yellow">
                {company.email}
              </a>
            </li>
            <li>
              <a href={company.maps} target="_blank" rel="noopener" className="hover:text-aakruti-yellow">
                <address className="not-italic">
                  {company.address[0]}
                  <br />
                  {company.address[1]}
                </address>
              </a>
            </li>
            <li className="text-white/60">{company.hours}</li>
          </ul>
          <ul aria-label="Follow Aakruti" className="mt-5 flex flex-wrap gap-2 text-sm">
            {[
              { label: "Instagram", href: company.instagram },
              { label: "Facebook", href: company.facebook },
              { label: "Behance", href: company.behance },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-block rounded-full border border-white/20 px-3.5 py-1.5 text-white/80 transition-colors hover:border-aakruti-yellow hover:text-aakruti-yellow"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div aria-hidden="true" className="relative mt-12 h-[clamp(170px,22vw,320px)] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-skyline
          src="/gfx/vadodara-skyline.webp"
          alt=""
          loading="lazy"
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto w-full max-w-[1400px] opacity-[0.16] invert"
        />
        <p
          data-foot-big
          className="absolute inset-x-0 bottom-0 whitespace-nowrap text-center font-display text-[clamp(56px,12vw,200px)] font-black italic leading-[0.85] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.18)]"
        >
          We build Legacies.
        </p>
      </div>

      <div className="mx-auto mt-6 flex max-w-[1240px] flex-col items-center justify-between gap-3 border-t border-white/10 px-5 py-6 text-sm text-white/50 md:flex-row md:px-8">
        <p>© {Math.max(2027, new Date().getFullYear())} Aakruti Branding. All rights reserved.</p>
        <a href="#main" className="hover:text-white">
          Back to top ↑
        </a>
      </div>
      <TriStripe className="mx-auto" />
    </footer>
  );
}
