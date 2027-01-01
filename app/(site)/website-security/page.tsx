import type { Metadata } from "next";
import WebsiteSecurityPage from "@/components/marketing/website-security-page";

export const metadata: Metadata = {
  title: "Website security check | Gold Coast | CYTRON",
  description: "What a Cytron website security check covers: secure connection, browser protections, exposed files, cookies, forms, email spoofing and privacy. Passive, with your permission, explained in plain English.",
  alternates: { canonical: "/website-security" },
};

export default function Page() {
  return <WebsiteSecurityPage />;
}
