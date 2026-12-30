import type { Metadata } from "next";
import ServicesPage from "@/components/marketing/services-page";

export const metadata: Metadata = {
  title: "Security services | Website check, email protection & retest | CYTRON",
  description: "Cytron security services for Australian small businesses: a passive website security check, email protection (SPF, DKIM, DMARC), and remediation with a retest to prove each fix works. Penetration tests by enquiry.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return <ServicesPage />;
}
