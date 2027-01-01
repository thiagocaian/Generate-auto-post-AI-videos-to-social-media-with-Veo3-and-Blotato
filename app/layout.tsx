import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import AppBackground from "@/components/marketing/app-background";
import "./globals.css";

// Fonts (Dec 2026, owner's choice): the system face for text and Helvetica bold for headings,
// exactly as the approved design-lab/flat-test.html renders. No web fonts to load.

const title = "CYTRON | Website security checks on the Gold Coast";
const description = "Cytron checks how well your website protects your business and your customers' data, and explains what to fix in plain English. For small businesses and online stores on the Gold Coast.";

export const metadata: Metadata = {
  metadataBase: new URL("https://cytron.com.au"),
  title,
  description,
  alternates: { canonical: "https://cytron.com.au" },
  openGraph: {
    type: "website",
    url: "https://cytron.com.au",
    siteName: "CYTRON",
    title,
    description,
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="theme-color" content="#5b5cf6" />
      </head>
      <body className="cytron-text antialiased" style={{ backgroundColor: "#ffffff", color: "#0f172a" }}>
        <AppBackground />
        <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
