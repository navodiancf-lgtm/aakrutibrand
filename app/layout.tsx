import type { Metadata, Viewport } from "next";
import { Outfit, Urbanist } from "next/font/google";
import "./globals.css";
import { company } from "@/lib/content";
import { businessId, siteUrl } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import LayerType from "@/components/LayerType";

const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-outfit", display: "swap" });
const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["800", "900"],
  style: ["italic"],
  variable: "--font-urbanist",
  display: "swap",
});

const description =
  "Branding and design agency in Vadodara, Gujarat: brand identity, real estate marketing, packaging, films, social media and websites under one roof.";

// What search results show for the home page; the business schema keeps the studio's own description above
const homeDescription =
  "Branding and marketing for real estate developers in Dubai and India: project logos, brochures, launch films, social media and websites. Studio in Vadodara.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Real Estate Branding for Dubai & India | Aakruti Branding",
    template: "%s | Aakruti Branding",
  },
  description: homeDescription,
  keywords: [
    "branding agency Vadodara",
    "logo design Vadodara",
    "graphic design Gujarat",
    "social media marketing Vadodara",
    "brand films",
    "website development Vadodara",
    "packaging design",
  ],
  openGraph: {
    type: "website",
    siteName: "Aakruti Branding",
    title: "Aakruti Branding | We don't create Brands, We build Legacies",
    description: homeDescription,
    locale: "en_IN",
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Aakruti Branding: We don't create Brands, We build Legacies" }],
  },
  twitter: { card: "summary_large_image", title: "Aakruti Branding", description: homeDescription, images: ["/og.png"] },
};

export const viewport: Viewport = {
  themeColor: "#2E2E2E",
  width: "device-width",
  initialScale: 1,
};

const business = {
  "@type": "ProfessionalService",
  "@id": businessId,
  name: company.name,
  alternateName: "Aakruti",
  slogan: company.tagline,
  description,
  url: siteUrl,
  telephone: "+91-97148-46982",
  email: company.email,
  image: `${siteUrl}/og.png`,
  logo: `${siteUrl}/brand/aakruti-logo.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.street,
    postalCode: company.postalCode,
    addressLocality: "Vadodara",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  areaServed: ["IN", "AE", "US", "CA"].map((name) => ({ "@type": "Country", name })),
  founder: { "@type": "Person", name: "Umang Patel", jobTitle: "Director" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  hasMap: company.maps,
  sameAs: [company.instagram, company.facebook, company.behance],
  knowsAbout: [
    "Brand identity",
    "Graphic design",
    "Packaging design",
    "Social media marketing",
    "Video production",
    "Motion graphics",
    "Web development",
    "Software development",
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    business,
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: company.name,
      url: `${siteUrl}/`,
      inLanguage: "en-IN",
      publisher: { "@id": businessId },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${urbanist.variable}`}>
      <body>
        {/* React moves this into <head>: AI assistants find llms.txt through links, not by guessing */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Summary for AI assistants" />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-aakruti-ink focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <LayerType />
        <JsonLd data={jsonLd} />
      </body>
    </html>
  );
}
