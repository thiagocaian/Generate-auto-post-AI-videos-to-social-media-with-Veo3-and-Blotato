import type { Metadata } from "next";
import ContactPage from "@/components/marketing/contact-page";

export const metadata: Metadata = {
  title: "Contact | Free Automation Assessment | CYTRON",
  description: "Book a Free Automation Assessment with Cytron. Tell us which repetitive task eats your team's day and get a clear plan, in person on the Gold Coast or online.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <ContactPage />;
}
