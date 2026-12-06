import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource-variable/manrope";
import { gsap, ScrollTrigger, mountBadge, smoothScroll, reduced, split, waLink, year } from "../shared/concept.js";
import { createScene, hasWebGL } from "./scene.js";
import "./style.css";

mountBadge("Sahrova");
year(document.querySelector("[data-year]"));
document.querySelector("[data-wa]").href = waLink(
  "Hi Aakruti! I saw the Sahrova concept website. I'd like an immersive website like this for my real estate project.",
);

const still = reduced();
const canvas = document.getElementById("scene");
let world = null;
if (hasWebGL()) {
  try {
    world = createScene(canvas, { mobile: window.innerWidth < 768 });
  } catch {
    world = null;
  }
}
if (!world) document.documentElement.classList.add("no-gl");

smoothScroll();
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (world) {
  if (still) {
    // reduced motion: one calm frame, the tower in view, nothing moves
    world.renderOnce(0.45);
    window.addEventListener("resize", () => world.renderOnce(0.45));
  } else {
    ScrollTrigger.create({
      trigger: "main",
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => world.setProgress(self.progress),
    });
    // draw only while the tab is visible
    let last = performance.now();
    let running = true;
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      last = performance.now();
      if (running) requestAnimationFrame(loop);
    });
    function loop(now) {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      world.frame(dt);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
}

if (!still) {
  gsap.from(".hero [data-rise], .marquee", { y: 40, opacity: 0, duration: 1.4, stagger: 0.12, ease: "power3.out", delay: 0.2 });

  document.querySelectorAll("[data-split]").forEach((el) => {
    const chars = split(el, "chars");
    gsap.from(chars, {
      yPercent: 110,
      opacity: 0,
      filter: "blur(8px)",
      stagger: 0.045,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 80%" },
    });
  });
  document.querySelectorAll("[data-split-words]").forEach((el) => {
    const words = split(el, "words");
    gsap.from(words, {
      y: 40,
      opacity: 0,
      stagger: 0.06,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 82%" },
    });
  });
  gsap.utils.toArray(".panel [data-rise]").forEach((el) =>
    gsap.from(el, { y: 30, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }),
  );
  gsap.from("[data-card]", {
    y: 80,
    opacity: 0,
    rotateX: -14,
    transformPerspective: 900,
    stagger: 0.12,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: { trigger: ".cards", start: "top 82%" },
  });
  gsap.from("[data-li]", {
    x: 60,
    opacity: 0,
    stagger: 0.08,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: { trigger: ".list", start: "top 82%" },
  });
  gsap.from(".end", { y: 80, scale: 0.94, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".end", start: "top 85%" } });
  // the marquee leans with scroll speed
  const track = document.querySelector(".marquee__track");
  ScrollTrigger.create({
    onUpdate: (self) => gsap.to(track, { skewX: gsap.utils.clamp(-8, 8, self.getVelocity() / -300), duration: 0.4, overwrite: true }),
  });
}
