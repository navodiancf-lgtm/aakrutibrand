import type { Metadata, Viewport } from "next";
import { Outfit, Urbanist } from "next/font/google";
import "./globals.css";
import { company } from "@/lib/content";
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aakrutibranding.com";
const description =
  "Aakruti Branding is a full-service branding, design, film and digital studio in Vadodara, Gujarat. Brand identity, packaging, films, social media, websites and software under one roof.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aakruti Branding | Branding, Design, Film & Digital Studio in Vadodara",
    template: "%s | Aakruti Branding",
  },
  description,
  keywords: [
    "branding agency Vadodara",
    "logo design Vadodara",
    "graphic design Gujarat",
    "social media marketing Vadodara",
    "brand films",
    "website development Vadodara",
    "packaging design",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Aakruti Branding",
    title: "Aakruti Branding | We don't create Brands, We build Legacies",
    description,
    locale: "en_IN",
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Aakruti Branding: We don't create Brands, We build Legacies" }],
  },
  twitter: { card: "summary_large_image", title: "Aakruti Branding", description, images: ["/og.png"] },
};

export const viewport: Viewport = {
  themeColor: "#2E2E2E",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#business`,
  name: company.name,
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
  areaServed: ["IN", "US", "CA"],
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${urbanist.variable}`}>
      <body>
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
