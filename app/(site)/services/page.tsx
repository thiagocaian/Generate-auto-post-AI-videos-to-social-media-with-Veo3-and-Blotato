import type { Metadata } from "next";
import ServicesPage from "@/components/marketing/services-page";

export const metadata: Metadata = {
  title: "Automation services | What your AI agent handles | CYTRON",
  description: "What a Cytron agent takes off your plate: missed calls, bookings, reminders, invoices and lead capture, with human review built in. For e-commerce and trade businesses on the Gold Coast.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return <ServicesPage />;
}
