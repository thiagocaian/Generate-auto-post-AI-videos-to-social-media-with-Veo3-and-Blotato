"use client";

import React from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { Check, ChevronRight } from "lucide-react";
import { Accent, Eyebrow, Heading } from "@/components/site";
import { CtaBand, PageIntro, PrimaryLink, SecondaryLink } from "@/components/marketing/page-kit";
import { Reveal } from "@/components/marketing/reveal";
import { LiquidGlass } from "@/components/marketing/glass";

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

const INCLUDED = ["Works with the tools you already use", "Read-only first, one click back to manual", "Your data and accounts stay yours", "Local Gold Coast team"];

const FAQ = [
  { q: "How much is a website security check?", a: "The first call is free. We then give you a fixed price in writing, based on your website, before any work starts." },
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
  const reduced = useReducedMotionSafe();
  return (
    <div>
      <PageIntro
        eyebrow="Pricing"
        title={<>Clear prices, <Accent>agreed before we start</Accent>.</>}
        lead="Website security checks are quoted at a fixed price after a free first call. Automation runs on the monthly plans below."
        actions={<><PrimaryLink href="/contact">Request a security check</PrimaryLink><SecondaryLink href="#automation">Automation plans</SecondaryLink></>}
      />

      <section className="cytron-on-dark pt-16 sm:pt-20">
        <Reveal className="mx-auto max-w-6xl px-5">
          <LiquidGlass reduced={reduced} lite className="ring-2 ring-[#3f37a2]" panelClassName="p-7 sm:p-9" sheenDelay="0.6s">
            <div className="flex flex-wrap items-center justify-between gap-8">
              <div className="min-w-0 flex-[1_1_420px]">
                <h2 className="text-xl font-semibold text-[#111827]">Website security check</h2>
                <p className="mt-2 text-[34px] font-semibold tracking-tight text-[#111827]">Fixed quote</p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4B5563]">The price depends on your website. You see it in writing before any work starts.</p>
              </div>
              <ul className="min-w-0 flex-[1_1_320px] space-y-2.5 text-[15px] text-[#374151]">
                {SECURITY.map((f) => <li key={f} className="flex gap-2.5"><Check size={17} className="mt-0.5 shrink-0 text-emerald-700" />{f}</li>)}
              </ul>
              <PrimaryLink href="/contact">Request a security check</PrimaryLink>
            </div>
          </LiquidGlass>
        </Reveal>
      </section>

      <section id="automation" className="cytron-on-dark scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-10">
            <Eyebrow>Automation plans</Eyebrow>
            <Heading>Repetitive work, handled every month.</Heading>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {PLANS.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.07} className="h-full">
              <LiquidGlass
                reduced={reduced}
                lite
                fill
                className={p.hot ? "ring-2 ring-[#3f37a2]" : ""}
                panelClassName="p-7"
                sheenDelay={`${i * 0.9 + 0.6}s`}
              >
                <div className="relative flex h-full flex-col">
                  <div className="flex min-h-[26px] items-center justify-between">
                    {p.hot ? (
                      <p className="rounded-full bg-[#efedfb] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#3f37a2]">Recommended</p>
                    ) : (
                      <span aria-hidden className="h-[26px]" />
                    )}
                  </div>
                  <h2 className="mt-4 text-xl font-semibold text-[#111827]">{p.t}</h2>
                  <p className="mt-2 text-[34px] font-semibold tracking-tight text-[#111827]">
                    {p.price}
                    {p.unit && <span className="text-base font-medium text-[#4B5563]">{p.unit}</span>}
                  </p>
                  {"note" in p && p.note && <p className="mt-1 text-sm font-medium text-[#4B5563]">{p.note}</p>}
                  <p className="mt-3 text-[15px] leading-relaxed text-[#4B5563]">{p.d}</p>
                  <ul className="mt-6 flex-1 space-y-2.5 text-[15px] text-[#374151]">
                    {p.f.map((f) => <li key={f} className="flex gap-2.5"><Check size={17} className="mt-0.5 shrink-0 text-emerald-700" />{f}</li>)}
                  </ul>
                  <a href="/contact?topic=automation" className={`mt-8 inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${p.hot ? "bg-[#3f37a2] text-white hover:bg-[#352e8c]" : "border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F5F7FF]"}`}>
                    {p.cta} <ChevronRight size={16} />
                  </a>
                </div>
              </LiquidGlass>
              </Reveal>
            ))}
          </div>
          <LiquidGlass reduced={reduced} lite className="mt-8" panelClassName="px-6 py-5" sheenDelay="4s">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[14.5px] text-[#374151]">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5563]">Every plan</span>
              {INCLUDED.map((t) => <span key={t} className="flex items-center gap-2"><Check size={16} className="text-emerald-700" />{t}</span>)}
            </div>
          </LiquidGlass>
          <p className="mt-4 text-center text-xs text-[#4B5563]">Prices in AUD, ex GST where applicable. API usage, phone and SMS are subject to included allowances or additional charges.</p>
        </div>
      </section>

      <section id="faq" className="cytron-on-dark scroll-mt-20 py-20 sm:py-24">
        <Reveal className="mx-auto max-w-3xl px-5">
          <Eyebrow>FAQ</Eyebrow>
          <Heading>Questions we hear a lot.</Heading>
          <LiquidGlass reduced={reduced} tall className="mt-10" panelClassName="px-6" sheenDelay="1.5s">
            <div className="divide-y divide-slate-900/[0.08]">
                {FAQ.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-[#111827]">
                      {f.q}<ChevronRight size={18} className="shrink-0 text-slate-400 transition group-open:rotate-90" />
                    </summary>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#4B5563]">{f.a}</p>
                  </details>
                ))}
            </div>
          </LiquidGlass>
        </Reveal>
      </section>

      <CtaBand title="Not sure which plan fits?" text="It starts with the Free Automation Assessment. We'll recommend the right plan for your business." />
    </div>
  );
}
