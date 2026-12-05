"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, type RefObject } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
};

/**
 * Runs GSAP setup scoped to a section, with gsap.matchMedia so every tween
 * and ScrollTrigger is reverted on unmount or when the media query changes.
 * Animations only run when the user has not asked for reduced motion.
 */
export function useSectionMotion(
  scope: RefObject<HTMLElement | null>,
  setup: (ctx: { desktop: boolean; mobile: boolean; el: HTMLElement }) => void | (() => void),
) {
  useLayoutEffect(() => {
    const el = scope.current;
    if (!el) return;
    const mm = gsap.matchMedia(el);
    mm.add({ motion: MQ.motion, desktop: MQ.desktop, mobile: MQ.mobile }, (c) => {
      const { motion, desktop, mobile } = c.conditions as Record<string, boolean>;
      if (!motion) return;
      return setup({ desktop, mobile, el });
    });
    return () => mm.revert();
    // setup is intentionally run once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
