import type { Metadata } from "next";
import HowPage from "@/components/marketing/how-page";

export const metadata: Metadata = {
  title: "How it works | One AI agent on our servers | CYTRON",
  description: "How Cytron works: one AI agent, hosted on our own servers, runs your repetitive work across your tools. It checks its own work, logs every step and asks a person before anything important goes out.",
  alternates: { canonical: "/how-it-works" },
};

export default function Page() {
  return <HowPage />;
}
