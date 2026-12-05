"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, waLink } from "@/lib/content";
import { BrandMark, WhatsAppIcon } from "./Brand";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const here = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const isActive = (href: string) => here.startsWith(href);

  // lets sticky sub-navs slide up into the header's place when it hides
  useEffect(() => {
    document.documentElement.toggleAttribute("data-header-hidden", hidden && !open);
  }, [hidden, open]);

  // any route change (link, back/forward) closes the menu and shows the header again
  useEffect(() => {
    setOpen(false);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("aakruti:lock", { detail: open }));
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        hidden && !open ? "-translate-y-full" : ""
      }`}
    >
      <div
        className={`transition-all duration-500 ${
          scrolled || open ? "bg-white/85 shadow-[0_1px_0_var(--line)] backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 md:px-8">
          <Link href="/" aria-label="Aakruti Branding, home" className="shrink-0">
            <BrandMark />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8 text-[15px] text-aakruti-ink/80">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className="group relative py-2 transition-colors hover:text-aakruti-ink aria-[current=page]:font-semibold aria-[current=page]:text-aakruti-ink"
                  >
                    {n.label}
                    <span
                      className={`drop absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 bg-aakruti-orange transition-transform duration-300 group-hover:scale-100 ${
                        isActive(n.href) ? "scale-100" : "scale-0"
                      }`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener"
              className="btn btn-ink hidden !px-5 !py-3 text-[15px] sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" /> Let&apos;s talk
            </a>
            <button
              type="button"
              className="relative grid h-11 w-11 place-items-center rounded-full border border-aakruti-line bg-white lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span
                className={`absolute h-[2px] w-5 bg-aakruti-ink transition-transform ${open ? "rotate-45" : "-translate-y-[5px]"}`}
              />
              <span
                className={`absolute h-[2px] w-5 bg-aakruti-ink transition-transform ${open ? "-rotate-45" : "translate-y-[5px]"}`}
              />
            </button>
          </div>
        </div>
        <div className="h-[3px] w-full overflow-hidden" aria-hidden="true">
          <div
            ref={progress}
            className="h-full origin-left bg-[linear-gradient(90deg,var(--yellow)_0_33.3%,var(--orange)_33.3%_66.6%,var(--teal)_66.6%)]"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`fixed inset-x-0 top-[75px] bottom-0 bg-white px-6 pt-6 transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="space-y-1">
          {nav.map((n, i) => (
            <li key={n.href} className={open ? "anim-fade-up" : ""} style={{ animationDelay: `${i * 50}ms` }}>
              <Link
                href={n.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(n.href) ? "page" : undefined}
                className="h-section flex items-baseline gap-4 border-b border-aakruti-line py-4 text-4xl aria-[current=page]:!text-aakruti-ink"
              >
                <span className="font-display text-sm not-italic text-aakruti-teal-ink">0{i + 1}</span>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <a href={waLink()} target="_blank" rel="noopener" className="btn btn-ink mt-8 w-full justify-center">
          <WhatsAppIcon /> Start a project on WhatsApp
        </a>
      </div>
    </header>
  );
}
