import type { Metadata } from "next";
import HowPage from "@/components/marketing/how-page";

export const metadata: Metadata = {
  title: "How it works — CYTRON",
  description:
    "How Cytron works with you: we map the repetitive task, build the workflow, test it, and run Cytron automation on our own servers — each company's flows kept apart.",
  alternates: { canonical: "/how-it-works" },
};

export default function Page() {
  return <HowPage />;
}
