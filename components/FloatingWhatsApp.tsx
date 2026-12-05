"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/content";
import { WhatsAppIcon } from "./Brand";

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  const onContact = pathname.startsWith("/contact");
  const [past, setPast] = useState(false);
  const [covered, setCovered] = useState(false);
  useEffect(() => {
    const on = () => setPast(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    // Contact and Footer have their own WhatsApp buttons: step aside so the form and links stay clear
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setCovered(seen.size > 0);
    });
    document.querySelectorAll("#contact, footer, [data-wa-zone]").forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", on);
      io.disconnect();
      setCovered(false);
    };
  }, [pathname]);
  // the contact page is all WhatsApp already
  const show = past && !covered && !onContact;
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Aakruti on WhatsApp"
      aria-hidden={!show || undefined}
      tabIndex={show ? undefined : -1}
      className={`drop fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center bg-aakruti-orange text-aakruti-ink shadow-[0_18px_40px_-12px_rgba(46,46,46,0.6)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
