import type { Metadata } from "next";
import PricingPage from "@/components/marketing/pricing-page";

export const metadata: Metadata = {
  title: "Pricing | CYTRON",
  description: "Cytron security prices in AUD, ex GST: Website Security Check from $249, Email Protection Fix from $349, Fix + Retest from $990, Monthly Website Care $149 a month. Penetration tests by enquiry, from $3,500.",
  alternates: { canonical: "/pricing" },
};

export default function Page() {
  return <PricingPage />;
}
