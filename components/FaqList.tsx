import type { Faq } from "@/lib/servicePages";
import { Drops } from "./Brand";
import RichText from "./RichText";

// Questions with their answers always open: easy to scan, and readable without JavaScript.
export default function FaqList({ faqs, title = "Good questions" }: { faqs: Faq[]; title?: string }) {
  return (
    <section aria-labelledby="faq-title" className="bg-aakruti-cloud py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <p className="eyebrow">
          <Drops size={8} /> Before you ask
        </p>
        <h2 id="faq-title" className="h-section mt-4 text-[clamp(32px,4vw,56px)]">
          {title}
        </h2>
        <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
          {faqs.map((f) => (
            <li key={f.q} className="border-t border-aakruti-line py-6">
              <h3 className="text-lg font-semibold text-aakruti-ink">{f.q}</h3>
              <p className="mt-2 text-aakruti-ink/75"><RichText text={f.a} /></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
