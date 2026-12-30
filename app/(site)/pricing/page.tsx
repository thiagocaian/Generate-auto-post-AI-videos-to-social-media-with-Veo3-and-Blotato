import type { Metadata } from "next";
import PricingPage from "@/components/marketing/pricing-page";

export const metadata: Metadata = {
  title: "Pricing | CYTRON",
  description: "Cytron security prices in AUD, ex GST: Website Security Check $690, Email Protection $390 or $99 a month, remediation $180 an hour. Penetration tests by enquiry.",
  alternates: { canonical: "/pricing" },
};

export default function Page() {
  return <PricingPage />;
}
