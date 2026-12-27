import type { Metadata } from "next";
import ContactPage from "@/components/marketing/contact-page";

export const metadata: Metadata = {
  title: "Contact | Website security check | CYTRON",
  description: "Request a website security check from Cytron on the Gold Coast. The first call is free and nothing is checked without your written permission.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <ContactPage />;
}
