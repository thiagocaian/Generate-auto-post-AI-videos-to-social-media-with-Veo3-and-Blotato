import type { Metadata } from "next";
import Home from "@/components/marketing/home-clean";

const SITE = "https://cytron.com.au";
const TITLE = "CYTRON | Website security checks on the Gold Coast";
const DESCRIPTION =
  "Cytron checks how well your website protects your business and your customers' data, and explains what to fix in plain English. For small businesses and online stores on the Gold Coast.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: SITE },
  openGraph: { type: "website", url: SITE, siteName: "CYTRON", title: TITLE, description: DESCRIPTION, locale: "en_AU" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const BUSINESS_ID = `${SITE}/#business`;
const AREA_SERVED = [
  { "@type": "City", name: "Gold Coast" },
  { "@type": "Country", name: "Australia" },
];

// Only facts the site already states: name, url, logo, description, Gold Coast address, area served, website
// security services. No phone, email, ABN, rating, hours or price range: those are not published yet (lib/trust-config.ts).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": BUSINESS_ID,
      name: "CYTRON",
      url: SITE,
      logo: `${SITE}/apple-touch-icon.png`,
      image: `${SITE}/apple-touch-icon.png`,
      description: "Cytron checks website security for Australian small businesses and online stores, from the Gold Coast: a passive website security check, email protection, and remediation with a retest.",
      areaServed: AREA_SERVED,
      address: { "@type": "PostalAddress", addressLocality: "Gold Coast", addressRegion: "QLD", addressCountry: "AU" },
    },
    {
      "@type": "Service",
      name: "Cytron website security check",
      description: DESCRIPTION,
      url: `${SITE}/website-security`,
      provider: { "@id": BUSINESS_ID },
      areaServed: AREA_SERVED,
    },
    {
      "@type": "Service",
      name: "Cytron email protection",
      description: "SPF, DKIM and DMARC checked, with the exact change to make.",
      url: `${SITE}/services#email`,
      provider: { "@id": BUSINESS_ID },
      areaServed: AREA_SERVED,
    },
    {
      "@type": "Service",
      name: "Cytron remediation and retest",
      description: "Help fixing what the check found, then a second check to prove each gap is closed.",
      url: `${SITE}/services#remediation`,
      provider: { "@id": BUSINESS_ID },
      areaServed: AREA_SERVED,
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Home />
    </>
  );
}
