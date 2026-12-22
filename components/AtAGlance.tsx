import { company } from "@/lib/content";
import { Drops } from "./Brand";

// The studio's facts in plain words, for people in a hurry and for search and AI answers.
const facts = [
  { k: "What we are", v: "A full-service branding, design, film and digital studio" },
  { k: "Where", v: company.address.join(", ") },
  { k: "Led by", v: "Umang Patel, Director, with 10+ years in graphic design" },
  { k: "Work so far", v: "40+ brands, 51 films and motion pieces, 8 sites and apps live" },
  { k: "Clients in", v: "India, the USA and Canada" },
  { k: "The name", v: "Aakruti (આકૃતિ) means form or shape in Gujarati and Sanskrit" },
];

export default function AtAGlance() {
  return (
    <section aria-labelledby="glance-title" className="bg-aakruti-cloud py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <p className="eyebrow">
          <Drops size={8} /> The short version
        </p>
        <h2 id="glance-title" className="h-section mt-4 text-[clamp(32px,4vw,56px)]">
          Aakruti at a glance
        </h2>
        <dl className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((f) => (
            <div key={f.k} className="border-t border-aakruti-line py-5">
              <dt className="text-sm font-semibold text-aakruti-teal-ink">{f.k}</dt>
              <dd className="mt-1.5 text-lg text-aakruti-ink">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
