"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Cookie, FileWarning, FormInput, Globe, Lock, Mail, PhoneCall, ShoppingBag, Users, X } from "lucide-react";
import { Reveal } from "@/components/marketing/reveal";
import HeroSecurity3D from "@/components/marketing/hero-security-3d";
import { LEGACY_HASHES } from "@/lib/site-routes";
import { TRUST } from "@/lib/trust-config";

/*
 * Clean home (Dec 2026): website security checks for small businesses and online stores
 * are the main offer; automation is the second service, further down. White background,
 * one accent colour, no photos. Motion is light and stops under reduced motion
 * (globals.css, "Clean home"). The older home stays in home.tsx.
 *
 * Claims: the check is passive (public pages and DNS only). Do not describe the check as a
 * penetration test (that is a separate, authorised service on /services), and do not add
 * prices, client numbers or certifications that Cytron has not confirmed.
 */

const ACCENT = "#3f37a2";


const FINDINGS: { level: "High" | "Medium" | "Low"; risk: string; fix: string }[] = [
  { level: "High", risk: "Anyone can send email as you", fix: "The record that stops it" },
  { level: "High", risk: "Private files left public", fix: "Exposed files and keys found" },
  { level: "Medium", risk: "Outdated website software", fix: "What to update, in order" },
  { level: "Low", risk: "Privacy policy gaps", fix: "Every gap written down" },
];

const LEVEL_CLS = {
  High: "bg-rose-500/15 text-rose-300 ring-rose-400/30",
  Medium: "bg-amber-400/15 text-amber-200 ring-amber-300/30",
  Low: "bg-white/10 text-white/70 ring-white/20",
} as const;

const NICHES = [
  {
    title: "Online stores",
    text: "For e-commerce businesses that hold names, addresses and orders.",
    items: ["Secure connection on every page", "Cookies and session settings", "Third-party apps and scripts", "Fake order and invoice emails"],
    flow: ["Store", "Checked", "Explained", "Re-checked"],
    href: "/website-security#checks",
    Icon: ShoppingBag,
  },
  {
    title: "Local service businesses",
    text: "For clinics, trades, agencies and offices that take enquiries or bookings online.",
    items: ["Contact and booking forms", "Client login and admin pages", "Email sent in your name", "Privacy policy and consent"],
    flow: ["Website", "Checked", "Explained", "Re-checked"],
    href: "/website-security#checks",
    Icon: Users,
  },
];

const STEPS = [
  { n: "01", title: "You say yes", text: "A free first call. We agree on which website to check and you confirm in writing that you own it. Nothing starts before that." },
  { n: "02", title: "We check", text: "We look at what your website and domain already show the public. We don't log in, guess passwords or change anything." },
  { n: "03", title: "You get a clear plan", text: "A plain-English report: what is fine, what needs fixing and what to do first. Once it is fixed, we can check again." },
];

const TOPICS = ["Secure connection", "Browser protections", "Exposed files", "Cookies & forms", "Email spoofing", "Privacy"];

const PRINCIPLES = [
  { title: "Look, don't touch", text: "The check only reads public pages and domain records. Your website keeps running as normal." },
  { title: "Your customers' data stays put", text: "We don't sign in to your accounts, and we don't need passwords or customer records." },
  { title: "AI helps, a person decides", text: "An AI model on our own server helps read the results. Fixed rules check its answers and a person reviews the report before you get it." },
];

const FAQ = [
  { q: "Is this a penetration test?", a: "No. The security check is passive: it only looks at what your website shows the public. If you need active testing, we also run an authorized penetration test, under a separate written agreement and an agreed scope." },
  { q: "Can the check break my website?", a: "It is designed not to. We make a small number of normal page requests, slowly, and stop if your website asks us to." },
  { q: "Do you need my passwords?", a: "No. Please don't send them. We only need your website address and your written permission." },
  { q: "Does a good result mean my website is 100% secure?", a: "No honest check can promise that. It shows the problems visible from the outside on the day we look. It doesn't cover what sits behind your login." },
  { q: "What does it cost?", a: "The first call is free. We then give you a fixed price in writing, based on your website, before any work starts." },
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
 * Hero visual (Dec 2026): the client's website at the centre, with the areas we check
 * around it, and an example list of findings below. SVG + CSS only in 2D; everything
 * holds still under reduced motion.
 */
const NODES = [
  { name: "HTTPS", note: "Connection", Icon: Lock, tint: "#ECFDF5", ink: "#047857", a: -90 },
  { name: "Email", note: "Spoofing", Icon: Mail, tint: "#FEF2F2", ink: "#B91C1C", a: -30 },
  { name: "Forms", note: "Data", Icon: FormInput, tint: "#ECFEFF", ink: "#0E7490", a: 30 },
  { name: "Cookies", note: "Sessions", Icon: Cookie, tint: "#F5F3FF", ink: "#6D28D9", a: 90 },
  { name: "Domain", note: "DNS", Icon: Globe, tint: "#EFF6FF", ink: "#1D4ED8", a: 150 },
  { name: "Files", note: "Exposed", Icon: FileWarning, tint: "#FFF7ED", ink: "#C2410C", a: 210 },
];
const R = 40; // node radius, % of the box

/** Example results. Same six areas, in the same order, as the points in the 3D scene. */
const LOG = [
  { name: "HTTPS", text: "Secure connection → protected", ok: true },
  { name: "Email", text: "Email spoofing → needs fixing", ok: false },
  { name: "Files", text: "Private files → not exposed", ok: true },
  { name: "Cookies", text: "Cookie settings → need fixing", ok: false },
  { name: "Forms", text: "Contact form → sent securely", ok: true },
  { name: "Domain", text: "Domain records → protected", ok: true },
];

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

        {/* The website */}
        <div className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5">
          <span className="cytron-agent-ring absolute h-28 w-28 rounded-full border border-[#C7D2FE]" aria-hidden="true" />
          <span className="cytron-agent-ring absolute h-28 w-28 rounded-full border border-[#C7D2FE]" style={{ animationDelay: "1.5s" }} aria-hidden="true" />
          <span className="relative flex h-20 w-20 items-center justify-center rounded-[22px] bg-[#3f37a2] text-white shadow-[0_18px_40px_-12px_rgba(63,55,162,.7)]">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3l7 3v5c0 4.6-3 8-7 10-4-2-7-5.4-7-10V6l7-3z" /><path d="M9 12l2 2 4-4" />
            </svg>
          </span>
          <span className="relative rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-center text-[11px] font-semibold leading-tight text-[#111827] shadow-sm">
            Your website<span className="block font-normal text-[#6B7280]">checked from outside</span>
          </span>
        </div>

        {/* What we check */}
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

        {/* Nothing is changed */}
        <div className="absolute left-1/2 top-[71%] z-20 -translate-x-1/2">
          <div className="cytron-approve flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-semibold text-[#047857] shadow-sm">
            <Check size={12} strokeWidth={3} aria-hidden="true" />Nothing changed
          </div>
        </div>
      </div>
  );
}

/** Hero right column: the 3D scene (2D fallback) and the example findings, which follow it. */
function HeroEcosystem() {
  // null until the 3D scene reports a result; until then the list scrolls on its own (CSS).
  const [result, setResult] = useState<number | null>(null);
  return (
    <div className="cytron-rise flex w-full max-w-[520px] flex-col gap-4" style={{ animationDelay: "0.2s" }}>
      <HeroSecurity3D nodes={LOG} fallback={<Ecosystem2D />} onResult={setResult} />

      {/* Example findings */}
      <div className="rounded-2xl border border-[#E5E7EB] bg-white/90 p-4 shadow-[0_20px_50px_-28px_rgba(17,24,39,.35)] backdrop-blur">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold">
          <span className="text-[#111827]">Security check</span>
          <span className="text-[#6B7280]">Example</span>
        </div>
        <div className="relative h-6 overflow-hidden">
          <ul
            className={`text-[13px] text-[#374151] ${result === null ? "cytron-log" : "transition-transform duration-500 ease-out"}`}
            style={result === null ? undefined : { transform: `translateY(-${result * 1.5}rem)` }}
          >
            {[...LOG, LOG[0]].map((l, i) => (
              <li key={i} className="flex h-6 items-center gap-2">{l.ok ? <Check size={13} className="flex-none text-[#047857]" aria-hidden="true" /> : <X size={13} className="flex-none text-[#B91C1C]" aria-hidden="true" />}{l.text}</li>
            ))}
          </ul>
        </div>
        <p className="mt-2 text-[11px] text-[#9CA3AF]">Example only, not a real client.</p>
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
            <h1 className="cytron-rise text-[40px] font-bold leading-[1.06] tracking-tight sm:text-[60px]" style={{ animationDelay: "0.08s" }}>
              Find the gaps in your website <span style={{ color: ACCENT }}>before attackers do</span>.
            </h1>
            <p className="cytron-rise max-w-xl text-lg leading-relaxed text-[#4B5563] sm:text-xl" style={{ animationDelay: "0.16s" }}>
              Cytron checks how well your website protects your business and your customers&apos; data. You get a plain-English report with what is fine, what needs fixing and what to do first.
            </p>
            <div className="cytron-rise mt-2 flex flex-wrap gap-3" style={{ animationDelay: "0.24s" }}>
              <a href="/contact" className={btnPrimary} style={{ backgroundColor: ACCENT }}>Request a security check <span className="cytron-arrow" aria-hidden="true">→</span></a>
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
              {["Only with your permission", "Nothing on your site is changed", "Based on the Gold Coast"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check size={16} style={{ color: ACCENT }} aria-hidden="true" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="flex justify-center lg:justify-end"><HeroEcosystem /></div>
        </div>
      </section>

      <section className="border-y border-[#E5E7EB] bg-[#F9FAFB] py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 text-sm font-medium text-[#6B7280]">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4B5563]">What we check</span>
          {TOPICS.map((t) => <span key={t}>{t}</span>)}
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-24">
        <Reveal className="flex max-w-3xl flex-col gap-4">
          <p className={eyebrow} style={{ color: ACCENT }}>THE PROBLEM</p>
          <h2 className={h2}>Most gaps stay hidden until someone uses them.</h2>
          <p className="text-lg leading-relaxed text-[#4B5563]">A website can look perfect and still leave the door open. Common gaps, and what a check tells you.</p>
        </Reveal>
        <Reveal className="overflow-hidden rounded-[24px] bg-[#08081a] text-white shadow-[0_40px_90px_-40px_rgba(63,55,162,0.6)]">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5 sm:px-8">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" aria-hidden="true" />
            <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">Example findings · yourbusiness.com.au</span>
          </div>
          <div className="hidden grid-cols-[110px_1fr_1fr] gap-6 px-8 pb-2 pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/40 md:grid">
            <span>Severity</span><span>Without a check</span><span>What you get</span>
          </div>
          <ul>
            {FINDINGS.map((f) => (
              <li key={f.risk} className="grid gap-2 border-t border-white/[0.07] px-5 py-5 first:border-t-0 sm:px-8 md:grid-cols-[110px_1fr_1fr] md:items-center md:gap-6 md:first:border-t">
                <span className={`w-fit rounded-md px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ring-1 ring-inset ${LEVEL_CLS[f.level]}`}>{f.level}</span>
                <span className="text-[17px] font-semibold text-white">{f.risk}</span>
                <span className="flex items-center gap-2 text-[15px] text-white/70"><span className="text-[#a5a0ff]" aria-hidden="true">→</span>{f.fix}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-4 border-t border-white/10 bg-white/[0.03] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <span className="text-[15px] text-white/70">Plain English, most important fix first.</span>
            <a href="/contact" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0038] transition-colors hover:bg-[#dedcff]">Check my website <span className="cytron-arrow" aria-hidden="true">→</span></a>
          </div>
        </Reveal>
      </section>

      <section id="solutions" className="scroll-mt-24 bg-[#F9FAFB] py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5">
          <Reveal className="flex max-w-3xl flex-col gap-4">
            <p className={eyebrow} style={{ color: ACCENT }}>WHO IT IS FOR</p>
            <h2 className={h2}>Small businesses with real customers to protect.</h2>
            <p className="text-lg leading-relaxed text-[#4B5563]">You don&apos;t need an IT team. If your website takes orders, bookings or enquiries, it handles personal information.</p>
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
                    See what we check <span className="cytron-arrow ml-1" aria-hidden="true">→</span>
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
          <h2 className={h2}>Three steps. No technical knowledge needed.</h2>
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
            <h2 className={`${h2} text-white`}>A security check that is safe for your website.</h2>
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

      <section className="mx-auto max-w-6xl px-5 pt-24">
        <Reveal className="flex flex-wrap items-center justify-between gap-8 rounded-3xl border border-[#E5E7EB] bg-[#F9FAFB] p-8 sm:p-10">
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
            <p className={eyebrow} style={{ color: ACCENT }}>ALSO FROM CYTRON</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-[28px]">Automation for repetitive work</h2>
            <p className="text-base leading-relaxed text-[#4B5563]">Orders, missed calls, quotes and invoices, handled across the tools you already use, with a person approving anything important.</p>
          </div>
          <a href="/services" className={btnSecondary}>See automation services</a>
        </Reveal>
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
              <h2 className="text-[28px] font-semibold leading-tight sm:text-[36px]">Not sure how safe your website is?</h2>
              <p className="text-lg leading-relaxed text-[#E0E7FF]">Start with a free call. Tell us your website address and we&apos;ll explain what we would check, with no obligation.</p>
            </div>
            <a href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-base font-semibold text-[#111827] transition-colors hover:bg-[#EEF2FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Request a security check <span className="cytron-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
