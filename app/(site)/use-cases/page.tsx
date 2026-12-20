import type { Metadata } from "next";
import UseCasesPage from "@/components/marketing/use-cases-page";

export const metadata: Metadata = {
  title: "Examples | E-commerce and trade automation | CYTRON",
  description: "Examples of the repetitive work a Cytron agent handles: order checks, stock alerts and customer updates for online stores; missed calls, quotes and invoices for trade businesses.",
  alternates: { canonical: "/use-cases" },
};

export default function Page() {
  return <UseCasesPage />;
}
