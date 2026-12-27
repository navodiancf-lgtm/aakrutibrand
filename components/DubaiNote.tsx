import Link from "next/link";
import { Arrow } from "./Brand";

// A short line for developers in Dubai and the UAE. We can work with them: never word it as if we already do (CLAUDE.md, section 1).
export default function DubaiNote({ title, text, href, label }: { title: string; text: string; href: string; label: string }) {
  return (
    <section aria-label={title} className="bg-white py-12 md:py-16">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-5 md:px-8">
        <div className="max-w-2xl">
          <h2 className="text-xl font-semibold text-aakruti-ink">{title}</h2>
          <p className="mt-2 text-lg text-aakruti-grey">{text}</p>
        </div>
        <Link href={href} className="btn btn-line">
          {label} <Arrow />
        </Link>
      </div>
    </section>
  );
}
