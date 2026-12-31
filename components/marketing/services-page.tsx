"use client";

import React from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Accent } from "@/components/site";
import { CtaBand, MONO_LABEL, PageIntro, PrimaryLink, RuleList, SecondaryLink, SectionHead, StepRow } from "@/components/marketing/page-kit";
import ServicesFlowIllustration from "@/components/marketing/services-flow-illustration";
import { Reveal } from "@/components/marketing/reveal";
import { contactHref, type ContactServiceId } from "@/lib/contact-services";

/*
 * Security services (Dec 2026 menu). One section per service in the "Services ▾" dropdown, in the same order
 * and with the anchors it links to: #check, #email, #remediation, #pentest, then #how for "How we work".
 *
 * Copy and prices approved by the owner (30 Dec 2026). Thread: find the gaps, fix them, prove they're fixed.
 * Offer ladder: the check is the entry point, Fix + Retest is the next step, Monthly Website Care is the
 * recurring plan (done by hand by the owner each month). The penetration test is by enquiry, with written
 * authorisation and an agreed scope before any test.
 *
 * Claims: the check is passive (public pages and DNS only) and is never called a pentest. Never say "100%
 * secure", "hack-proof" or "guaranteed", and never promise legal compliance, 24/7 monitoring or incident
 * response. Do not add client numbers, past engagements, response times or certifications that Cytron has
 * not confirmed. Prices change only with the owner's OK (AGENTS.md). The previews are labelled as examples.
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

function CarePreview() {
  const rows: [string, keyof typeof DOT, string][] = [["Email records", "ok", "no change"], ["Browser protections", "ok", "no change"], ["Software on show", "warn", "new version out"]];
  return (
    <PreviewFrame>
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-[13px] font-semibold text-[#111827]">Monthly update</span>
        <span className="font-mono text-[11px] text-[#6B7280]">1 thing changed</span>
      </div>
      <ul className="divide-y divide-[#F0F1F5]">
        {rows.map(([t, d, note]) => (
          <li key={t} className="flex items-center gap-3 py-2 text-[12.5px] text-[#374151]">
            <span className={`h-2 w-2 shrink-0 rounded-full ${DOT[d]}`} aria-hidden="true" />
            {t}
            <span className="ml-auto font-mono text-[10.5px] text-[#6B7280]">{note}</span>
          </li>
        ))}
      </ul>
    </PreviewFrame>
  );
}

type Service = {
  id: string;
  tag: string;
  t: string;
  price: string;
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
    price: "From $249 one-off",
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
    price: "From $349",
    hook: "Make fake invoices in your name harder to send.",
    body: ["We check SPF, DKIM and DMARC, then help fix the records that let fake email look real."],
    get: "A clear yes or no for each record, the exact DNS change to make, and a retest after the fix.",
    cta: { href: "/contact", label: "Check my email" },
    ui: <EmailPreview />,
  },
  {
    id: "remediation",
    tag: "03 · Fix",
    t: "Remediation & Retest",
    price: "Fix + Retest from $990",
    hook: "Fixed means tested again.",
    body: ["We help you or your developer fix the gaps the check found, then test again to prove each fix works."],
    get: "A priority fix plan, support while you fix, and a before-and-after retest report.",
    cta: { href: "/contact", label: "Get help fixing" },
    ui: <RetestPreview />,
  },
  {
    id: "care",
    tag: "04 · Monthly",
    t: "Monthly Website Care",
    price: "$149/month",
    hook: "The basics drift. We keep watch.",
    body: ["A monthly check for the basics that drift: email records, exposed files, browser protections, outdated software signals and new public risks."],
    get: "A monthly website and email check, a short plain-English update, and a priority list when something changes. Starts after a Website Security Check. Month to month: cancel any time by email, billing stops at the end of the paid month. Fixes, penetration testing and 24/7 or emergency response are not included.",
    cta: { href: "/contact", label: "Ask about monthly care" },
    ui: <CarePreview />,
  },
  {
    id: "pentest",
    tag: "05 · By enquiry",
    t: "Penetration Test",
    price: "By enquiry, from $3,500",
    hook: "Need deeper testing? Let's talk first.",
    body: [
      "For web apps with logins, customer accounts or payments, a penetration test goes further: we test the app the way a real attacker would.",
      "We only start with written authorisation and an agreed scope, so nothing is tested without your OK.",
    ],
    get: "A written scope you approve first, testing only inside it, and findings explained with fix priorities.",
    cta: { href: "/contact", label: "Ask about a penetration test" },
    ui: <ScopePreview />,
  },
];

/* Pricing cards: the check is the way in, Fix + Retest the next step, monthly care the recurring plan. */
/** Section id on this page -> service preselected on the contact form. */
const CONTACT_FOR: Record<string, ContactServiceId> = { check: "website-security-check", email: "email-protection", remediation: "fix-retest", care: "monthly-care", pentest: "penetration-test" };

const PRICES: { id: string; t: string; price: string; unit: string; d: string; f: string[]; cta: string; step?: string; featured?: boolean }[] = [
  { id: "check", t: "Website Security Check", price: "From $249", unit: "one-off", step: "Start here", featured: true, d: "See what your website shows the internet: connection, browser protections, exposed files, email records and software on show.", f: ["Plain-English report", "What is protected, what is not, and what to fix first", "No login requested", "Nothing changed on your site"], cta: "Request a security check" },
  { id: "email", t: "Email Protection Fix", price: "From $349", unit: "one-off", d: "Make fake invoices in your name harder to send. We check SPF, DKIM and DMARC, then help fix the records that let fake email look real.", f: ["SPF, DKIM and DMARC check", "Exact DNS changes explained clearly", "Retest after the fix"], cta: "Check my email" },
  { id: "remediation", t: "Fix + Retest", price: "From $990", unit: "one-off", step: "Next step", d: "We help you or your developer fix the gaps found in the check, then test again to prove each fix works.", f: ["Priority fix plan", "Support during remediation", "Before-and-after retest report"], cta: "Get help fixing" },
  { id: "care", t: "Monthly Website Care", price: "$149", unit: "/month", step: "Keep watch", d: "A monthly check for the basics that drift: email records, exposed files, browser protections, outdated software signals and new public risks.", f: ["Monthly website and email check", "Short plain-English update", "Priority list when something changes"], cta: "Ask about monthly care" },
  { id: "pentest", t: "Penetration Test", price: "From $3,500", unit: "by enquiry", d: "For web apps with logins, customer accounts or payments. Deeper testing only starts with written authorisation and an agreed scope.", f: ["Scope agreed in writing first", "Testing only inside the approved scope", "Findings explained with fix priorities"], cta: "Ask about a penetration test" },
];

const FAQ = [
  { q: "Do you need my password?", a: "No. The first check does not ask for your password." },
  { q: "Will you change my website?", a: "No. The check is read-only, from the outside." },
  { q: "How long does the check take?", a: "Typically 3–7 business days after you say yes. A person reviews the report before you get it." },
  { q: "Is the price fixed?", a: "The starting price is shown here. The final price is confirmed in writing before work starts." },
  { q: "Do you guarantee my site cannot be hacked?", a: "No honest provider can guarantee that. We find common gaps, help fix them and retest." },
  { q: "What does Monthly Website Care include?", a: "A monthly passive check of your website and email records, a short plain-English update, and a priority list when something changes. It starts after a Website Security Check and runs month to month: cancel any time by email, and billing stops at the end of the paid month. Fixes, penetration testing and 24/7 or emergency response are not included." },
  { q: "When is a penetration test needed?", a: "When your site has logins, customer accounts, payments or an API that needs deeper, authorised testing." },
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
  { t: "Price in writing", d: "The final price is confirmed before work starts." },
];

export default function ServicesPage() {
  return (
    <div>
      <PageIntro
        eyebrow="Security services"
        title={<>Find the gaps.<br />Fix them.<br /><Accent>Prove they&apos;re fixed.</Accent></>}
        lead={<>Clear pricing for small businesses that take customer details online. Start with a website security check, fix what matters first, then keep watch every month.<span className="mt-3 block text-[15px] font-medium text-[#0B0B1A]">Free first call. Written permission first. Fixed price confirmed in writing before we start.</span></>}
        actions={<><PrimaryLink href={contactHref("website-security-check")}>Request a security check</PrimaryLink><SecondaryLink href="#pricing">See prices</SecondaryLink></>}
        aside={<ServicesFlowIllustration className="services-flow w-full max-w-[360px] lg:max-w-[500px]" />}
      />

      {/* Pricing, right after the intro */}
      <section id="pricing" className="scroll-mt-20 border-b border-[#ECEDF2] bg-[#FAFAFC] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead kicker="Pricing" title="Start with a check. Fix what matters. Keep watch." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRICES.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.04} className="h-full">
                <article className={`flex h-full flex-col rounded-[20px] border-[2.5px] bg-white p-7 ${p.featured ? "border-[#00e0b4]" : "border-[#e6f8f3]"}`}>
                  <div className="flex items-center justify-between gap-3">
                    <p className={MONO} style={{ color: ACCENT }}>{p.t}</p>
                    {p.step && <span className="shrink-0 rounded-full bg-[#F2FDF9] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#007a62]">{p.step}</span>}
                  </div>
                  <p className="mt-4 text-[32px] font-semibold leading-none tracking-tight text-[#0B0B1A]">{p.price}<span className="ml-1.5 text-[14px] font-medium text-[#6B7280]">{p.unit}</span></p>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#4B5563]">{p.d}</p>
                  <ul className="mt-5 flex-1 divide-y divide-[#F0F1F5] text-[14.5px] text-[#374151]">
                    {p.f.map((f) => <li key={f} className="py-2.5">{f}</li>)}
                  </ul>
                  <a href={contactHref(CONTACT_FOR[p.id])} className={`mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${p.featured ? "bg-[#5a3fd1] text-white hover:bg-[#4a32b8]" : "border-[2.5px] border-[#e6f8f3] text-[#0B0B1A] hover:bg-[#F5F5FA]"}`}>
                    {p.cta} <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-[13px] text-[#6B7280]">Prices in AUD, ex GST. Free first call. The final price is confirmed in writing before work starts. Nothing is tested without written authorisation and an agreed scope.</p>
        </div>
      </section>

      {/* The services in detail, in the same order as the "Services ▾" menu, with monthly care before the pentest */}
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
                    <p className="mt-1 font-mono text-[13px] font-semibold text-[#007a62]">{s.price}</p>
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
                      <PrimaryLink href={CONTACT_FOR[s.id] ? contactHref(CONTACT_FOR[s.id]) : s.cta.href}>{s.cta.label}</PrimaryLink>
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

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-[#ECEDF2] bg-[#FAFAFC] py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead kicker="FAQ" title="Before you ask." />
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
        title="Not sure how safe your website is?"
        text="Send us your website address. We'll explain what we would check and confirm the price in writing before anything starts."
        primary={{ href: contactHref("website-security-check"), label: "Request a security check" }}
        secondary={{ href: "/website-security", label: "What we check" }}
      />
    </div>
  );
}
