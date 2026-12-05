"use client";

import { useEffect, useState } from "react";
import { waLink } from "@/lib/content";
import { WhatsAppIcon } from "./Brand";

export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Aakruti on WhatsApp"
      className={`drop fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center bg-aakruti-orange text-aakruti-ink shadow-[0_18px_40px_-12px_rgba(46,46,46,0.6)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
