import Link from "next/link";
import { Arrow } from "./Brand";

// End-of-page invitation to the next chapter: one big link, so the visitor always has somewhere to go.
export default function NextChapter({ href, num, title, line, label = "Next chapter" }: { href: string; num?: string; title: string; line: string; label?: string }) {
  return (
    <section aria-label={`${label}: ${title}`} className="bg-white px-5 py-16 md:px-8 md:py-24">
      <Link
        href={href}
        className="group relative mx-auto block max-w-[1240px] overflow-hidden rounded-[36px] rounded-br-[8px] bg-aakruti-ink px-7 py-12 text-white md:px-14 md:py-16"
      >
        {/* tri-stripe wipes across on hover */}
        <span aria-hidden="true" className="absolute inset-x-0 top-0 flex h-1.5 origin-left scale-x-[0.18] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100">
          <i className="flex-1 bg-aakruti-yellow" />
          <i className="flex-1 bg-aakruti-orange" />
          <i className="flex-1 bg-aakruti-teal" />
        </span>
        <span
          aria-hidden="true"
          className="drop absolute -bottom-24 -right-24 hidden h-72 w-72 border-[3px] md:block border-aakruti-orange/80 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-125 md:-bottom-32 md:-right-20 md:h-96 md:w-96"
        />
        <span className="relative block text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
          {label}
          {num && <> · {num}</>}
        </span>
        <span className="relative mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="layer-type font-display text-[clamp(40px,9vw,132px)] font-black uppercase italic leading-[0.9] text-white">
            {title}
          </span>
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-aakruti-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 group-hover:-rotate-45 md:h-20 md:w-20">
            <Arrow className="h-6 w-6 md:h-8 md:w-8" />
          </span>
        </span>
        <span className="relative mt-5 block max-w-xl text-white/70 md:text-lg">{line}</span>
      </Link>
    </section>
  );
}
