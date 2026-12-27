import type { Metadata } from "next";
import PricingPage from "@/components/marketing/pricing-page";

export const metadata: Metadata = {
  title: "Pricing | CYTRON",
  description: "Website security checks at a fixed quote after a free first call. Automation plans from $349 AUD a month plus setup from $990, ex GST. No lock-in.",
  alternates: { canonical: "/pricing" },
};

export default function Page() {
  return <PricingPage />;
}
