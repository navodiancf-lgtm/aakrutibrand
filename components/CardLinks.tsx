import Link from "next/link";
import { Arrow } from "./Brand";

export type Card = { href: string; title: string; line: string; img?: string; alt?: string };

// A row of three linked cards, with or without a picture.
export default function CardLinks({ cards }: { cards: Card[] }) {
  return (
    <ul className="mt-8 grid gap-4 md:grid-cols-3">
      {cards.map((c) => (
        <li key={c.href}>
          <Link
            href={c.href}
            className="group flex h-full flex-col overflow-hidden rounded-[24px] rounded-br-[6px] border border-aakruti-line bg-white transition-colors hover:border-aakruti-ink"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {c.img && <img src={c.img} alt={c.alt ?? ""} loading="lazy" width={800} height={800} className="aspect-square w-full object-cover object-top" />}
            <span className="flex flex-1 items-end justify-between gap-3 p-5">
              <span>
                <span className="block font-display text-xl font-black uppercase italic leading-tight text-aakruti-ink">{c.title}</span>
                <span className="mt-1 block text-sm text-aakruti-grey">{c.line}</span>
              </span>
              <Arrow className="h-4 w-4 shrink-0 text-aakruti-ink transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
