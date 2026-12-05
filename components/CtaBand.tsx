import Link from "next/link";
import { waLink } from "@/lib/content";
import { Arrow, TriStripe, WhatsAppIcon } from "./Brand";

// Short closing call to action for the home page (the full form lives on /contact/).
export default function CtaBand() {
  return (
    <section data-wa-zone aria-labelledby="cta-title" className="relative overflow-hidden bg-aakruti-cloud py-20 md:py-28">
      <TriStripe className="absolute left-1/2 top-0 -translate-x-1/2" />
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 md:flex-row md:items-end md:justify-between md:px-8">
        <h2 id="cta-title" className="text-[clamp(40px,6vw,88px)] leading-[0.98] tracking-[-0.02em] text-aakruti-ink">
          <span className="font-light">Have a project in mind?</span>
          <br />
          <span className="layer-type font-display font-black italic text-aakruti-orange">Let&apos;s build legacies.</span>
        </h2>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-ink">
            <WhatsAppIcon /> Start on WhatsApp
          </a>
          <Link href="/contact/" className="btn btn-line">
            Contact page <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
