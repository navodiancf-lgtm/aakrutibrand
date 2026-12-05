"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

// Section headings with .layer-type carry stacked yellow → orange → teal copies (text-shadow).
// On scroll the copies fan out from behind the word; with reduced motion they simply stay open.
export default function LayerType() {
  const pathname = usePathname();
  // runs again on every page: headings of the new page get their own triggers
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".layer-type").forEach((el) => {
        gsap.fromTo(
          el,
          { "--l": 0 },
          { "--l": 1, ease: "none", scrollTrigger: { trigger: el, start: "top 88%", end: "top 40%", scrub: true } },
        );
      });
      ScrollTrigger.refresh();
    });
    return () => mm.revert();
  }, [pathname]);
  return null;
}
