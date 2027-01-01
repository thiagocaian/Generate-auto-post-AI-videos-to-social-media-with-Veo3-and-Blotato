"use client";

import React from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Accent } from "@/components/site";
import { ACCENT, CtaBand, MONO_LABEL, PageIntro, PrimaryLink, SecondaryLink, SectionHead } from "@/components/marketing/page-kit";
import IsoArt from "@/components/marketing/iso-art";
import { Reveal } from "@/components/marketing/reveal";
import { contactHref } from "@/lib/contact-services";

const SECURITY = ["Free first call", "No login requested, nothing changed on your site", "Plain-English report, most important fixes first", "Reviewed by a person before you get it"];

// Offer ladder: the check is the entry point, Fix + Retest the next step, Monthly Website Care the recurring plan;
// the penetration test is by enquiry. Prices confirmed by the owner (30 Dec 2026), AUD ex GST, same as
// services-page.tsx. Change them only with the owner's OK (AGENTS.md).
const MORE_SECURITY = [
  { t: "Email Protection Fix", price: "From $349", note: "One-off", d: "Make fake invoices in your name harder to send. We check SPF, DKIM and DMARC, then help fix them.", f: ["SPF, DKIM and DMARC check", "Exact DNS changes explained clearly", "Retest after the fix"], cta: "Check my email", href: contactHref("email-protection") },
  { t: "Fix + Retest", price: "From $990", note: "Next step after the check", d: "We help you or your developer fix the gaps found in the check, then test again.", f: ["Priority fix plan", "Support during remediation", "Before-and-after retest report"], cta: "Get help fixing", href: contactHref("fix-retest") },
  { t: "Monthly Website Care", price: "$149/month", note: "Keep watch", d: "A monthly check for the basics that drift: email records, exposed files, browser protections and software.", f: ["Monthly website and email check", "Short plain-English update", "Priority list when something changes", "After a security check · cancel any time"], cta: "Ask about monthly care", href: contactHref("monthly-care") },
  { t: "Penetration Test", price: "From $3,500", note: "By enquiry · scope agreed in writing first", d: "For web apps with logins, customer accounts or payments. Testing only starts with written authorisation.", f: ["Scope agreed in writing first", "Testing only inside the approved scope", "Findings explained with fix priorities"], cta: "Ask about a penetration test", href: contactHref("penetration-test") },
];

const FAQ = [
  { q: "How much is a website security check?", a: "From $249 per website, one-off, ex GST. The first call is free, and the final price is confirmed in writing before anything starts." },
  { q: "Do you do penetration tests?", a: "By enquiry, from $3,500. Tell us about your app first. If a penetration test fits, we agree the scope in writing, and nothing is tested without your written authorisation." },
  { q: "How much is email protection, a fix or monthly care?", a: "Email Protection Fix starts at $349. Fix + Retest starts at $990. Monthly Website Care is $149 a month. All prices are ex GST, and the final price is confirmed in writing first." },
  { q: "Do you guarantee my site cannot be hacked?", a: "No honest provider can guarantee that. We find common gaps, help fix them and retest." },
  { q: "What does Monthly Website Care include?", a: "A monthly passive check of your website and email records, a short plain-English update, and a priority list when something changes. It starts after a Website Security Check and runs month to month: cancel any time by email, and billing stops at the end of the paid month. Fixes, penetration testing and 24/7 or emergency response are not included." },
  { q: "Is the check a penetration test?", a: "No. The Website Security Check is passive: we only look at what your site and domain show the public. No login, no attack, nothing changed." },
  { q: "Will you change anything on my website?", a: "Not during the check. If you want help fixing what we find, we agree the work with you first, in writing." },
  { q: "Who is it for?", a: "Australian small businesses with a website, especially online stores, booking sites and any business that takes customer details." },
];

export default function PricingPage() {
  return (
    <div>
      <PageIntro
        eyebrow="Pricing"
        title={<>Clear prices, <Accent>agreed before we start</Accent>.</>}
        lead="Clear security prices, confirmed in writing after a free call."
        actions={<><PrimaryLink href={contactHref("website-security-check")}>Request a security check</PrimaryLink><SecondaryLink href="#faq">Questions</SecondaryLink></>}
        aside={<IsoArt name="secure-payment" priority className="max-w-[360px] lg:max-w-[460px]" />}
      />

      {/* Main offer */}
      <section className="bg-white pt-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead kicker="Security services" title="Clear scope. Price in writing first." />
          <Reveal className="mt-12">
            <article className="grid overflow-hidden rounded-[24px] border-[2.5px] border-[#e6f8f3] bg-white lg:grid-cols-[1fr_1fr]">
              <div className="flex flex-col justify-between gap-10 bg-[#5a3fd1] p-8 text-white sm:p-10">
                <div>
                  <p className={MONO_LABEL} style={{ color: "#a5a0ff" }}>Website security check</p>
                  <p className="mt-4 text-[44px] font-semibold leading-none tracking-tight"><span className="mr-2 text-[18px] font-medium text-white/60">From</span>$249<span className="ml-2 text-[15px] font-medium text-white/60">one-off, per website</span></p>
                  <p className="mt-4 max-w-sm text-[15.5px] leading-relaxed text-white/70">Start here. The final price is agreed in writing before any work starts.</p>
                </div>
                <a href={contactHref("website-security-check")} className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0038] transition-colors hover:bg-[#dedcff]">
                  Request a security check <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
              <ul className="divide-y divide-[#F0F1F5] p-8 sm:p-10">
                {SECURITY.map((f, i) => (
                  <li key={f} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="font-mono text-[12px] font-semibold" style={{ color: ACCENT }}>0{i + 1}</span>
                    <span className="text-[16px] font-medium text-[#0B0B1A]">{f}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {MORE_SECURITY.map((m, i) => (
              <Reveal key={m.t} delay={i * 0.06} className="h-full">
                <article className="flex h-full flex-col rounded-[20px] border-[2.5px] border-[#e6f8f3] bg-white p-7 sm:p-8">
                  <p className={MONO_LABEL} style={{ color: ACCENT }}>{m.t}</p>
                  <p className="mt-4 text-[26px] font-semibold leading-tight tracking-tight text-[#0B0B1A]">{m.price}</p>
                  <p className="mt-1 font-mono text-[12px] text-[#6B7280]">{m.note}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#4B5563]">{m.d}</p>
                  <ul className="mt-5 flex-1 divide-y divide-[#F0F1F5] text-[14.5px] text-[#374151]">
                    {m.f.map((f) => <li key={f} className="py-2.5">{f}</li>)}
                  </ul>
                  <a href={m.href} className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-lg border-[2.5px] border-[#e6f8f3] px-5 py-2.5 text-sm font-semibold text-[#0B0B1A] transition-colors hover:bg-[#F5F5FA]">
                    {m.cta} <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#6B7280]">Security prices in AUD, ex GST. Every job is confirmed in writing before it starts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-[#ECEDF2] bg-[#FAFAFC] py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead kicker="FAQ" title="Questions we hear a lot." />
          <div className="divide-y divide-[#E6E7EE] border-y border-[#E6E7EE]">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-[#0B0B1A]">
                  {f.q}<ChevronRight size={18} className="shrink-0 text-[#9CA3AF] transition group-open:rotate-90" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4B5563]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Free first call"
        title="Not sure where to start?"
        text="Start with a security check. We'll tell you what to fix first."
        primary={{ href: contactHref("website-security-check"), label: "Request a security check" }}
        secondary={{ href: "/services", label: "See all services" }}
      />
    </div>
  );
}
