import type { Metadata } from "next";
import AiAgentsPage from "@/components/marketing/ai-agents-page";

export const metadata: Metadata = {
  title: "AI agents in Cytron's cloud infrastructure | CYTRON",
  description:
    "At Cytron, AI agents are already part of our cloud infrastructure. We connect that infrastructure to your business's routine to check orders, addresses, weights and stock before sending everything to Starshipit and your other systems, while your team stays in control.",
  alternates: { canonical: "/ai-agents" },
};

export default function Page() {
  return <AiAgentsPage />;
}
