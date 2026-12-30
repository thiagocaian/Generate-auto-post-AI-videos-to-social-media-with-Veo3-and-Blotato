"use client";

import React from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Accent } from "@/components/site";
import { ACCENT, CtaBand, MONO_LABEL, PageIntro, PrimaryLink, SecondaryLink, SectionHead } from "@/components/marketing/page-kit";
import { SecurePayment } from "@/components/marketing/flat-illustrations";
import { Reveal } from "@/components/marketing/reveal";

const PLANS = [
  {
    t: "Starter",
    price: "$349",
    unit: "/month",
    note: "Setup $990",
    d: "One operational automation, with monitoring.",
    f: [
      "One operational workflow",
      "Monitoring and alerts from your agent",
      "Rules written with your team",
      "Read-only first, with a go-live plan",
    ],
    cta: "Free Automation Assessment",
  },
  {
    t: "Growth",
    price: "$649",
    unit: "/month",
    note: "Setup $1,490",
    d: "Smart automation, CRM, leads and follow-up.",
    f: [
      "Your Cytron agent, hosted on our servers",
      "Lead capture in your CRM",
      "Follow-up tasks and reminders",
      "Messages in your tone, approved by you",
    ],
    cta: "Free Automation Assessment",
    hot: true,
  },
  {
    t: "Business",
    price: "$999",
    unit: "/month",
    note: "Setup $2,490",
    d: "Multiple processes, integrations and advanced monitoring.",
    f: [
      "Multiple workflows as you grow",
      "Connects to the tools you already use",
      "Daily or weekly plain-English reports",
      "Monitoring and alerts from your agent",
    ],
    cta: "Free Automation Assessment",
  },
  {
    t: "Enterprise",
    price: "$1,499+",
    unit: "/month",
    note: "Custom setup",
    d: "Complex operations and specialised digital teams.",
    f: [
      "Human review, built in",
      "Local Gold Coast team",
      "Monthly rule tuning and reports",
      "New workflows as you grow",
    ],
    cta: "Free Automation Assessment",
  },
];

const SECURITY = ["Free first call", "Passive check of your website and domain", "Plain-English report, most important fixes first", "Reviewed by a person before you get it"];

// Dec 2026 menu: Email Protection and Remediation & Retest are sold today; the penetration test is by enquiry.
// Prices confirmed by the owner (Dec 2026), AUD ex GST. Change them only with the owner's OK (AGENTS.md).
const MORE_SECURITY = [
  { t: "Email Protection", price: "$390", note: "Review and fix · or $99/month ongoing", d: "We check SPF, DKIM and DMARC, then show you or your IT person how to fix them.", f: ["A clear yes or no for each record", "The exact change to make", "In writing, before any work starts"], cta: "Check my email", href: "/contact" },
  { t: "Remediation & Retest", price: "$180/hour", note: "Retest of your check: $690", d: "We help you or your developer fix what the check found, then check again.", f: ["Fixes by us or your developer", "A second check of each gap", "A short before-and-after report"], cta: "Get help fixing", href: "/contact" },
  { t: "Penetration Test", price: "By enquiry", note: "Scope agreed in writing first", d: "For web apps with logins, customer accounts or payments. Let's talk first.", f: ["Written authorisation first", "An agreed scope you approve", "Nothing is tested without your OK"], cta: "Ask about a penetration test", href: "/contact" },
];

const INCLUDED = ["Works with the tools you already use", "Read-only first, one click back to manual", "Your data and accounts stay yours", "Local Gold Coast team"];

const FAQ = [
  { q: "How much is a website security check?", a: "$690 per website, ex GST. The first call is free, and nothing starts until you confirm in writing." },
  { q: "Do you do penetration tests?", a: "By enquiry. Tell us about your app first. If a penetration test fits, we agree the scope in writing, and nothing is tested without your written authorisation." },
  { q: "How much is email protection, or a retest?", a: "Email protection is $390 to review and fix your records, or $99 a month if you want us to keep an eye on them. Help fixing is $180 an hour, and a retest of your check is $690. All prices are ex GST." },
  { q: "What does automation cost?", a: "The Free Automation Assessment is free. Monthly plans start at $349, plus a setup fee from $990. Growth is $649, Business is $999, and Enterprise is $1,499+ a month with a custom setup. Prices are in AUD, ex GST where applicable. API usage, phone and SMS are subject to included allowances or additional charges." },
  { q: "Is there a lock-in contract?", a: "Your workflows, your data, your accounts. No black box and no lock-in." },
  { q: "Do I need to change the software I use?", a: "No. We connect to what you already use: your store, warehouse system, accounting, email and chat." },
  { q: "How long until it runs?", a: "A first workflow usually goes from assessment to shadow test in a few weeks, depending on access to your systems." },
  { q: "Will my customers know it's automated?", a: "Messages are written in your tone and approved by you. When a conversation needs a real person, it's handed over with the full history so nobody repeats themselves." },
  { q: "What if the automation gets something wrong?", a: "It is built to stop rather than guess. Anything outside the rules is held for a person, and every decision is logged." },
  { q: "Where does the agent run?", a: "On Cytron's own servers, kept separate from every other client. It connects to your existing accounts with only the access it needs, and every step can be switched back to manual." },
  { q: "Is it only for one type of business?", a: "We focus on e-commerce and fulfilment, and trade businesses. If a task in another business follows the same steps every time, your agent can usually take it over too." },
];

export default function PricingPage() {
  return (
    <div>
      <PageIntro
        eyebrow="Pricing"
        title={<>Clear prices, <Accent>agreed before we start</Accent>.</>}
        lead="Clear security prices, confirmed in writing after a free call. Automation runs on monthly plans."
        actions={<><PrimaryLink href="/contact">Request a security check</PrimaryLink><SecondaryLink href="#automation">Automation plans</SecondaryLink></>}
        aside={<SecurePayment className="max-w-[360px] lg:max-w-[500px]" />}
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
                  <p className="mt-4 text-[44px] font-semibold leading-none tracking-tight">$690<span className="ml-2 text-[15px] font-medium text-white/60">per website</span></p>
                  <p className="mt-4 max-w-sm text-[15.5px] leading-relaxed text-white/70">One fixed price, agreed in writing before any work starts.</p>
                </div>
                <a href="/contact" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0038] transition-colors hover:bg-[#dedcff]">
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
          <div className="mt-5 grid gap-5 md:grid-cols-3">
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

      {/* Automation */}
      <section id="automation" className="scroll-mt-20 bg-white py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead kicker="Automation plans" title="Repetitive work, handled every month." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {PLANS.map((p, i) => {
              const dark = !!p.hot;
              return (
                <Reveal key={p.t} delay={i * 0.06} className="h-full">
                  <article className={`relative flex h-full flex-col rounded-[20px] border p-7 ${dark ? "border-transparent bg-[#5a3fd1] text-white shadow-[0_30px_70px_-30px_rgba(63,55,162,0.7)]" : "border-[#E6E7EE] bg-white"}`}>
                    <div className="flex items-center justify-between">
                      <p className={MONO_LABEL} style={{ color: dark ? "#a5a0ff" : ACCENT }}>{p.t}</p>
                      {dark && <span className="rounded-md bg-white/10 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/80">Recommended</span>}
                    </div>
                    <p className={`mt-5 text-[38px] font-semibold leading-none tracking-tight ${dark ? "text-white" : "text-[#0B0B1A]"}`}>
                      {p.price}<span className={`ml-1 text-[15px] font-medium ${dark ? "text-white/60" : "text-[#6B7280]"}`}>{p.unit}</span>
                    </p>
                    <p className={`mt-2 font-mono text-[12px] ${dark ? "text-white/55" : "text-[#6B7280]"}`}>{p.note}</p>
                    <p className={`mt-5 text-[15px] leading-relaxed ${dark ? "text-white/75" : "text-[#4B5563]"}`}>{p.d}</p>
                    <ul className={`mt-6 flex-1 divide-y text-[14.5px] ${dark ? "divide-white/10 text-white/85" : "divide-[#F0F1F5] text-[#374151]"}`}>
                      {p.f.map((f) => <li key={f} className="py-2.5">{f}</li>)}
                    </ul>
                    <a href="/contact?topic=automation" className={`mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${dark ? "bg-white text-[#0A0038] hover:bg-[#dedcff]" : "border-[2.5px] border-[#e6f8f3] text-[#0B0B1A] hover:bg-[#F5F5FA]"}`}>
                      {p.cta} <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-[#ECEDF2] py-5 text-[14.5px] text-[#374151]">
            <span className={MONO_LABEL} style={{ color: ACCENT }}>Every plan</span>
            {INCLUDED.map((t) => <span key={t}>{t}</span>)}
          </div>
          <p className="mt-4 text-xs text-[#6B7280]">Prices in AUD, ex GST where applicable. API usage, phone and SMS are subject to included allowances or additional charges.</p>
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
        text="Start with a security check. If automation fits too, we'll tell you which plan."
        primary={{ href: "/contact", label: "Request a security check" }}
        secondary={{ href: "/contact?topic=automation", label: "Automation assessment" }}
      />
    </div>
  );
}
