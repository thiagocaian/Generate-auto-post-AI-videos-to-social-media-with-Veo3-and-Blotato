import type { Metadata } from "next";
import PricingPage from "@/components/marketing/pricing-page";

export const metadata: Metadata = {
  title: "Pricing | CYTRON",
  description: "Monthly plans for your Cytron agent from $349 AUD plus setup from $990, ex GST. No lock-in. Start with a Free Automation Assessment on the Gold Coast or online.",
  alternates: { canonical: "/pricing" },
};

export default function Page() {
  return <PricingPage />;
}
