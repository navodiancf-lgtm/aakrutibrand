// Shared bits for the Dubai concept sites by Aakruti Branding.
// These are pitch pieces: fictional developers and projects, no prices, no permits, no invented facts.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "./concept.css";

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const WA = "https://wa.me/919714846982";
export const waLink = (text) => `${WA}?text=${encodeURIComponent(text)}`;
export const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Persistent label: this is a concept, and who made it. */
export function mountBadge(project) {
  const el = document.createElement("aside");
  el.className = "concept-badge";
  el.setAttribute("aria-label", "About this website");
  el.innerHTML = `
    <span class="concept-badge__dot" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="concept-badge__text">Concept design by <b>Aakruti Branding</b> · ${project} is not a real project</span>
    <a class="concept-badge__cta" href="${waLink(`Hi Aakruti! I saw the ${project} concept website. I'd like one like this for my real estate project.`)}" target="_blank" rel="noopener">Want one? WhatsApp</a>`;
  document.body.appendChild(el);
}

/** Smooth scroll that drives ScrollTrigger. Off for reduced motion. */
export function smoothScroll() {
  if (reduced()) return null;
  const lenis = new Lenis({ lerp: 0.09 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      const target = id && id.length > 1 ? document.querySelector(id) : null;
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: 0, duration: 1.6 });
    }),
  );
  return lenis;
}

/**
 * Image slots: <img data-slot src="./img/x.webp"> sits on top of a drawn fallback.
 * If the generated image has not been added yet, the <img> removes itself and the drawing stays.
 */
export function imageSlots(root = document) {
  root.querySelectorAll("img[data-slot]").forEach((img) => {
    const done = () => img.closest("[data-slot-wrap]")?.classList.add("has-image");
    const fail = () => img.remove();
    if (img.complete) (img.naturalWidth ? done() : fail());
    else {
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", fail, { once: true });
    }
  });
}

/** Split text into spans for letter/word animations; keeps the original text for screen readers. */
export function split(el, by = "chars") {
  const text = el.textContent;
  el.setAttribute("aria-label", text);
  el.textContent = "";
  const parts = by === "words" ? text.split(/(\s+)/) : [...text];
  for (const p of parts) {
    const s = document.createElement("span");
    s.setAttribute("aria-hidden", "true");
    s.className = /^\s+$/.test(p) ? "sp" : by === "words" ? "w" : "ch";
    s.textContent = p;
    el.appendChild(s);
  }
  return [...el.querySelectorAll(by === "words" ? ".w" : ".ch")];
}

export function year(el) {
  if (el) el.textContent = String(new Date().getFullYear());
}
