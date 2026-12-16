"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { Accent, Eyebrow, Heading } from "@/components/site";
import HomeScrollHero from "@/components/marketing/home-scroll-hero";
import WeekMetrics from "@/components/marketing/week-metrics";
import { CtaBand, TextLink } from "@/components/marketing/page-kit";
import ServiceCardGrid from "@/components/marketing/service-card";
import TrustSection from "@/components/marketing/trust-section";
import { LEGACY_HASHES } from "@/lib/site-routes";

const TOOLS = ["Xero", "MYOB", "Shopify", "HubSpot", "Google Workspace", "Microsoft 365"];

/** Old one-page links (/#faq, /#audit …) land on the page that now holds that content. */
function LegacyHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const target = LEGACY_HASHES[window.location.hash.slice(1)];
    if (target) router.replace(target);
  }, [router]);
  return null;
}

export default function Home() {
  return (
    <div className="text-[#0f1222]">
      <LegacyHashRedirect />
      <HomeScrollHero />

      {/* Pricing comes early so visitors can see plans before the chapter detail. */}
      <section className="cytron-band-navy border-y border-white/10 py-14">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between">
          <div>
            <Eyebrow dark>Pricing</Eyebrow>
            <p className="text-[22px] font-semibold tracking-tight text-white sm:text-[26px]">Office tasks. Pay for what works.</p>
          </div>
          <div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-[#D9D4F0]">
              {["Starter $349/mo", "Growth $649/mo", "Business $999/mo", "Enterprise $1,499+/mo", "+ setup from $990"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check size={16} className="text-emerald-400" aria-hidden="true" />{t}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-[#C9CAFF]">Prices in AUD, ex GST where applicable.</p>
          </div>
          <div className="shrink-0 whitespace-nowrap"><TextLink href="/pricing" onDark>See pricing</TextLink></div>
        </div>
      </section>

      {/* Who it's for: one card per kind of business, each linking to its own page */}
      <section id="service-boxes" className="scroll-mt-28 bg-[#F6F4FA] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Trade businesses</Eyebrow>
              <Heading>The office work behind a trade business, <Accent>handled in the background</Accent>.</Heading>
            </div>
          </div>
          <div className="mt-10"><ServiceCardGrid showPhotos={false} slugs={["trade"]} /></div>
          <div className="mt-6"><TextLink href="/services">See all services</TextLink></div>
        </div>
      </section>
      <WeekMetrics />

      <section className="border-b border-[#e7e6f0] bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 text-sm text-[#4b5067]">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4b5067]">Works with</span>
          {TOOLS.map((t) => <span key={t}>{t}</span>)}
        </div>
      </section>

      <TrustSection />

      <CtaBand
        title="Run the job. Not the paperwork."
        text="Cytron automation handles missed calls, quote follow-up and invoices — and holds anything unusual for a person."
        secondary={{ href: "/how-it-works/trade", label: "How trade works" }}
      />
    </div>
  );
}
