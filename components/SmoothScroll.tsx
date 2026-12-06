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

  // Remember where each page was left, so Back/Forward return to the same spot
  const saved = useRef(new Map<string, number>());
  const current = useRef(pathname);
  const fromHistory = useRef(false);
  useEffect(() => {
    const remember = () => saved.current.set(current.current, window.scrollY);
    // a link click: note the position of the page we are leaving
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.("a[href]")) remember();
    };
    // Back/Forward: same, and mark the coming page change as a history move
    const onPop = () => {
      remember();
      fromHistory.current = true;
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  // every new page starts at the top (or at its #hash); Back/Forward restore the saved spot
  const first = useRef(true);
  useEffect(() => {
    current.current = pathname;
    if (first.current) {
      first.current = false;
      return;
    }
    const l = lenis.current;
    l?.start();
    const restore = fromHistory.current ? saved.current.get(pathname) : undefined;
    fromHistory.current = false;
    const hash = window.location.hash;
    const target = restore === undefined && hash ? document.querySelector<HTMLElement>(hash) : null;
    const go = (y: number | HTMLElement) => {
      if (l) l.scrollTo(y, { immediate: true, force: true, offset: typeof y === "number" ? 0 : -72 });
      else if (typeof y === "number") window.scrollTo(0, y);
      else y.scrollIntoView();
    };
    // a fresh page starts at the top; a page we are returning to waits for its saved spot
    if (restore === undefined) go(0);
    // let the new page lay out and its pins add their spacers, then jump
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        if (restore !== undefined) go(restore);
        else if (target) go(target);
      });
    });
    // A late refresh (pins measuring again) briefly removes pin spacing; the scroll gets clamped to the shorter page
    // and Lenis keeps that spot. For a moment after the jump, put the reader back where they were, unless they scrolled.
    const spot = restore ?? target;
    let touched = false;
    const onInput = () => (touched = true);
    const again = () => spot !== null && spot !== undefined && !touched && go(spot);
    window.addEventListener("wheel", onInput, { passive: true });
    window.addEventListener("touchstart", onInput, { passive: true });
    window.addEventListener("keydown", onInput);
    ScrollTrigger.addEventListener("refresh", again);
    const stop = window.setTimeout(() => ScrollTrigger.removeEventListener("refresh", again), 1500);
    return () => {
      cancelAnimationFrame(id);
      window.clearTimeout(stop);
      ScrollTrigger.removeEventListener("refresh", again);
      window.removeEventListener("wheel", onInput);
      window.removeEventListener("touchstart", onInput);
      window.removeEventListener("keydown", onInput);
    };
  }, [pathname]);

  return null;
}
