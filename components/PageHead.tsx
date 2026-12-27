import Link from "next/link";
import { chapters } from "@/lib/content";
import { siteUrl } from "@/lib/seo";
import { Drops, TriStripe } from "./Brand";
import JsonLd from "./JsonLd";

type Crumb = { href: string; label: string };

// Compact chapter opener for every inner page: breadcrumb, big layered title, one line, chapter dots.
export default function PageHead({
  num,
  title,
  headline,
  line,
  crumbs = [],
  children,
}: {
  num: string;
  title: string;
  headline?: string; // full H1 when it is longer than the title; set smaller
  line: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  // same trail as the visible breadcrumb; the current page needs no URL
  const trail = [{ href: "/", label: "Home" }, ...crumbs, { href: null, label: title }];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${siteUrl}${c.href}` } : {}),
    })),
  };
  // a ten-letter word at 56px runs off a 360px phone
  const longWord = title.split(" ").some((w) => w.length > 9);
  return (
    <header className="page-head relative overflow-hidden bg-[radial-gradient(110%_90%_at_90%_0%,#eefafa_0%,#ffffff_60%)] pt-[72px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />
      {/* giant outline chapter number drifting behind the title */}
      <span
        aria-hidden="true"
        className="anim-fade-up pointer-events-none absolute -right-4 top-6 select-none font-display text-[clamp(160px,26vw,380px)] font-black italic leading-none text-transparent [-webkit-text-stroke:2px_var(--line)] md:right-[4%]"
      >
        {num}
      </span>

      <div className="relative mx-auto max-w-[1240px] px-5 pb-10 pt-10 md:px-8 md:pb-14 md:pt-14">
        <nav aria-label="Breadcrumb" className="anim-fade-up text-sm text-aakruti-grey">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-aakruti-ink">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.href} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                <Link href={c.href} className="hover:text-aakruti-ink">
                  {c.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="font-semibold text-aakruti-ink">
                {title}
              </span>
            </li>
          </ol>
        </nav>

        <p className="eyebrow anim-fade-up mt-8" style={{ animationDelay: "0.05s" }}>
          <Drops size={8} /> Chapter {num}
        </p>
        <h1 className={`mt-3 leading-[0.9] ${headline ? "text-[clamp(38px,6.2vw,88px)]" : longWord ? "text-[clamp(46px,10vw,150px)]" : "text-[clamp(56px,10vw,150px)]"}`}>
          <span className="line-mask !overflow-visible">
            <span className="h-section layer-type" style={{ animationDelay: "0.1s" }}>
              {headline ?? title}
            </span>
          </span>
        </h1>
        <div className="anim-fade-up mt-6 flex flex-wrap items-end justify-between gap-6" style={{ animationDelay: "0.3s" }}>
          <p className="max-w-xl text-lg text-aakruti-grey md:text-xl">{line}</p>
          <ChapterDots current={num} />
        </div>
        {children && (
          <div className="anim-fade-up mt-8" style={{ animationDelay: "0.4s" }}>
            {children}
          </div>
        )}
      </div>
      <JsonLd data={breadcrumb} />
      <TriStripe className="absolute bottom-0 left-1/2 -translate-x-1/2" />
    </header>
  );
}

function ChapterDots({ current }: { current: string }) {
  return (
    <nav aria-label="Chapters">
      <ol className="flex items-center gap-1.5">
        {chapters.map((c) => {
          const on = c.num === current;
          return (
            <li key={c.href}>
              <Link
                href={c.href}
                aria-current={on ? "page" : undefined}
                aria-label={`Chapter ${c.num}: ${c.title}`}
                className={`group flex h-9 items-center gap-2 rounded-full border px-3 text-xs font-semibold transition-colors ${
                  on ? "border-aakruti-ink bg-aakruti-ink text-white" : "border-aakruti-line bg-white text-aakruti-grey hover:border-aakruti-ink hover:text-aakruti-ink"
                }`}
              >
                {c.num}
                <span aria-hidden="true" className={on ? "" : "hidden md:group-hover:inline"}>
                  {c.title}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
