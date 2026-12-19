"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Check, ChevronDown, Mail, PhoneCall, Receipt, ShoppingBag, ShoppingCart, Users, Wrench, X } from "lucide-react";
import { Reveal } from "@/components/marketing/reveal";
import HeroAgent3D, { type AgentNode } from "@/components/marketing/hero-agent-3d";
import { LEGACY_HASHES } from "@/lib/site-routes";
import { TRUST } from "@/lib/trust-config";

/*
 * Clean home (Dec 2026): one message, automation services, with the two niches we
 * know best (e-commerce & fulfilment, trade) as highlights. White background, one
 * accent colour, no photos. Motion is light: a live-run panel in the hero, blocks
 * rising in on scroll, card lift on hover. All of it stops under reduced motion
 * (globals.css, "Clean home"). The previous home stays in home.tsx.
 * Claims reuse what the site already states (pricing, no lock-in, shadow test in a few weeks).
 */

const ACCENT = "#3f37a2";


const BEFORE_AFTER = [
  { before: "Typing order details from one system into another", after: "Captured once, checked, and passed on" },
  { before: "Missed calls while you are on a job", after: "Every call and message answered and logged" },
  { before: "Quotes and invoices sent days late", after: "Sent on time, with polite follow-ups" },
  { before: "Chasing customers for payment", after: "Reminders sent automatically until it is paid" },
  { before: "End-of-day reports built by hand", after: "A plain-English summary in your inbox" },
];

const NICHES = [
  {
    title: "E-commerce & fulfilment",
    text: "For online stores that handle orders, customers and stock every day.",
    items: ["Order and address checks", "Customer updates sent automatically", "Stock alerts before you run out", "Daily sales and order reports"],
    flow: ["Order in", "Checked", "Updated", "Reported"],
    href: "/how-it-works/ecommerce",
    Icon: ShoppingBag,
  },
  {
    title: "Trade services",
    text: "For plumbers, electricians and builders who lose work while on the tools.",
    items: ["Missed calls and messages answered", "Bookings and reminders", "Quotes followed up", "Invoices sent and chased"],
    flow: ["Call in", "Booked", "Quoted", "Paid"],
    href: "/how-it-works/trade",
    Icon: Wrench,
  },
];

const STEPS = [
  { n: "01", title: "Assess", text: "A free call to map where your team loses hours to repetitive work. You get a clear plan and a quote." },
  { n: "02", title: "Build", text: "We connect your existing tools and run the automation in shadow mode, next to your team, before it acts on anything." },
  { n: "03", title: "Run", text: "It goes live on our servers. We monitor it every day, fix what breaks and improve it every month." },
];

const TOOLS = ["Shopify", "WooCommerce", "Starshipit", "Xero", "MYOB", "Google Workspace", "Microsoft 365", "HubSpot"];

const PRINCIPLES = [
  { title: "Watch first, then act", text: "Every automation starts read-only. You see its decisions before it makes any." },
  { title: "A person for anything unusual", text: "Unclear or missing details are held for a person, with the reason written down." },
  { title: "Your data, your accounts", text: "Each client runs separately, with full logs. No black box, no lock-in, and manual is always one switch away." },
];

const FAQ = [
  { q: "Do I need to change the software I use?", a: "No. We connect to what you already use: your store, warehouse system, accounting, email and chat." },
  { q: "How long until it runs?", a: "A first workflow usually goes from assessment to shadow test in a few weeks, depending on access to your systems." },
  { q: "What happens if it gets something wrong?", a: "Anything it is unsure about is held for a person instead of sent. Every action is logged, and you can switch back to manual at any time." },
  { q: "What does it cost?", a: "The assessment is free. Monthly plans start at $349, plus a setup fee from $990. Prices are in AUD, ex GST where applicable." },
];

const btnPrimary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 text-base font-semibold text-white shadow-[0_8px_24px_-10px_rgba(63,55,162,.7)] transition-colors hover:!bg-[#352e8c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f37a2]";
const btnSecondary =
  "inline-flex min-h-12 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-6 text-base font-semibold text-[#111827] transition-colors hover:bg-[#F3F4F6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f37a2]";
const h2 = "text-[30px] font-semibold leading-tight tracking-tight sm:text-[40px]";
const eyebrow = "text-sm font-semibold tracking-[0.06em]";

/** Old one-page links (/#faq, /#audit …) land on the page that now holds that content. */
function LegacyHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const target = LEGACY_HASHES[window.location.hash.slice(1)];
    if (target) router.replace(target);
  }, [router]);
  return null;
}

/*
 * Hero visual (Dec 2026): the Cytron agent, hosted on our servers, at the centre of an
 * ecosystem of the client's tools. Pulses travel along each link (tool -> agent -> tool),
 * an approval node shows a person signing off, and a live log under it cycles through
 * what the agent is doing. SVG + CSS only; everything holds still under reduced motion.
 * Tool names only, no third-party logos.
 */
const NODES = [
  { name: "Shopify", note: "Orders", Icon: ShoppingCart, tint: "#ECFDF5", ink: "#047857", a: -90 },
  { name: "Gmail", note: "Emails", Icon: Mail, tint: "#FEF2F2", ink: "#B91C1C", a: -30 },
  { name: "Xero", note: "Invoices", Icon: Receipt, tint: "#ECFEFF", ink: "#0E7490", a: 30 },
  { name: "Calendar", note: "Bookings", Icon: CalendarDays, tint: "#F5F3FF", ink: "#6D28D9", a: 90 },
  { name: "Phone", note: "Calls", Icon: PhoneCall, tint: "#EFF6FF", ink: "#1D4ED8", a: 150 },
  { name: "HubSpot", note: "Leads", Icon: Users, tint: "#FFF7ED", ink: "#C2410C", a: 210 },
];
const R = 40; // node radius, % of the box

const LOG = [
  "Website enquiry → reply drafted",
  "Invoice #1042 overdue → reminder sent",
  "Missed call → text sent, job booked",
  "Unusual refund request → held for a person",
  "New order → customer updated",
  "Daily summary → sent to your inbox",
];

/** Same tools for the 3D scene (module scope so the scene is not rebuilt on re-render). */
const NODES_3D: AgentNode[] = NODES.map((n) => ({ name: n.name, note: n.note, color: n.ink, angle: n.a }));

/** 2D version of the ecosystem: phones, reduced motion, no WebGL, and while 3D loads. */
function Ecosystem2D() {
  const pts = NODES.map((n) => {
    const r = (n.a * Math.PI) / 180;
    return { ...n, x: 50 + R * Math.cos(r), y: 50 + R * Math.sin(r) };
  });
  return (
      <div className="relative aspect-square w-full">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <radialGradient id="cy-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6366F1" stopOpacity=".28" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="30" fill="url(#cy-core)" className="cytron-core-glow" />
          <circle cx="50" cy="50" r={R} fill="none" stroke="#E0E7FF" strokeWidth=".3" strokeDasharray="1 1.6" className="cytron-orbit" />
          <circle cx="50" cy="50" r="22" fill="none" stroke="#C7D2FE" strokeWidth=".25" strokeDasharray=".6 1.2" className="cytron-orbit-rev" />
          {pts.map((p, i) => (
            <g key={p.name}>
              <line x1="50" y1="50" x2={p.x} y2={p.y} stroke="#C7D2FE" strokeWidth=".4" />
              <line x1={p.x} y1={p.y} x2="50" y2="50" stroke="#3f37a2" strokeWidth=".7" strokeLinecap="round" pathLength={100} strokeDasharray="6 94" className="cytron-pulse-in" style={{ animationDelay: `${i * 0.55}s` }} />
              <line x1="50" y1="50" x2={p.x} y2={p.y} stroke="#10B981" strokeWidth=".7" strokeLinecap="round" pathLength={100} strokeDasharray="6 94" className="cytron-pulse-out" style={{ animationDelay: `${i * 0.55 + 1.6}s` }} />
            </g>
          ))}
        </svg>

        {/* The agent */}
        <div className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5">
          <span className="cytron-agent-ring absolute h-28 w-28 rounded-full border border-[#C7D2FE]" aria-hidden="true" />
          <span className="cytron-agent-ring absolute h-28 w-28 rounded-full border border-[#C7D2FE]" style={{ animationDelay: "1.5s" }} aria-hidden="true" />
          <span className="relative flex h-20 w-20 items-center justify-center rounded-[22px] bg-[#3f37a2] text-white shadow-[0_18px_40px_-12px_rgba(63,55,162,.7)]">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="4" y="7" width="16" height="12" rx="3" /><path d="M12 3v4M9 12h.01M15 12h.01M9.5 16h5" />
            </svg>
          </span>
          <span className="relative rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-center text-[11px] font-semibold leading-tight text-[#111827] shadow-sm">
            Cytron agent<span className="block font-normal text-[#6B7280]">on our servers</span>
          </span>
        </div>

        {/* The client's tools */}
        {pts.map((p, i) => (
          <div key={p.name} className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            <div className="cytron-node flex items-center gap-2 rounded-2xl border border-[#E5E7EB] bg-white py-1.5 pl-1.5 pr-3 shadow-[0_10px_24px_-12px_rgba(17,24,39,.3)]" style={{ animationDelay: `${i * 0.55}s` }}>
              <span className="inline-flex h-7 w-7 flex-none items-center justify-center rounded-xl" style={{ backgroundColor: p.tint, color: p.ink }} aria-hidden="true">
                <p.Icon size={15} strokeWidth={2} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[12px] font-semibold text-[#111827]">{p.name}</span>
                <span className="text-[10.5px] text-[#6B7280]">{p.note}</span>
              </span>
            </div>
          </div>
        ))}

        {/* A person approves what matters */}
        <div className="absolute left-1/2 top-[71%] z-20 -translate-x-1/2">
          <div className="cytron-approve flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-semibold text-[#047857] shadow-sm">
            <Check size={12} strokeWidth={3} aria-hidden="true" />Approved by you
          </div>
        </div>
      </div>
  );
}

/** Hero right column: the 3D agent scene (2D fallback) and the live activity log. */
function HeroEcosystem() {
  return (
    <div className="cytron-rise flex w-full max-w-[520px] flex-col gap-4" style={{ animationDelay: "0.2s" }}>
      <HeroAgent3D
        nodes={NODES_3D}
        fallback={<Ecosystem2D />}
        overlay={
          <>
            <div className="pointer-events-none absolute left-1/2 top-[60%] z-[4] -translate-x-1/2 rounded-full border border-[#E5E7EB] bg-white/90 px-3 py-1 text-center text-[11px] font-semibold leading-tight text-[#111827] shadow-sm backdrop-blur">
              Cytron agent<span className="block font-normal text-[#6B7280]">on our servers</span>
            </div>
            <div className="pointer-events-none absolute bottom-[8%] left-1/2 z-[4] -translate-x-1/2">
              <div className="cytron-approve flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-semibold text-[#047857] shadow-sm">
                <Check size={12} strokeWidth={3} aria-hidden="true" />Approved by you
              </div>
            </div>
          </>
        }
      />

      {/* Live log */}
      <div className="rounded-2xl border border-[#E5E7EB] bg-white/90 p-4 shadow-[0_20px_50px_-28px_rgba(17,24,39,.35)] backdrop-blur">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold">
          <span className="text-[#111827]">Agent activity</span>
          <span className="inline-flex items-center gap-1.5 text-[#047857]"><span className="cytron-pulse h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />Live</span>
        </div>
        <div className="relative h-6 overflow-hidden">
          <ul className="cytron-log text-[13px] text-[#374151]">
            {[...LOG, LOG[0]].map((l, i) => (
              <li key={i} className="flex h-6 items-center gap-2"><Check size={13} className="flex-none" style={{ color: ACCENT }} aria-hidden="true" />{l}</li>
            ))}
          </ul>
        </div>
        <p className="mt-2 text-[11px] text-[#9CA3AF]">Example activity. Your agent follows your own rules.</p>
      </div>
    </div>
  );
}

export default function HomeClean() {
  return (
    <div className="bg-white text-[#111827]">
      <LegacyHashRedirect />

      {/* id="hero": the mobile sticky CTA in SiteNav appears once this scrolls away. */}
      <section id="hero" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="cytron-grid-bg absolute inset-0" />
          <div className="cytron-glow-a absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#E0E7FF] blur-3xl" />
          <div className="cytron-glow-b absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-[#F3E8FF] opacity-70 blur-3xl" />
          {/* Light pulses travelling along grid lines (top values are multiples of the 40px grid). */}
          <span className="cytron-beam-x" style={{ top: 160 }} />
          <span className="cytron-beam-x" style={{ top: 400, animationDelay: "3.5s" }} />
          <span className="cytron-beam-y" style={{ left: "60%", animationDelay: "1.5s" }} />
          <span className="cytron-beam-y" style={{ left: "85%", animationDelay: "5s" }} />
        </div>
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 sm:pb-28 sm:pt-24 lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col items-start gap-6">
            <p className={`cytron-rise ${eyebrow}`} style={{ color: ACCENT }}>AI AUTOMATION · GOLD COAST</p>
            <h1 className="cytron-rise text-[40px] font-bold leading-[1.06] tracking-tight sm:text-[60px]" style={{ animationDelay: "0.08s" }}>
              Repetitive work, made <span style={{ color: ACCENT }}>easier and safer</span>.
            </h1>
            <p className="cytron-rise max-w-xl text-lg leading-relaxed text-[#4B5563] sm:text-xl" style={{ animationDelay: "0.16s" }}>
              Cytron uses AI to take over the tasks your team repeats every day. One agent, hosted on our own servers, runs them across your tools: it checks its own work, logs every step and asks a person before anything important goes out.
            </p>
            <div className="cytron-rise mt-2 flex flex-wrap gap-3" style={{ animationDelay: "0.24s" }}>
              <a href="/contact" className={btnPrimary} style={{ backgroundColor: ACCENT }}>Book a free assessment <span className="cytron-arrow" aria-hidden="true">→</span></a>
              <a href="#how" className={btnSecondary}>How it works</a>
            </div>
            {TRUST.phone && (
              <p className="cytron-rise text-sm text-[#4B5563]" style={{ animationDelay: "0.28s" }}>
                Prefer to talk?{" "}
                <a href={`tel:${TRUST.phoneHref || TRUST.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 font-semibold text-[#111827] underline-offset-4 hover:underline">
                  <PhoneCall size={14} style={{ color: ACCENT }} aria-hidden="true" />Call {TRUST.phone}
                </a>
              </p>
            )}
            <ul className="cytron-rise mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#4B5563]" style={{ animationDelay: "0.32s" }}>
              {["Free assessment", "No lock-in", "Based on the Gold Coast"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check size={16} style={{ color: ACCENT }} aria-hidden="true" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="flex justify-center lg:justify-end"><HeroEcosystem /></div>
        </div>
      </section>

      <section className="border-y border-[#E5E7EB] bg-[#F9FAFB] py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 text-sm font-medium text-[#6B7280]">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5563]">Works with the tools you already use</span>
          {TOOLS.map((t) => <span key={t}>{t}</span>)}
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-24">
        <Reveal className="flex max-w-3xl flex-col gap-4">
          <p className={eyebrow} style={{ color: ACCENT }}>THE PROBLEM</p>
          <h2 className={h2}>The same tasks, every day. Now without the risk.</h2>
          <p className="text-lg leading-relaxed text-[#4B5563]">Repeated tasks take hours every week, and they are where most mistakes happen. Automation makes them faster and checks every step.</p>
        </Reveal>
        <Reveal className="overflow-hidden rounded-3xl border border-[#E5E7EB]">
          <div className="grid grid-cols-2 bg-[#F9FAFB] text-sm font-semibold">
            <span className="px-5 py-4 text-[#6B7280] sm:px-8">Today</span>
            <span className="border-l border-[#E5E7EB] px-5 py-4 sm:px-8" style={{ color: ACCENT }}>With Cytron</span>
          </div>
          <ul>
            {BEFORE_AFTER.map((r) => (
              <li key={r.before} className="grid grid-cols-2 border-t border-[#E5E7EB] text-[15px] sm:text-base">
                <span className="flex items-start gap-3 px-5 py-5 text-[#4B5563] sm:px-8"><X size={18} className="mt-0.5 flex-none text-[#9CA3AF]" aria-hidden="true" />{r.before}</span>
                <span className="flex items-start gap-3 border-l border-[#E5E7EB] px-5 py-5 font-medium sm:px-8"><Check size={18} className="mt-0.5 flex-none" style={{ color: ACCENT }} aria-hidden="true" />{r.after}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section id="solutions" className="scroll-mt-24 bg-[#F9FAFB] py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5">
          <Reveal className="flex max-w-3xl flex-col gap-4">
            <p className={eyebrow} style={{ color: ACCENT }}>WHO WE WORK WITH</p>
            <h2 className={h2}>Two industries we know inside out.</h2>
            <p className="text-lg leading-relaxed text-[#4B5563]">Any business with repetitive admin can use Cytron. These are the two areas where we have built the most.</p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {NICHES.map(({ title, text, items, flow, href, Icon }, idx) => (
              <Reveal key={title} delay={idx * 0.08} className="h-full">
                <a href={href} className="cytron-lift flex h-full flex-col gap-5 rounded-3xl border border-[#E5E7EB] bg-white p-8 sm:p-10">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF2FF]" style={{ color: ACCENT }} aria-hidden="true">
                    <Icon size={24} strokeWidth={1.8} />
                  </span>
                  <h3 className="text-2xl font-semibold">{title}</h3>
                  <p className="text-base leading-relaxed text-[#4B5563]">{text}</p>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    {flow.map((f, i) => (
                      <React.Fragment key={f}>
                        <span className="rounded-full bg-[#F3F4F6] px-3 py-1.5 text-[#374151]">{f}</span>
                        {i < flow.length - 1 && <span className="text-[#9CA3AF]" aria-hidden="true">→</span>}
                      </React.Fragment>
                    ))}
                  </div>
                  <ul className="grid gap-2 text-base text-[#374151] sm:grid-cols-2">
                    {items.map((i) => (
                      <li key={i} className="flex items-start gap-2"><Check size={18} className="mt-0.5 flex-none" style={{ color: ACCENT }} aria-hidden="true" />{i}</li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center pt-2 text-base font-semibold" style={{ color: ACCENT }}>
                    See how it works <span className="cytron-arrow ml-1" aria-hidden="true">→</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-12 px-5 py-24">
        <Reveal className="flex max-w-3xl flex-col gap-4">
          <p className={eyebrow} style={{ color: ACCENT }}>HOW IT WORKS</p>
          <h2 className={h2}>Three steps, live in weeks.</h2>
        </Reveal>
        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-6">
          <span className="absolute left-0 right-0 top-[27px] hidden h-px bg-[#E5E7EB] md:block" aria-hidden="true" />
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.1} className="relative flex flex-col gap-4">
              <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E5E7EB] bg-white text-base font-bold" style={{ color: ACCENT }}>{s.n}</span>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="text-base leading-relaxed text-[#4B5563]">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="bg-[#111827] text-[#F9FAFB]">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-24">
          <Reveal className="flex max-w-3xl flex-col gap-4">
            <p className="text-sm font-semibold tracking-[0.06em] text-[#A5B4FC]">SAFE BY DESIGN</p>
            <h2 className={`${h2} text-white`}>Automation you can trust with real customers.</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className="flex flex-col gap-3 rounded-2xl border border-[#1F2937] bg-[#0B1220] p-7">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#1E1B4B] text-[#C7D2FE]" aria-hidden="true"><Check size={18} /></span>
                <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                <p className="text-base leading-relaxed text-[#D1D5DB]">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="flex flex-col gap-4">
          <p className={eyebrow} style={{ color: ACCENT }}>QUESTIONS</p>
          <h2 className={h2}>Common questions</h2>
          <a href="/pricing" className="inline-flex min-h-11 items-center self-start text-base font-semibold hover:underline" style={{ color: ACCENT }}>
            See pricing <span className="cytron-arrow ml-1" aria-hidden="true">→</span>
          </a>
        </Reveal>
        <Reveal className="flex flex-col">
          {FAQ.map((f) => (
            <details key={f.q} className="group border-t border-[#E5E7EB] py-5 last:border-b">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown size={20} className="flex-none text-[#6B7280] transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 text-base leading-relaxed text-[#4B5563]">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <Reveal className="relative overflow-hidden rounded-[28px] bg-[#3f37a2] p-10 text-white sm:p-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          <div className="relative flex flex-wrap items-center justify-between gap-8">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
              <h2 className="text-[28px] font-semibold leading-tight sm:text-[36px]">Not sure what to automate first?</h2>
              <p className="text-lg leading-relaxed text-[#E0E7FF]">One free call. We map where your team&apos;s hours go and come back with a clear plan, no obligation.</p>
            </div>
            <a href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-base font-semibold text-[#111827] transition-colors hover:bg-[#EEF2FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Book a free assessment <span className="cytron-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
