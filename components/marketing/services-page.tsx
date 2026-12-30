"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Accent } from "@/components/site";
import { CtaBand, MONO_LABEL, PageIntro, PrimaryLink, RuleList, SecondaryLink, SectionHead, StepRow } from "@/components/marketing/page-kit";
import { LaptopShield } from "@/components/marketing/flat-illustrations";
import { Reveal } from "@/components/marketing/reveal";

/*
 * Security services (Dec 2026 menu). One section per service in the "Services ▾" dropdown, in the same order
 * and with the anchors it links to: #check, #email, #remediation, #pentest, then #how for "How we work".
 *
 * Copy approved by the owner (Dec 2026). Thread: find the gaps, fix them, prove they're fixed.
 * Sold today: the passive Website Security Check, Email Protection, and Remediation & Retest of what those
 * find. The penetration test is by enquiry only (no coverage list, no promises about what it includes) until
 * the contract and insurance are in place. Ongoing monitoring is not offered.
 *
 * Claims: the check is passive (public pages and DNS only) and is never called a pentest. Do not add prices,
 * client numbers, past engagements, response times or certifications that Cytron has not confirmed. The
 * previews are labelled as examples.
 */

const ACCENT = "#5a3fd1";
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

function ScopePreview() {
  const rows: [string, string][] = [["Written authorisation", "signed"], ["Agreed scope", "in writing"], ["Testing", "only then"]];
  return (
    <PreviewFrame>
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-[13px] font-semibold text-[#111827]">Before any test</span>
        <span className="font-mono text-[11px] text-[#6B7280]">by enquiry</span>
      </div>
      <ol className="space-y-2">
        {rows.map(([t, v], i) => (
          <li key={t} className="flex items-center gap-3 rounded-md bg-[#F7F7FB] px-2.5 py-2 text-[12.5px] text-[#374151]">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00e0b4] font-mono text-[10px] font-bold text-white">{i + 1}</span>
            {t}
            <span className="ml-auto font-mono text-[10.5px] text-[#6B7280]">{v}</span>
          </li>
        ))}
      </ol>
    </PreviewFrame>
  );
}

function RetestPreview() {
  const rows: [string, boolean][] = [["Email in your name", true], ["Browser protections", true], ["Old software on show", false]];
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

type Service = {
  id: string;
  tag: string;
  t: string;
  hook: string;
  body: string[];
  get: string;
  goodFor?: string;
  cta: { href: string; label: string };
  more?: { href: string; label: string };
  ui: React.ReactNode;
};

const SERVICES: Service[] = [
  {
    id: "check",
    tag: "01 · Check",
    t: "Website Security Check",
    hook: "See your website the way attackers do.",
    body: [
      "We look at what your site shows the internet: your connection, your settings, your email records and the software on show.",
      "No login, no attack, nothing changed.",
    ],
    get: "A plain-English report. What's protected, what isn't, and what to fix first.",
    goodFor: "Online stores, booking sites, any business that takes customer details.",
    cta: { href: "/contact", label: "Request a security check" },
    more: { href: "/website-security", label: "What we check" },
    ui: <AssessPreview />,
  },
  {
    id: "email",
    tag: "02 · Email",
    t: "Email Protection",
    hook: "Stop scammers sending invoices in your name.",
    body: ["We check SPF, DKIM and DMARC, then show you or your IT person how to fix them."],
    get: "A clear yes or no for each record, and the exact change to make.",
    cta: { href: "/contact", label: "Check my email" },
    ui: <EmailPreview />,
  },
  {
    id: "remediation",
    tag: "03 · Fix",
    t: "Remediation & Retest",
    hook: "Fixed means tested again.",
    body: ["We help you or your developer fix what the check found, then check again to prove each gap is closed."],
    get: "A short before-and-after report.",
    cta: { href: "/contact", label: "Get help fixing" },
    ui: <RetestPreview />,
  },
  {
    id: "pentest",
    tag: "04 · By enquiry",
    t: "Penetration Test",
    hook: "Need deeper testing? Let's talk first.",
    body: [
      "For web apps with logins, customer accounts or payments, a penetration test goes further: we test the app the way a real attacker would.",
      "We only start with written authorisation and an agreed scope, so nothing is tested without your OK.",
    ],
    get: "A conversation first, then a written scope you approve.",
    cta: { href: "/contact", label: "Ask about a penetration test" },
    ui: <ScopePreview />,
  },
];

const STEPS = [
  { t: "You say yes", d: "Written permission and an agreed scope." },
  { t: "We check", d: "From the outside, nothing changed." },
  { t: "You fix", d: "A clear plan, top fix first." },
  { t: "We check again", d: "Proof that each fix works." },
];

const PRINCIPLES = [
  { t: "Permission first", d: "Nothing starts without your written OK." },
  { t: "Agreed scope", d: "We only look at what you approve." },
  { t: "Human reviewed", d: "A person checks every report." },
  { t: "Honest limits", d: "Unknown is marked unknown, not safe." },
];

export default function ServicesPage() {
  return (
    <div>
      <PageIntro
        eyebrow="Security services"
        title={<>Find the gaps.<br />Fix them.<br /><Accent>Prove they&apos;re fixed.</Accent></>}
        lead="Website security for Australian small businesses, explained in plain English."
        actions={<><PrimaryLink href="/contact">Request a security check</PrimaryLink><SecondaryLink href="#services">See services</SecondaryLink></>}
        aside={<LaptopShield className="max-w-[360px] lg:max-w-[500px]" />}
      />

      {/* The four services, in the same order as the "Services ▾" menu */}
      <section id="services" className="scroll-mt-20 bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead kicker="What we do" title="Find the gaps. Fix them. Prove they're fixed." />
          <div className="mt-14 space-y-5">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} delay={0.04}>
                <article id={s.id} className="grid scroll-mt-28 overflow-hidden rounded-[20px] border-[2.5px] border-[#e6f8f3] bg-white transition-colors hover:border-[#00e0b4] lg:grid-cols-[1.25fr_1fr]">
                  <div className={`p-7 sm:p-9 ${i % 2 ? "lg:order-2" : ""}`}>
                    <p className={MONO} style={{ color: ACCENT }}>{s.tag}</p>
                    <h3 className="mt-3 text-[24px] font-semibold tracking-tight text-[#0B0B1A]">{s.t}</h3>
                    <p className="mt-2 text-[18px] font-semibold text-[#5a3fd1]">{s.hook}</p>
                    <div className="mt-4 space-y-2 text-[15px] leading-relaxed text-[#4B5563]">
                      {s.body.map((line) => <p key={line}>{line}</p>)}
                    </div>
                    <dl className="mt-5 space-y-3 text-[15px] leading-relaxed">
                      <div>
                        <dt className="font-semibold text-[#0B0B1A]">What you get</dt>
                        <dd className="text-[#4B5563]">{s.get}</dd>
                      </div>
                      {s.goodFor && (
                        <div>
                          <dt className="font-semibold text-[#0B0B1A]">Good for</dt>
                          <dd className="text-[#4B5563]">{s.goodFor}</dd>
                        </div>
                      )}
                    </dl>
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <PrimaryLink href={s.cta.href}>{s.cta.label}</PrimaryLink>
                      {s.more && (
                        <a href={s.more.href} className="group inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-[#0B0B1A] underline-offset-4 hover:underline">
                          {s.more.label}<ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className={`flex min-h-56 items-center justify-center bg-[#F2FDF9] p-6 ${i % 2 ? "lg:order-1" : ""}`}>{s.ui}</div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-[13px] text-[#6B7280]">Previews are examples, not real client results.</p>
        </div>
      </section>

      {/* Process */}
      <section id="how" className="scroll-mt-24 border-y border-[#ECEDF2] bg-[#FAFAFC] py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className={MONO} style={{ color: ACCENT }}>How we work</p>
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
