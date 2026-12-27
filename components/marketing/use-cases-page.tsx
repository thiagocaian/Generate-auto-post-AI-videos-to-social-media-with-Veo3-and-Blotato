"use client";

import React from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { Briefcase, Check, ChevronRight, ClipboardList, Package, PhoneCall, Receipt, Truck } from "lucide-react";
import { Accent, Eyebrow, Heading } from "@/components/site";
import StatsSection from "@/components/marketing/stats";
import WeekTimeline from "@/components/marketing/week-timeline";
import { CtaBand, PageIntro, PrimaryLink, SecondaryLink } from "@/components/marketing/page-kit";
import { Reveal } from "@/components/marketing/reveal";
import { LiquidGlass } from "@/components/marketing/glass";
const CASES: {
  id: string;
  niche: "E-commerce" | "Trade";
  icon: typeof Package;
  t: string;
  lead: string;
  before: string[];
  after: string[];
  week: [string, string][];
  tools: string;
  more: null | { href: string; label: string };
}[] = [
  {
    id: "orders",
    niche: "E-commerce",
    icon: ClipboardList,
    t: "Order checks",
    lead: "Every online order is checked before anyone starts picking.",
    before: ["Orders keyed in by hand", "Bad addresses found at the packing bench", "The store and accounts sitting in different inboxes"],
    after: ["Each order read and checked as it arrives", "Unclear orders held, with the reason written down", "A clean order passed on to pick"],
    week: [["Read on arrival", "Each"], ["Unclear orders", "Held"], ["Duplicates", "Caught"], ["Retyping", "None"]],
    tools: "Shopify · WooCommerce · Email",
    more: { href: "/how-it-works/ecommerce", label: "E-commerce in detail" },
  },
  {
    id: "stock",
    niche: "E-commerce",
    icon: Package,
    t: "Stock alerts",
    lead: "You hear about low stock before a product sells out.",
    before: ["Stock counted in a spreadsheet", "Reorders raised after a product sells out", "The office and the floor working from different lists"],
    after: ["Levels checked against your reorder point", "An alert before the shelf is empty", "One list for the office and the floor"],
    week: [["Checked before the shift", "Daily"], ["Low lines", "Flagged"], ["Recounts", "Held"], ["Office retype", "None"]],
    tools: "Shopify · Xero · Spreadsheets",
    more: null,
  },
  {
    id: "updates",
    niche: "E-commerce",
    icon: Truck,
    t: "Customer updates & reports",
    lead: "Customers hear from you without being chased, and you get a daily summary.",
    before: ["Customers asking where their order is", "Updates sent one by one", "End-of-day numbers pulled together by hand"],
    after: ["Status updates sent automatically", "Exceptions held for a person", "A daily sales and order report in your inbox"],
    week: [["Updates", "Sent"], ["Exceptions", "Held"], ["Report", "Daily"], ["Manual chase", "None"]],
    tools: "Shopify · Starshipit · Email",
    more: null,
  },
  {
    id: "calls",
    niche: "Trade",
    icon: PhoneCall,
    t: "Missed calls & bookings",
    lead: "When you are on the tools, every caller still gets an answer.",
    before: ["Calls missed while on a job", "Call-backs at night", "Jobs lost to whoever answered first"],
    after: ["A text goes back straight away with a link to book", "Job details captured up front", "The booking lands in your calendar"],
    week: [["Missed calls", "Answered"], ["Bookings", "In calendar"], ["Details", "Captured"], ["Phone tag", "None"]],
    tools: "Phone · SMS · Google Calendar",
    more: { href: "/how-it-works/trade", label: "Trade in detail" },
  },
  {
    id: "quotes",
    niche: "Trade",
    icon: Briefcase,
    t: "Quotes & follow-up",
    lead: "Quotes go out quickly and are followed up without you remembering to.",
    before: ["Quotes written in the evening", "Follow-up left to whoever remembers", "Discount requests answered on the spot"],
    after: ["A friendly follow-up sent in your tone", "Discount requests held for you", "Every quote tracked until it is won or closed"],
    week: [["Quotes", "Followed up"], ["Discounts", "Held"], ["Status", "Tracked"], ["Forgotten quotes", "None"]],
    tools: "Email · HubSpot · SMS",
    more: null,
  },
  {
    id: "invoices",
    niche: "Trade",
    icon: Receipt,
    t: "Invoices & payments",
    lead: "The invoice goes out when the job is done, and reminders go out until it is paid.",
    before: ["Invoices raised at the end of the week", "Chasing customers for payment", "Accounts updated by hand"],
    after: ["Invoice sent when the job is marked done", "Pay-by-link and polite reminders", "Synced to your accounts"],
    week: [["Invoices", "Sent"], ["Reminders", "Automatic"], ["Accounts", "Synced"], ["End-of-week pile", "None"]],
    tools: "Xero · MYOB · SMS",
    more: null,
  },
];

export default function UseCasesPage() {
  const reduced = useReducedMotionSafe();
  return (
    <div>
      <PageIntro
        eyebrow="Use cases"
        title={<>What the agent handles, <Accent>day to day</Accent>.</>}
        lead="Real examples of the repetitive work your Cytron agent takes over in an online store or a trade business. It checks its own work and asks a person before anything important goes out."
        actions={<><PrimaryLink href="/contact?topic=automation">Free Automation Assessment</PrimaryLink><SecondaryLink href="/services">All services</SecondaryLink></>}
      />

      <nav aria-label="Office tasks" className="cytron-on-dark border-b border-[#E5E7EB]">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 py-3 text-[13px]">
          {CASES.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#E5E7EB] px-3 py-1.5 font-medium text-[#374151] transition-colors hover:border-slate-300 hover:text-[#111827]">
              <c.icon size={14} />{c.t}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-6xl space-y-6 px-5 py-16 sm:py-20">
        {CASES.map((c, i) => (
          <Reveal as="section" key={c.id} id={c.id} className="scroll-mt-24">
            <LiquidGlass reduced={reduced} lite maxTilt={1.5} sheenDelay={`${i * 1.1 + 0.6}s`}>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-900/[0.07] p-6 sm:p-8">
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] text-[#374151]"><c.icon size={20} /></span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#3f37a2]">{c.niche}</p>
                    <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-[#111827] sm:text-[26px]">{c.t}</h2>
                    <p className="mt-1 text-[15.5px] text-[#4B5563]">{c.lead}</p>
                  </div>
                </div>
                <p className="text-xs font-medium text-[#4B5563]">{c.tools}</p>
              </div>
              <div className="grid gap-px bg-slate-900/[0.07] lg:grid-cols-[1fr_1fr_1.1fr]">
                <div className="bg-[#F9FAFB] p-6 sm:p-8">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5563]">Today</p>
                  <ul className="space-y-3 text-[15px] text-[#4B5563]">
                    {c.before.map((b) => <li key={b} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />{b}</li>)}
                  </ul>
                </div>
                <div className="bg-[#F9FAFB] p-6 sm:p-8">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#3f37a2]">With Cytron</p>
                  <ul className="space-y-3 text-[15px] text-[#111827]">
                    {c.after.map((a) => <li key={a} className="flex gap-3"><Check size={17} className="mt-0.5 shrink-0 text-emerald-700" />{a}</li>)}
                  </ul>
                </div>
                <div className="bg-[#F3F4F6] p-6 sm:p-8">
                  <div className="mb-4 flex items-baseline justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5563]">A typical week</p>
                    <p className="text-xs font-semibold text-[#374151]">Illustrative example</p>
                  </div>
                  <dl className="grid grid-cols-2 gap-3">
                    {c.week.map(([k, v]) => (
                      <div key={k} className="rounded-lg border border-[#E5E7EB] bg-white p-3.5">
                        <dd className="text-2xl font-semibold tabular-nums tracking-tight text-[#111827]">{v}</dd>
                        <dt className="mt-0.5 text-[12px] leading-snug text-[#4B5563]">{k}</dt>
                      </div>
                    ))}
                  </dl>
                  {c.more && (
                    <a href={c.more.href} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#3f37a2] hover:text-[#352e8c]">{c.more.label} <ChevronRight size={15} /></a>
                  )}
                </div>
              </div>
            </LiquidGlass>
          </Reveal>
        ))}
        <p className="text-xs text-[#4B5563]">Examples of the work, not client results. Every operation gets its own rules, tone and tools.</p>
      </div>

      <StatsSection />

      <section id="week" className="cytron-on-dark scroll-mt-20 py-20 sm:py-24">
        <Reveal className="mx-auto max-w-3xl px-5">
          <Eyebrow>A week with Cytron</Eyebrow>
          <Heading>The same week, <Accent>without the admin</Accent>.</Heading>
          <WeekTimeline />
          <p className="mt-6 text-sm font-medium text-[#4B5563]">Illustrative example. Every business gets its own rules, tone and tools.</p>
        </Reveal>
      </section>

      <section className="cytron-on-dark pt-16">
        <div className="mx-auto max-w-6xl px-5">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5563]">Office tasks</p>
          <div className="flex flex-wrap gap-2.5">
            {CASES.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="rounded-md border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#374151] transition-colors hover:border-slate-300 hover:text-[#111827]">{c.t}</a>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Running an online store or a trade business?" text="If a task follows the same steps every time, your agent can usually take it over. The Free Automation Assessment will tell you which ones." />
    </div>
  );
}
