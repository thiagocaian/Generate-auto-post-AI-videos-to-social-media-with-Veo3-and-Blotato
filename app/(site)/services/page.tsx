import type { Metadata } from "next";
import ServicesPage from "@/components/marketing/services-page";

export const metadata: Metadata = {
  title: "Security services | Website check, penetration testing & retest | CYTRON",
  description: "Cytron security services for small businesses on the Gold Coast: passive website security checks, authorised web application penetration tests, and remediation with retest to prove each fix works.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return <ServicesPage />;
}
