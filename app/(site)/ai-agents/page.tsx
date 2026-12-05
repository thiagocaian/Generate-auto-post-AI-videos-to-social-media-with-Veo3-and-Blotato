import type { Metadata } from "next";
import AiAgentsPage from "@/components/marketing/ai-agents-page";

export const metadata: Metadata = {
  title: "AI agents tailored to your business | CYTRON",
  description:
    "Cytron builds AI agents tailored to your business. They check orders, addresses, weights and stock before sending everything to Starshipit and your other systems, while your team stays in control.",
  alternates: { canonical: "/ai-agents" },
};

export default function Page() {
  return <AiAgentsPage />;
}
