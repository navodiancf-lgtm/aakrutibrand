"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { workPages } from "@/lib/content";

// Sticky tabs between the four work pages.
export default function WorkNav() {
  const pathname = usePathname();
  const here = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return (
    <nav aria-label="Work categories" className="sub-nav sticky z-40 border-b border-aakruti-line bg-white/90 backdrop-blur-xl">
      <ul className="no-scrollbar mx-auto flex max-w-[1240px] gap-2 overflow-x-auto px-5 py-3 md:px-8">
        <li className="shrink-0">
          <Link
            href="/work/"
            aria-current={here === "/work/" ? "page" : undefined}
            className="block whitespace-nowrap rounded-full border border-aakruti-line px-4 py-2 text-sm text-aakruti-grey transition-colors hover:border-aakruti-ink hover:text-aakruti-ink aria-[current=page]:border-aakruti-ink aria-[current=page]:bg-aakruti-ink aria-[current=page]:text-white"
          >
            All work
          </Link>
        </li>
        {workPages.map((w) => (
          <li key={w.href} className="shrink-0">
            <Link
              href={w.href}
              aria-current={here === w.href ? "page" : undefined}
              className="block whitespace-nowrap rounded-full border border-aakruti-line px-4 py-2 text-sm text-aakruti-grey transition-colors hover:border-aakruti-ink hover:text-aakruti-ink aria-[current=page]:border-aakruti-ink aria-[current=page]:bg-aakruti-ink aria-[current=page]:text-white"
            >
              {w.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
