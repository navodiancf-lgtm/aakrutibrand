import Link from "next/link";
import { labelFor } from "@/lib/servicePages";
import { Arrow } from "./Brand";

// Links between related services and work, so a visitor (and a search engine) can go from proof to service and back.
export default function RelatedLinks({ paths, title = "Often made together" }: { paths: string[]; title?: string }) {
  return (
    <nav aria-label={title} className="bg-aakruti-cloud py-10 md:py-14">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-3 px-5 md:px-8">
        <p className="mr-3 font-semibold text-aakruti-ink">{title}</p>
        {paths.map((p) => (
          <Link key={p} href={p} className="btn btn-line">
            {labelFor(p)} <Arrow />
          </Link>
        ))}
      </div>
    </nav>
  );
}
