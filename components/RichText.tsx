import Link from "next/link";
import { textParts } from "@/lib/richText";

const linkClass = "text-aakruti-teal-ink underline underline-offset-4";

// Text with inline links; outside links open in a new tab.
export default function RichText({ text }: { text: string }) {
  return textParts(text).map((p, i) =>
    !p.href ? (
      p.text
    ) : p.href.startsWith("/") ? (
      <Link key={i} href={p.href} className={linkClass}>
        {p.text}
      </Link>
    ) : (
      <a key={i} href={p.href} target="_blank" rel="noopener" className={linkClass}>
        {p.text}
      </a>
    ),
  );
}
