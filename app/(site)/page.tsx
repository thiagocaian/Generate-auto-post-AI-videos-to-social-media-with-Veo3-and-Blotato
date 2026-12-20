import type { Metadata } from "next";
import Home from "@/components/marketing/home-clean";
import { SERVICE_DETAILS, serviceHref } from "@/lib/how-it-works-services";

const SITE = "https://cytron.com.au";
const TITLE = "CYTRON | Automation services on the Gold Coast";
const DESCRIPTION =
  "Cytron makes repetitive work easier and safer: automations that check their own work, log every step and ask a person before anything important goes out. For e-commerce and trade businesses on the Gold Coast. Free Automation Assessment.";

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

// Only facts the site already states: name, url, logo, description, Gold Coast address, area served, the six
// services. No phone, email, ABN, rating, hours or price range: those are not published yet (lib/trust-config.ts).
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
      description: "Cytron designs, builds and runs automations for Gold Coast businesses, with a focus on e-commerce, fulfilment and trade.",
      areaServed: AREA_SERVED,
      address: { "@type": "PostalAddress", addressLocality: "Gold Coast", addressRegion: "QLD", addressCountry: "AU" },
    },
    ...SERVICE_DETAILS.map((s) => ({
      "@type": "Service",
      name: `Cytron automation for ${s.title}`,
      description: s.metaDescription,
      url: `${SITE}${serviceHref(s.slug)}`,
      provider: { "@id": BUSINESS_ID },
      areaServed: AREA_SERVED,
    })),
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
