"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Accent } from "@/components/site";
import { CtaBand, MONO_LABEL, PageIntro, PrimaryLink, RuleList, SecondaryLink, SectionHead, StepRow } from "@/components/marketing/page-kit";
import { LaptopShield } from "@/components/marketing/flat-illustrations";
import { Reveal } from "@/components/marketing/reveal";

/*
 * Security services (Dec 2026). Layout follows established security sites (Vanta, Wiz,
 * Detectify): a dark hero with a product visual, then a bento of four large cards where
 * the product preview carries the message and the text is a title plus one line.
 * No chip lists, no icon tiles, one accent colour; status colours only inside previews.
 *
 * Services Cytron sells (confirmed by the owner, Dec 2026): the passive Website Security
 * Check, the Authorized Web Application Penetration Test and Remediation & Retest, plus
 * email protection and monitoring as add-ons. Automation gets one line at the end.
 *
 * Claims: the check is passive (public pages and DNS only); the pentest is active and
 * only runs with written authorisation and an agreed scope. Do not add prices, client
 * numbers, past engagements, response times or certifications that Cytron has not
 * confirmed. The terminal and previews are labelled as examples.
 */

const ACCENT = "#3f37a2";
const MONO = MONO_LABEL;

/* ---------------- bento previews ---------------- */

const DOT: Record<"ok" | "warn" | "bad", string> = { ok: "bg-emerald-500", warn: "bg-amber-400", bad: "bg-rose-500" };

function PreviewFrame({ children }: { children: React.ReactNode }) {
  return <div className="w-full max-w-[340px] rounded-xl border-[2.5px] border-[#e6f8f3] bg-white p-4 shadow-[0_12px_32px_-18px_rgba(17,24,39,0.25)]">{children}</div>;
}

function AssessPreview() {
  const rows: [string, keyof typeof DOT][] = [["Secure connection", "ok"], ["Browser protections", "warn"], ["Exposed files", "ok"], ["Email in your name", "bad"]];
  return (
    <PreviewFrame>
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-[13px] font-semibold text-[#111827]">Report</span>
        <span className="font-mono text-[11px] text-[#6B7280]">4 of 6 protected</span>
      </div>
      <ul className="divide-y divide-[#F0F1F5]">
        {rows.map(([t, s]) => (
          <li key={t} className="flex items-center justify-between py-2 text-[12.5px] text-[#374151]">
            {t}<span className={`h-2 w-2 rounded-full ${DOT[s]}`} aria-hidden="true" />
          </li>
        ))}
      </ul>
    </PreviewFrame>
  );
}

function EmailPreview() {
  return (
    <PreviewFrame>
      <div className="space-y-1.5 font-mono text-[11.5px]">
        {[["SPF", "v=spf1 include:… -all"], ["DKIM", "selector1 · signed"], ["DMARC", "v=DMARC1; p=reject"]].map(([k, v]) => (
          <div key={k} className="flex items-center gap-3 rounded-md bg-[#F7F7FB] px-2.5 py-2">
            <span className="w-12 font-semibold text-[#111827]">{k}</span>
            <span className="truncate text-[#4B5563]">{v}</span>
            <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
          </div>
        ))}
      </div>
      <p className="mt-3 text-[12px] font-medium text-[#111827]">Fake invoice from “accounts@…” <span className="text-rose-600">rejected</span></p>
    </PreviewFrame>
  );
}

function MonitorPreview() {
  const pts = [12, 14, 13, 15, 14, 16, 15, 15, 9, 15, 16, 16];
  const max = 18;
  const path = pts.map((v, i) => `${i === 0 ? "M" : "L"}${(i / (pts.length - 1)) * 300},${60 - (v / max) * 56}`).join(" ");
  return (
    <PreviewFrame>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-[13px] font-semibold text-[#111827]">Watching</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-700"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />live</span>
      </div>
      <svg viewBox="0 0 300 64" className="h-16 w-full" aria-hidden="true">
        <path d={path} fill="none" stroke={ACCENT} strokeWidth="2" strokeLinejoin="round" />
        <circle cx={(8 / 11) * 300} cy={60 - (9 / max) * 56} r="4" fill="#F43F5E" />
      </svg>
      <p className="mt-2 text-[12px] text-[#374151]"><span className="font-semibold text-[#111827]">Alert:</span> new file visible to the public</p>
    </PreviewFrame>
  );
}

const SEV: Record<"High" | "Med" | "Low", string> = {
  High: "bg-rose-50 text-rose-700 ring-rose-200",
  Med: "bg-amber-50 text-amber-800 ring-amber-200",
  Low: "bg-slate-100 text-slate-600 ring-slate-200",
};

function PentestPreview() {
  const rows: ["High" | "Med" | "Low", string, string][] = [
    ["High", "View other users' orders", "A01"],
    ["Med", "Session never ends", "A07"],
    ["Low", "Error pages leak details", "A05"],
  ];
  return (
    <PreviewFrame>
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-[13px] font-semibold text-[#111827]">Findings</span>
        <span className="font-mono text-[11px] text-[#6B7280]">authorised · in scope</span>
      </div>
      <ul className="divide-y divide-[#F0F1F5]">
        {rows.map(([sev, t, ref]) => (
          <li key={t} className="flex items-center gap-2.5 py-2">
            <span className={`w-11 shrink-0 rounded px-1.5 py-0.5 text-center font-mono text-[10px] font-semibold uppercase ring-1 ring-inset ${SEV[sev]}`}>{sev}</span>
            <span className="truncate text-[12.5px] text-[#374151]">{t}</span>
            <span className="ml-auto font-mono text-[10.5px] text-[#9CA3AF]">{ref}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[11.5px] text-[#6B7280]">Evidence and a fix for every finding</p>
    </PreviewFrame>
  );
}

function RetestPreview() {
  const rows: [string, boolean][] = [["Orders exposed", true], ["Email in your name", true], ["Session never ends", false]];
  return (
    <PreviewFrame>
      <div className="mb-2 grid grid-cols-[1fr_56px_56px] gap-2 font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
        <span>Finding</span><span className="text-center">Fixed</span><span className="text-center">Retest</span>
      </div>
      <ul className="divide-y divide-[#F0F1F5]">
        {rows.map(([t, done]) => (
          <li key={t} className="grid grid-cols-[1fr_56px_56px] items-center gap-2 py-2 text-[12.5px] text-[#374151]">
            <span className="truncate">{t}</span>
            <span className="text-center">{done ? <span className="text-emerald-600">✓</span> : <span className="text-[#9CA3AF]">…</span>}</span>
            <span className="text-center">{done ? <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">PASS</span> : <span className="font-mono text-[10px] text-[#9CA3AF]">next</span>}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-[#EEF0F4]"><div className="h-full w-2/3" style={{ backgroundColor: ACCENT }} /></div>
    </PreviewFrame>
  );
}

const SERVICES = [
  { id: "check", tag: "01 · Assess", t: "Website Security Check", d: "A passive look at what your site shows the internet. No attack, no login.", href: "/website-security", link: "What we check", ui: <AssessPreview /> },
  { id: "pentest", tag: "02 · Test", t: "Authorized Penetration Test", d: "We test your web app like a real attacker would, only with your written OK.", href: "/contact", link: "Scope a pentest", ui: <PentestPreview /> },
  { id: "retest", tag: "03 · Fix", t: "Remediation & Retest", d: "We help you fix every finding, then test again to prove it's closed.", href: "/contact", link: "Get help fixing", ui: <RetestPreview /> },
];

const ADDONS = [
  { id: "email", tag: "Add-on · Email", t: "Email protection", d: "Stop scammers sending fake invoices in your name.", ui: <EmailPreview /> },
  { id: "monitoring", tag: "Add-on · Watch", t: "Ongoing monitoring", d: "We keep watching and tell you when something changes.", ui: <MonitorPreview /> },
];

const PENTEST_SCOPE = ["OWASP Top 10 and WSTG", "Login and sessions", "Access control (IDOR, roles)", "APIs", "File uploads", "Business logic"];

const STEPS = [
  { t: "You say yes", d: "Written permission and scope." },
  { t: "We test", d: "Passive check or full pentest." },
  { t: "You fix", d: "Clear plan, top fix first." },
  { t: "We retest", d: "Proof that each fix works." },
];

const PRINCIPLES = [
  { t: "Permission first", d: "Nothing starts without your written OK." },
  { t: "Agreed scope", d: "We only test what you approve. No destructive tests." },
  { t: "Human reviewed", d: "A person checks every report." },
  { t: "Honest limits", d: "Unknown is marked unknown, not safe." },
];

export default function ServicesPage() {
  return (
    <div>
      <PageIntro
        eyebrow="Security services"
        title={<>Find the gaps.<br />Close them.<br /><Accent>Keep them closed.</Accent></>}
        lead="Website security for small businesses on the Gold Coast, explained in plain English."
        actions={<><PrimaryLink href="/contact">Request a security check</PrimaryLink><SecondaryLink href="#services">See services</SecondaryLink></>}
        aside={<LaptopShield className="max-w-[360px] lg:max-w-[500px]" />}
      />

      {/* Bento */}
      <section id="services" className="scroll-mt-20 bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead kicker="What we do" title="Find it. Test it. Fix it. Prove it." />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.06} className="h-full">
                <article id={s.id} className="group flex h-full scroll-mt-24 flex-col overflow-hidden rounded-[20px] border-[2.5px] border-[#e6f8f3] bg-white transition-colors hover:border-[#00e0b4]">
                  <div className="flex h-64 items-center justify-center bg-[#F5F5FA] px-5 transition-colors group-hover:bg-[#F1F0FB]">{s.ui}</div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className={MONO} style={{ color: ACCENT }}>{s.tag}</p>
                    <h3 className="mt-3 text-[21px] font-semibold tracking-tight text-[#0B0B1A]">{s.t}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[#4B5563]">{s.d}</p>
                    <a href={s.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B1A] underline-offset-4 hover:underline">
                      {s.link}<ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* What the pentest covers */}
          <Reveal className="mt-5">
            <div className="flex flex-col gap-5 rounded-[20px] bg-[#5a3fd1] p-7 text-white sm:p-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-sm">
                <p className={MONO} style={{ color: "#a5a0ff" }}>Pentest coverage</p>
                <p className="mt-2 text-[15px] text-white/70">Every finding comes with evidence, severity and a fix. Then we retest.</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {PENTEST_SCOPE.map((x) => <li key={x} className="rounded-md border border-white/15 px-3 py-1.5 font-mono text-[12px] text-white/85">{x}</li>)}
              </ul>
            </div>
          </Reveal>

          {/* Add-ons */}
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {ADDONS.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.06} className="h-full">
                <article id={a.id} className="flex h-full scroll-mt-24 flex-col gap-6 rounded-[20px] border-[2.5px] border-[#e6f8f3] bg-white p-7 sm:flex-row sm:items-center">
                  <div className="flex-1">
                    <p className={MONO} style={{ color: ACCENT }}>{a.tag}</p>
                    <h3 className="mt-3 text-[19px] font-semibold tracking-tight text-[#0B0B1A]">{a.t}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#4B5563]">{a.d}</p>
                  </div>
                  <div className="sm:w-[230px] sm:shrink-0 [&>div]:max-w-none">{a.ui}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-[#ECEDF2] bg-[#FAFAFC] py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className={MONO} style={{ color: ACCENT }}>How it works</p>
          <div className="mt-10"><StepRow steps={STEPS} /></div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHead kicker="Our rules" title="Careful by design." />
            <RuleList items={PRINCIPLES} />
          </div>
        </div>
      </section>

      {/* Second offer, one line */}
      <section id="agents" className="scroll-mt-20 bg-white">
        <div className="mx-auto max-w-6xl px-5">
          <a href="/how-it-works" className="group flex flex-col gap-2 border-y border-[#ECEDF2] py-7 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-[15px] text-[#4B5563]"><span className="font-semibold text-[#0B0B1A]">Also from Cytron:</span> secure automation that answers enquiries, books jobs and sends invoices.</span>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B1A]">How it works<ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
          </a>
        </div>
      </section>

      <CtaBand
        eyebrow="Free first call"
        title="Find out what your website shows to strangers."
        text="Send us your website address. We'll explain what we'd check and give you a fixed price."
        primary={{ href: "/contact", label: "Request a security check" }}
        secondary={{ href: "/website-security", label: "What we check" }}
      />
    </div>
  );
}
