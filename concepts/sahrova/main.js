import "@fontsource-variable/bodoni-moda/standard.css";
import "@fontsource-variable/bodoni-moda/standard-italic.css";
import "@fontsource-variable/jost";
import { gsap, ScrollTrigger, mountBadge, smoothScroll, reduced, split, waLink, year } from "../shared/concept.js";
import { filmSequence } from "./film.js";
import "./style.css";

mountBadge("Sahrova");
year(document.querySelector("[data-year]"));
document.querySelector("[data-wa]").href = waLink(
  "Hi Aakruti! I saw the Sahrova concept website. I'd like a cinematic website like this for my real estate project.",
);

const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Reduced motion: no film, no pins, nothing fetched from /frames/. The page reads as stills and text.
if (!reduced()) {
  smoothScroll();
  motion();
}

function motion() {
  const root = document.documentElement;
  root.classList.add("is-motion");

  /* ---------- 1. The flythrough (pinned; created first, everything else follows in page order) ---------- */
  // Phone-shaped screens get a portrait crop of the film; everything else gets the 16:9 frames.
  const portrait = innerWidth / innerHeight < 0.62;
  const set = portrait
    ? { dir: "./frames/m", width: 608, height: 1080, tower: 120 }
    : { dir: "./frames/d", width: 1920, height: 1080, tower: 120 };
  const COUNT = 120;
  const film = filmSequence(document.querySelector("[data-film-canvas]"), {
    ...set,
    count: COUNT,
    onFail: () => root.classList.add("is-filmless"),
  });
  film.set(0);

  // "SAH  ROVA" parts around the tower: the gap is the tower's width on screen plus some air
  const fitGap = () => {
    const scale = Math.max(innerWidth / set.width, innerHeight / set.height);
    root.style.setProperty("--gap", `${Math.round(set.tower * scale + Math.max(28, innerWidth * 0.03))}px`);
  };
  fitGap();
  window.addEventListener("resize", fitGap);

  gsap.from("[data-half]", { yPercent: 115, duration: 1.7, ease: "expo.out", stagger: 0.1, delay: 0.2 });
  gsap.from("[data-hero]", { y: 22, opacity: 0, duration: 1.2, ease: "power3.out", stagger: 0.14, delay: 0.7 });

  const alts = [...document.querySelectorAll("[data-alt]")];
  let altOn = -1;
  const altimeter = (p) => {
    const k = p < 0.34 ? 0 : p < 0.72 ? 1 : 2;
    if (k === altOn) return;
    altOn = k;
    alts.forEach((li) => li.classList.toggle("is-on", +li.dataset.alt === k));
  };
  altimeter(0);

  const frame = { f: 0 };
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    onUpdate: () => altimeter(tl.progress()),
    scrollTrigger: {
      trigger: "[data-film]",
      start: "top top",
      end: () => "+=" + Math.round(innerHeight * (portrait ? 3.4 : 4.2)),
      pin: true,
      scrub: 0.7,
      invalidateOnRefresh: true,
    },
  });
  tl.to(frame, { f: COUNT - 1, duration: 1, onUpdate: () => film.set(frame.f) }, 0)
    .fromTo(".altimeter__fill", { scaleY: 0 }, { scaleY: 1, duration: 1 }, 0)
    .to(".half--l", { xPercent: -40, opacity: 0, duration: 0.13, ease: "power1.in" }, 0.01)
    .to(".half--r", { xPercent: 40, opacity: 0, duration: 0.13, ease: "power1.in" }, 0.01)
    .to(".film__hud", { y: -24, opacity: 0, duration: 0.07 }, 0.01);

  // three lines that come and go as the camera climbs
  const windows = [
    [0.17, 0.4],
    [0.46, 0.68],
    [0.76, null],
  ];
  gsap.utils.toArray("[data-beat]").forEach((beat, k) => {
    const [from, to] = windows[k];
    const chars = split(beat.querySelector("[data-chars]"), "chars");
    gsap.set(beat, { autoAlpha: 0 });
    tl.to(beat, { autoAlpha: 1, duration: 0.005 }, from)
      .from(chars, { yPercent: 110, opacity: 0, stagger: 0.0025, duration: 0.05, ease: "power3.out" }, from)
      .from(beat.querySelectorAll(".eyebrow, .lede"), { y: 26, opacity: 0, duration: 0.05, ease: "power2.out" }, from + 0.025);
    if (to) tl.to(beat, { autoAlpha: 0, y: -40, duration: 0.05, ease: "power1.in" }, to);
  });

  /* ---------- 2. Residences: a lift that stops at three levels ---------- */
  rise(".res__head [data-rise]");
  words(".res__head [data-words]");

  const lift = document.querySelector("[data-lift]");
  const floors = gsap.utils.toArray("[data-floor]");
  const card = (f) => f.querySelector(".floor__card");
  const img = (f) => f.querySelector(".floor__img");
  // one seam (the line where the doors meet) per floor, above every floor
  const seams = floors.map(() => {
    const s = document.createElement("i");
    s.className = "lift__seam";
    s.setAttribute("aria-hidden", "true");
    lift.appendChild(s);
    return s;
  });
  const car = lift.querySelector(".lift__car");
  const stops = [...lift.querySelectorAll("[data-stop]")];
  let stopOn = -1;
  const light = (k) => {
    if (k === stopOn) return;
    stopOn = k;
    stops.forEach((s) => s.classList.toggle("is-on", +s.dataset.stop === k));
  };
  light(0);
  gsap.set(floors, { clipPath: "inset(0% 50% 0% 50%)" });
  gsap.set(floors.map(card), { opacity: 0, y: 36 });
  gsap.set(seams, { scaleY: 0 });
  gsap.set(car, { top: "100%" });

  // the first doors open as the lift comes up the page
  gsap
    .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: lift, start: "top 80%", end: "top top", scrub: 0.6 } })
    .to(seams[0], { scaleY: 1, duration: 0.25 })
    .to(floors[0], { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power2.inOut" }, 0.25)
    .fromTo(img(floors[0]), { scale: 1.08 }, { scale: 1, duration: 0.75 }, 0.25)
    .to(seams[0], { opacity: 0, duration: 0.1 }, 0.3)
    .to(card(floors[0]), { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }, 0.8);

  // then, pinned: rest on a level, ride up, open on the next
  const HOLD = 0.3;
  const ride = gsap.timeline({
    defaults: { ease: "none" },
    onUpdate: () => light(Math.min(floors.length - 1, Math.max(0, Math.floor(ride.time() - HOLD + 0.4)))),
    scrollTrigger: {
      trigger: lift,
      start: "top top",
      end: () => "+=" + Math.round(innerHeight * 1.1 * (HOLD + floors.length - 1 + 0.35)),
      pin: true,
      scrub: 0.6,
      invalidateOnRefresh: true,
    },
  });
  floors.slice(1).forEach((f, k) => {
    const prev = floors[k];
    const at = HOLD + k;
    ride
      .fromTo(card(prev), { opacity: 1, y: 0 }, { opacity: 0, y: -28, duration: 0.18, ease: "power1.in", immediateRender: false }, at)
      .to(seams[k + 1], { scaleY: 1, duration: 0.2 }, at + 0.1)
      .to(car, { top: `${100 - ((k + 1) * 100) / (floors.length - 1)}%`, duration: 0.7, ease: "power2.inOut" }, at + 0.05)
      .to(img(prev), { scale: 0.94, filter: "brightness(0.55)", duration: 0.6 }, at + 0.3)
      .to(f, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power2.inOut" }, at + 0.3)
      .fromTo(img(f), { scale: 1.08 }, { scale: 1, duration: 0.7 }, at + 0.3)
      .to(seams[k + 1], { opacity: 0, duration: 0.1 }, at + 0.34)
      .to(card(f), { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" }, at + 0.76);
  });
  ride.to({}, { duration: 0.35 });

  /* ---------- 3. Amenities ---------- */
  gsap.fromTo(
    "[data-arch] img",
    { yPercent: -7 },
    { yPercent: 7, ease: "none", scrollTrigger: { trigger: "[data-arch]", start: "top bottom", end: "bottom top", scrub: true } },
  );
  gsap.from("[data-arch]", {
    clipPath: "inset(18% 12% 0% 12% round 999px 999px 28px 28px)",
    duration: 1.6,
    ease: "expo.out",
    scrollTrigger: { trigger: "[data-arch]", start: "top 82%" },
  });
  rise(".amen [data-rise]");
  words(".amen [data-words]");
  gsap.from("[data-li]", {
    x: 50,
    opacity: 0,
    stagger: 0.08,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: { trigger: ".list", start: "top 82%" },
  });

  /* ---------- 4. Location ---------- */
  gsap.fromTo(
    ".loc__img",
    { scale: 1.08 },
    { scale: 1, ease: "none", scrollTrigger: { trigger: ".loc", start: "top bottom", end: "bottom bottom", scrub: true } },
  );
  rise(".loc [data-rise]");
  document.querySelectorAll(".loc [data-chars]").forEach((el) =>
    gsap.from(split(el, "chars"), {
      yPercent: 110,
      opacity: 0,
      stagger: 0.035,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 82%" },
    }),
  );

  /* ---------- 5. Enquire ---------- */
  gsap.from(".end > *", {
    y: 40,
    opacity: 0,
    stagger: 0.08,
    duration: 1.1,
    ease: "power3.out",
    scrollTrigger: { trigger: ".end", start: "top 85%" },
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

function rise(selector) {
  gsap.utils.toArray(selector).forEach((el) =>
    gsap.from(el, { y: 28, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }),
  );
}
function words(selector) {
  gsap.utils.toArray(selector).forEach((el) =>
    gsap.from(split(el, "words"), {
      y: 40,
      opacity: 0,
      stagger: 0.06,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 84%" },
    }),
  );
}
