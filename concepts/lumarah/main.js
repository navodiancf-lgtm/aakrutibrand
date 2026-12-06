import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/playfair-display/wght-italic.css";
import { gsap, ScrollTrigger, mountBadge, smoothScroll, reduced, split, waLink, year } from "../shared/concept.js";
import { keyedVideo } from "./frond.js";
import "./style.css";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

mountBadge("Lumarah");
year($("[data-year]"));
$("[data-wa]").href = waLink(
  "Hi Aakruti! I saw the Lumarah concept website. I'd like a layered parallax website like this for my real estate project.",
);

const still = reduced();
if (still) document.documentElement.classList.add("no-motion");
smoothScroll();


// the live palm frond in front of everything (keyed video, see frond.js)
const frond = $("[data-frond]");
const frondOk = keyedVideo(frond, {
  still,
  sources: [
    ["./video/frond.mp4", 'video/mp4; codecs="avc1.640028"'],
    ["./video/frond.webm", 'video/webm; codecs="vp9"'],
  ],
});
if (!frondOk) frond.classList.add("is-off");

// two palm crowns swaying at the very end, same technique; a sharper 1440px cut on bigger screens,
// fetched only as the section comes near
const palms = $("[data-palms]");
const palmsHd = window.innerWidth >= 900;
if (
  !keyedVideo(palms, {
    still,
    lazy: true,
    sources: palmsHd
      ? [
          ["./video/palms-hd.mp4", 'video/mp4; codecs="avc1.640032"'],
          ["./video/palms-hd.webm", 'video/webm; codecs="vp9"'],
        ]
      : [
          ["./video/palms.mp4", 'video/mp4; codecs="avc1.640028"'],
          ["./video/palms.webm", 'video/webm; codecs="vp9"'],
        ],
  })
)
  palms.classList.add("is-off");

if (!still) {
  /* ---------- hero intro: the name rises, palms lean in, the villa settles ---------- */
  const chars = split($("[data-word]"), "chars");
  const intro = gsap
    .timeline({ paused: true, defaults: { ease: "expo.out" } })
    .from(".layer--sky img", { scale: 1.08, duration: 2.6 }, 0)
    .from(chars, { yPercent: 110, duration: 1.7, stagger: 0.06 }, 0.15)
    .from(".layer--villa img", { yPercent: 26, opacity: 0, duration: 2 }, 0.3)
    .from(".layer--palm-l img", { xPercent: -45, rotate: -5, transformOrigin: "50% 100%", duration: 2.2 }, 0.25)
    .from(".layer--palm-r img", { xPercent: 45, rotate: 5, transformOrigin: "50% 100%", duration: 2.2 }, 0.25)
    .from("[data-intro]", { y: 28, opacity: 0, duration: 1.3, stagger: 0.1 }, 0.9);
  const villaImg = $(".layer--villa img");
  Promise.race([villaImg.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]).then(() => intro.play());

  /* ---------- hero scroll: walk toward the house; near layers move more than far ones ---------- */
  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: ".hero", start: "top top", end: "+=110%", scrub: 0.7, pin: true, anticipatePin: 1 },
    })
    .to(".layer--sky", { yPercent: 5, scale: 1.06 }, 0)
    .to(".layer--word", { yPercent: 12, scale: 1.05 }, 0)
    .to(".layer--palm-l", { xPercent: -38, scale: 1.16 }, 0)
    .to(".layer--palm-r", { xPercent: 38, scale: 1.16 }, 0)
    .to(".layer--villa", { scale: 1.2, yPercent: 3 }, 0)
    .to(".layer--frond", { xPercent: 30, yPercent: -30 }, 0)
    .to([".hero__copy", ".scrollcue"], { opacity: 0, y: -24, duration: 0.3 }, 0);

  /* ---------- mouse depth: each layer drifts by its own depth (uses the CSS translate property) ---------- */
  if (matchMedia("(pointer: fine)").matches) {
    const stage = $("[data-stage]");
    $$(".layer", stage).forEach((l) => l.style.setProperty("--d", l.dataset.depth || 0));
    const m = { x: 0, y: 0 };
    const apply = () => {
      stage.style.setProperty("--mx", m.x.toFixed(4));
      stage.style.setProperty("--my", m.y.toFixed(4));
    };
    window.addEventListener(
      "pointermove",
      (e) =>
        gsap.to(m, {
          x: (e.clientX / innerWidth - 0.5) * -2,
          y: (e.clientY / innerHeight - 0.5) * -2,
          duration: 1.4,
          ease: "power3.out",
          overwrite: true,
          onUpdate: apply,
        }),
      { passive: true },
    );
  }

  /* ---------- story: the paragraph lights up word by word as you read ---------- */
  const story = $("[data-scrub-words]");
  gsap.to(split(story, "words"), {
    opacity: 1,
    stagger: 0.1,
    ease: "none",
    scrollTrigger: { trigger: story, start: "top 78%", end: "bottom 50%", scrub: true },
  });

  /* ---------- villas ---------- */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 768px)", () => {
    const track = $("[data-track]");
    const dist = () => track.scrollWidth - window.innerWidth;
    const walk = gsap.to(track, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: { trigger: ".villas", start: "top top", end: () => "+=" + dist(), scrub: 0.8, pin: true, invalidateOnRefresh: true },
    });
    $$(".villa").forEach((v) => {
      gsap.fromTo(
        $(".villa__img", v),
        { xPercent: -7 },
        { xPercent: 7, ease: "none", scrollTrigger: { trigger: v, containerAnimation: walk, start: "left right", end: "right left", scrub: true } },
      );
      gsap.from($(".villa__cap", v).children, {
        y: 36,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: v, containerAnimation: walk, start: "left 65%" },
      });
    });
    gsap.from(".villas__intro > *", { y: 40, opacity: 0, stagger: 0.1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".villas", start: "top 70%" } });
  });
  mm.add("(max-width: 767px)", () => {
    // phones: the cards are sticky and stack like a deck; each one steps back as the next slides over it
    const cards = $$(".villa");
    cards.forEach((v, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.to(v, {
        scale: 0.9,
        opacity: 0.55,
        ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top 30%", scrub: true },
      });
    });
    cards.forEach((v) =>
      gsap.fromTo($(".villa__img", v), { scale: 1.06 }, { scale: 1, ease: "none", scrollTrigger: { trigger: v, start: "top bottom", end: "top 20%", scrub: true } }),
    );
  });

  /* ---------- inside: a framed picture opens into the whole room ---------- */
  const frame = $("[data-inside]");
  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: frame, start: "top top", end: "+=100%", scrub: 0.7, pin: true, anticipatePin: 1 },
    })
    .fromTo(frame, { clipPath: "inset(16% 20% 16% 20% round 40px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)" }, 0)
    .fromTo($("img", frame), { scale: 1.1 }, { scale: 1 }, 0)
    .from(".inside__copy > *", { y: 50, opacity: 0, stagger: 0.12, duration: 0.4 }, 0.55);
  gsap.from(".facts li", { y: 40, opacity: 0, stagger: 0.12, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".facts", start: "top 85%" } });

  /* ---------- living ---------- */
  gsap.fromTo("[data-living-img]", { scale: 0.86 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".living", start: "top bottom", end: "center center", scrub: true } });
  gsap.fromTo("[data-living-img] img", { yPercent: -12 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".living", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.from("[data-amen]", { x: 50, opacity: 0, stagger: 0.09, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".amen", start: "top 85%" } });
  gsap.from(".living__copy .title, .living__copy .eyebrow", { y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".living__copy", start: "top 80%" } });

  /* ---------- word band slides with the scroll ---------- */
  gsap.fromTo("[data-band]", { xPercent: 0 }, { xPercent: -38, ease: "none", scrollTrigger: { trigger: ".band", start: "top bottom", end: "bottom top", scrub: true } });

  /* ---------- enquire: the palms rise into the sky as you arrive ---------- */
  gsap.fromTo(".enquire__palms", { yPercent: 45 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".enquire", start: "top bottom", end: "bottom bottom", scrub: true } });
  gsap.fromTo(".enquire__sky", { yPercent: -10 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".enquire", start: "top bottom", end: "bottom bottom", scrub: true } });
  gsap.from(".enquire__card", { y: 90, scale: 0.94, opacity: 0, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: ".enquire", start: "top 70%" } });
}

// nav turns solid once the hero is behind us (created after the hero pin, so its start includes the pin's extra length)
ScrollTrigger.create({ trigger: "#story", start: "top 80px", end: "max", toggleClass: { targets: "[data-nav]", className: "is-solid" } });
