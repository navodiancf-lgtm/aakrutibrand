"use client";

import { useRef, useState, type FormEvent } from "react";
import { gsap, useSectionMotion } from "@/lib/gsap";
import { company, realEstate, services, waLink } from "@/lib/content";
import { Arrow, TriStripe, WhatsAppIcon } from "./Brand";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [sent, setSent] = useState<string | null>(null);

  useSectionMotion(root, () => {
    gsap.from("[data-cta-line] > span", {
      yPercent: 110,
      duration: 1.1,
      stagger: 0.1,
      ease: "expo.out",
      scrollTrigger: { trigger: root.current, start: "top 70%" },
    });
    gsap.fromTo(
      "[data-cta-underline]",
      { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 1.2, delay: 0.5, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 70%" } },
    );
    gsap.fromTo(
      "[data-handshake]",
      { xPercent: -25, rotate: -4 },
      { xPercent: 0, rotate: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true } },
    );
    gsap.from("[data-form]", {
      y: 80,
      opacity: 0,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: { trigger: "[data-form]", start: "top 88%" },
    });
  });

  // No backend yet (CLAUDE.md rule 4): the form composes a WhatsApp message.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const lines = [
      "Hi Aakruti! I have a project in mind.",
      `Name: ${d.get("name")}`,
      d.get("business") ? `Business: ${d.get("business")}` : "",
      d.get("service") ? `Looking for: ${d.get("service")}` : "",
      d.get("message") ? `About the project: ${d.get("message")}` : "",
    ].filter(Boolean);
    const url = waLink(lines.join("\n"));
    // window.open can be blocked (pop-up blockers, sandboxed previews): always show a link too
    try {
      window.open(url, "_blank", "noopener");
    } catch {}
    setSent(url);
  }

  const field =
    "w-full rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3.5 text-white placeholder:text-white/40 transition-colors focus:border-aakruti-teal focus:bg-white/10 focus:outline-none";

  return (
    <section id="contact" ref={root} className="relative overflow-hidden bg-aakruti-ink py-24 text-white md:py-36">
      <TriStripe className="absolute left-1/2 top-0 -translate-x-1/2" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        data-handshake
        src="/gfx/handshake-sketch.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -bottom-6 left-[-6%] w-[90vw] max-w-[780px] opacity-[0.13] invert"
      />
      <div className="relative mx-auto grid max-w-[1240px] gap-14 px-5 md:grid-cols-[1.1fr_0.9fr] md:gap-20 md:px-8">
        <div>
          <p className="eyebrow !text-white/70">Contact</p>
          <h2 className="mt-5 text-[clamp(44px,6.4vw,96px)] leading-[0.98] tracking-[-0.02em]">
            <span data-cta-line className="line-mask">
              <span className="font-light !animate-none">Have a project</span>
            </span>
            <span data-cta-line className="line-mask">
              <span className="font-light !animate-none">in mind?</span>
            </span>
            <span data-cta-line className="line-mask !overflow-visible">
              <span className="relative font-display font-black italic text-aakruti-orange !animate-none">
                Let&apos;s build legacies.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[0.1em] left-0 h-[0.18em] w-full text-aakruti-yellow"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <path data-cta-underline pathLength={1} className="draw-path" d="M4 12 C 80 4, 200 6, 296 10" />
                </svg>
              </span>
            </span>
          </h2>
          <p className="mt-8 max-w-md text-white/70">
            Thanks for reaching out! Tell us a little about your business and we&apos;ll get back with ideas today.
          </p>

          <dl className="mt-12 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-white/50">Call / WhatsApp</dt>
              <dd className="mt-2 text-lg">
                <a href={company.phoneHref} className="hover:text-aakruti-yellow">
                  {company.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-white/50">Email</dt>
              <dd className="mt-2 text-lg">
                <a href={`mailto:${company.email}`} className="hover:text-aakruti-yellow">
                  {company.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-white/50">Portfolio</dt>
              <dd className="mt-2 text-lg">
                <a href={company.behance} target="_blank" rel="noopener" className="hover:text-aakruti-yellow">
                  {company.behanceDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-white/50">Studio</dt>
              <dd className="mt-2 text-lg">
                <address className="not-italic">
                  {company.address[0]}
                  <br />
                  {company.address[1]}
                </address>
                <a href={company.maps} target="_blank" rel="noopener" className="mt-1 inline-block text-sm text-aakruti-teal hover:underline">
                  Get directions
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-white/50">Studio hours</dt>
              <dd className="mt-2 text-lg">{company.hours}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs uppercase tracking-[0.2em] text-white/50">Dubai &amp; UAE</dt>
              <dd className="mt-2 max-w-md text-lg">{realEstate.remote}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs uppercase tracking-[0.2em] text-white/50">Follow</dt>
              <dd className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-lg">
                <a href={company.instagram} target="_blank" rel="noopener" className="hover:text-aakruti-yellow">
                  Instagram {company.instagramHandle}
                </a>
                <a href={company.facebook} target="_blank" rel="noopener" className="hover:text-aakruti-yellow">
                  Facebook
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form data-form onSubmit={onSubmit} className="self-start rounded-[30px] border border-white/10 bg-white/[0.04] p-6 md:p-8">
          <p className="text-xl font-semibold">Start a project</p>
          <p className="mt-1 text-sm text-white/60">This opens WhatsApp with your message ready to send.</p>
          <div className="mt-6 grid gap-4">
            <label className="grid gap-2 text-sm">
              <span className="text-white/80">Your name</span>
              <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="text-white/80">Business</span>
              <input name="business" autoComplete="organization" className={field} placeholder="Business or brand name" />
            </label>
            <label className="grid gap-2 text-sm">
              <span className="text-white/80">What do you need?</span>
              <select name="service" className={`${field} appearance-none`} defaultValue="">
                <option value="" className="text-aakruti-ink">
                  Choose a service
                </option>
                {services.map((s) => (
                  <option key={s.title} value={s.title} className="text-aakruti-ink">
                    {s.title}
                  </option>
                ))}
                <option value="Not sure yet" className="text-aakruti-ink">
                  Not sure yet
                </option>
              </select>
            </label>
            <label className="grid gap-2 text-sm">
              <span className="text-white/80">About the project</span>
              <textarea name="message" rows={4} className={field} placeholder="A few lines about your business and goals" />
            </label>
          </div>
          <button type="submit" className="btn btn-orange mt-6 w-full justify-center">
            <WhatsAppIcon /> Send on WhatsApp <Arrow />
          </button>
          <p role="status" className="mt-3 min-h-5 text-center text-sm text-aakruti-teal">
            {sent && (
              <>
                Your message is ready.{" "}
                <a href={sent} target="_blank" rel="noopener" className="font-semibold underline underline-offset-4">
                  Open WhatsApp
                </a>{" "}
                and hit send.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
