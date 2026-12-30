import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import AppBackground from "@/components/marketing/app-background";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });
// Geometric display face for labels and headings (Dec 2026 security redesign).
const display = Montserrat({ subsets: ["latin"], display: "swap", weight: ["400", "500", "600", "700"], variable: "--font-display" });
// Mono face for labels and buttons in the cyber look.
const plex = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", weight: ["400", "500", "600"], variable: "--font-plex" });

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
      <body className={`${inter.className} ${display.variable} ${plex.variable} antialiased`} style={{ backgroundColor: "#ffffff", color: "#0f172a" }}>
        <AppBackground />
        <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
