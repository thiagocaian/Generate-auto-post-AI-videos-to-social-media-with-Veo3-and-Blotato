import type { Metadata } from "next";
import AutomationPage from "@/components/marketing/automation/automation-page";

export const metadata: Metadata = {
  title: "Cytron automation — repetitive office tasks, running in the background | CYTRON",
  description:
    "Cytron automation answers enquiries, handles bookings and reminders, raises invoices and keeps your CRM up to date, on our own servers, with anything unusual handed to a person.",
  alternates: { canonical: "/automation" },
};

export default function Page() {
  return <AutomationPage />;
}
