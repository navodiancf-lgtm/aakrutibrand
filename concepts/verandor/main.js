import "@fontsource-variable/manrope";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/pinyon-script/400.css";
import { gsap, ScrollTrigger, mountBadge, smoothScroll, reduced, split, waLink, year } from "../shared/concept.js";
import "./style.css";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

mountBadge("Verandor");
year($("[data-year]"));
$("[data-wa]").href = waLink(
  "Hi Aakruti! I saw the Verandor concept website. I'd like a cinematic walk-through website like this for my real estate project.",
);

const still = reduced();
if (still) document.documentElement.classList.add("no-motion");
smoothScroll();

// gold line along the bottom: how far through the house you are
gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

if (!still) {
  /* ---------- opening: the name, then the curtain lifts on the house ---------- */
  const heroImg = $("[data-out] img");
  const open = gsap
    .timeline({ paused: true })
    .from(".curtain span", { opacity: 0, letterSpacing: "1.4em", duration: 1.1, ease: "power2.out" })
    .to(".curtain", { yPercent: -100, duration: 1.2, ease: "expo.inOut" }, "+=0.25")
    .from(heroImg, { scale: 1.08, duration: 2.4, ease: "expo.out" }, "<0.2")
    .from("[data-intro]", { y: 40, opacity: 0, filter: "blur(10px)", duration: 1.4, stagger: 0.12, ease: "expo.out" }, "<0.5")
    .set(".curtain", { display: "none" });
  Promise.race([heroImg.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1800))]).then(() => open.play());

  /* ---------- the walk-through: push toward the glass, then the living room opens around you ---------- */
  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "+=240%", scrub: 0.8, pin: true, anticipatePin: 1 },
    })
    .to("[data-title]", { opacity: 0, y: -40, filter: "blur(8px)", duration: 0.14 }, 0)
    .to("[data-explore]", { opacity: 0, duration: 0.08 }, 0)
    // a still has no detail for a deep zoom, so the push stays short and the house goes out of focus as the room opens
    .to("[data-out] img", { scale: 1.3, ease: "power2.in", duration: 0.6 }, 0)
    .to("[data-out] img", { filter: "blur(6px)", ease: "power1.in", duration: 0.3 }, 0.24)
    .to(".vignette", { opacity: 0.35, duration: 0.5 }, 0.1)
    .to(".bars i", { scaleY: 1, ease: "power2.out", duration: 0.24 }, 0.04)
    .to(".bars i", { scaleY: 0, ease: "power2.inOut", duration: 0.18 }, 0.6)
    .fromTo("[data-in]", { "--r": "-14vmax" }, { "--r": "130vmax", ease: "power2.in", duration: 0.44 }, 0.2)
    .from("[data-in] img", { scale: 1.12, ease: "power2.out", duration: 0.5 }, 0.2)
    .to(".vignette", { opacity: 1, duration: 0.2 }, 0.62)
    .to("[data-inside-copy]", { opacity: 1, duration: 0.14 }, 0.8)
    .from("[data-inside-copy] > *", { y: 40, stagger: 0.03, duration: 0.14 }, 0.8)
    .to({}, { duration: 0.06 });

  /* ---------- house statement lights up as it is read ---------- */
  const st = $("[data-lines]");
  gsap.to(split(st, "words"), {
    opacity: 1,
    stagger: 0.1,
    ease: "none",
    scrollTrigger: { trigger: st, start: "top 80%", end: "bottom 50%", scrub: true },
  });
  gsap.from("[data-spec]", { y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".specs", start: "top 88%" } });

  /* ---------- materials: pinned; each texture wipes up over the last, its name cut out of the texture ---------- */
  gsap.from(".materials__head > *", { y: 40, opacity: 0, stagger: 0.1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".materials", start: "top 75%" } });
  const panels = $$("[data-matp]");
  const mt = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: "[data-matstage]", start: "top top", end: () => "+=" + panels.length * 85 + "%", scrub: 0.7, pin: true, anticipatePin: 1 },
  });
  panels.forEach((p, i) => {
    const word = $(".matp__word", p);
    const bits = $$(".matp__n, .matp__copy p", p);
    if (i > 0) {
      const prev = panels[i - 1];
      mt.fromTo(p, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", duration: 0.8 }, i)
        .to($(".matp__copy", prev), { yPercent: -60, opacity: 0, ease: "power2.in", duration: 0.6 }, i)
        .fromTo(word, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "power3.out", duration: 0.7 }, i + 0.25)
        .fromTo(bits, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, i + 0.45);
    }
    // the texture slowly drifts inside the letters and behind them
    mt.fromTo(word, { backgroundPosition: "50% 0%" }, { backgroundPosition: "50% 100%", duration: 1.4 }, Math.max(0, i - 0.2))
      .fromTo($(".matp__bg", p), { scale: 1.08 }, { scale: 1, duration: 1.4 }, Math.max(0, i - 0.2));
  });
  mt.to({}, { duration: 0.3 });

  /* ---------- terrace: the night settles as you arrive ---------- */
  gsap.fromTo("[data-terrace] img", { scale: 1.1 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-terrace]", start: "top bottom", end: "bottom bottom", scrub: true } });
  const tchars = split($("[data-chars]"), "chars");
  gsap.from(tchars, { yPercent: 110, opacity: 0, stagger: 0.03, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: "[data-terrace]", start: "top 25%" } });
  gsap.from(".terrace__copy .eyebrow, .terrace__copy .lede", { y: 30, opacity: 0, stagger: 0.15, duration: 1, ease: "power3.out", scrollTrigger: { trigger: "[data-terrace]", start: "top 25%" } });
  // portrait screens see only a slice of the wide terrace photo, so pan across it while scrolling
  gsap.matchMedia().add("(max-aspect-ratio: 1/1)", () => {
    gsap.fromTo("[data-terrace] img", { objectPosition: "8% 50%" }, { objectPosition: "82% 50%", ease: "none", scrollTrigger: { trigger: "[data-terrace]", start: "top bottom", end: "bottom top", scrub: true } });
  });

  /* ---------- rooms: each line lights up as it crosses the middle of the screen ---------- */
  $$("[data-room]").forEach((li) => ScrollTrigger.create({ trigger: li, start: "center 56%", end: "center 44%", toggleClass: "is-lit" }));

  /* ---------- enquire ---------- */
  gsap.fromTo(".enquire__script", { xPercent: 12 }, { xPercent: -8, ease: "none", scrollTrigger: { trigger: ".enquire", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.from(".enquire > :not(.enquire__script)", { y: 50, opacity: 0, stagger: 0.1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".enquire", start: "top 75%" } });
}
