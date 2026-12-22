import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Drops } from "@/components/Brand";
import { nav } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist. Find Aakruti Branding's services, work and contact details from here.",
};

export default function NotFound() {
  return (
    <section className="bg-white pb-24 pt-[140px] md:pb-32 md:pt-[180px]">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <p className="eyebrow">
          <Drops size={8} /> 404
        </p>
        <h1 className="h-section mt-4 text-[clamp(44px,7vw,104px)]">Page not found</h1>
        <p className="mt-6 max-w-xl text-lg text-aakruti-grey">This page has no form yet. Try one of these instead.</p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {[{ label: "Home", href: "/" }, ...nav].map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="btn btn-line">
                {n.label} <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
