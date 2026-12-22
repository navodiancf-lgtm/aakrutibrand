import { company, faqs, industries, realEstateFaqs, stats } from "@/lib/content";
import { caseStudies } from "@/lib/caseStudies";
import { guides } from "@/lib/guides";
import { siteUrl } from "@/lib/seo";
import { realEstatePages, servicePages } from "@/lib/servicePages";

export const dynamic = "force-static";

// Plain-text summary for AI assistants (https://llmstxt.org), built from the same copy as the pages.
export function GET() {
  const link = (label: string, path: string, note: string) => `- [${label}](${siteUrl}${path}): ${note}`;
  const body = [
    `# ${company.name}`,
    "> Aakruti Branding is a full-service branding, design, film and digital studio in Vadodara, Gujarat, India, led by director Umang Patel. It works with businesses in India, the USA and Canada, and offers branding and marketing to real estate developers in India and Dubai.",
    "## Facts",
    [
      `- Address: ${company.address.join(", ")}`,
      `- Phone and WhatsApp: ${company.phoneDisplay}`,
      `- Email: ${company.email}`,
      `- Hours: ${company.hours} (IST)`,
      ...stats.map((s) => `- ${s.label} (${s.sub}): ${s.value}${s.suffix}`),
      "- Pricing: shared in a written proposal, not published",
    ].join("\n"),
    "## Services",
    [
      link("Real estate branding", "/real-estate/", "Project identity, brochures, launch films, social media and websites for property developers."),
      ...[...realEstatePages, ...servicePages].map((p) => link(p.title, p.path, p.seo)),
      link("All services", "/services/", "Nine services and the six-step process."),
    ].join("\n"),
    "## Guides",
    guides.map((g) => link(g.metaTitle, g.path, g.seo)).join("\n"),
    "## Work and company",
    [
      link("Work", "/work/", "Design, films, social media, websites and apps."),
      ...caseStudies.map((c) => link(`${c.client} case study`, c.path, c.seo)),
      link("Clients", "/clients/", "Client list and industries."),
      link("About", "/about/", "The studio, its founder and values."),
      link("Contact", "/contact/", "WhatsApp, phone, email and address."),
    ].join("\n"),
    "## Industries",
    industries.map((i) => `- ${i.name}: ${i.clients}`).join("\n"),
    "## Questions",
    [...faqs, ...realEstateFaqs].map((f) => `### ${f.q}\n${f.a}`).join("\n\n"),
  ].join("\n\n");
  return new Response(`${body}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
