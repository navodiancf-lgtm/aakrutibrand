"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // images and fonts change layout after first paint
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.removeEventListener("load", refresh);
    }

    const l = new Lenis({ lerp: 0.1, anchors: { offset: -72 } });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // let dialogs/modals pause smooth scrolling
    const onLock = (e: Event) => ((e as CustomEvent<boolean>).detail ? l.stop() : l.start());
    window.addEventListener("aakruti:lock", onLock);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("aakruti:lock", onLock);
      window.removeEventListener("load", refresh);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  // every new page starts at the top (or at its #hash), with fresh scroll triggers
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const l = lenis.current;
    l?.start();
    const hash = window.location.hash;
    const target = hash ? document.querySelector<HTMLElement>(hash) : null;
    if (l) l.scrollTo(target ?? 0, { immediate: true, force: true, offset: target ? -72 : 0 });
    else if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
