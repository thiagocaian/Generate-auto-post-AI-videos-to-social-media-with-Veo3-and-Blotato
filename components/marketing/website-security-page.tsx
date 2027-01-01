"use client";

import React from "react";
import { Accent } from "@/components/site";
import { CtaBand, CODE_LABEL, MONO_LABEL, ACCENT, PageIntro, PrimaryLink, RuleList, SecondaryLink, SectionHead, StepRow, TerminalFrame } from "@/components/marketing/page-kit";
import IsoArt from "@/components/marketing/iso-art";
import { Reveal } from "@/components/marketing/reveal";

/*
 * What the check covers. Every point below is something the passive collector really
 * looks at (public pages and DNS). Keep it that way: add a line here only after the
 * check does it. Active testing is a separate service (the authorised penetration test on
 * /services), so the "we don't" list describes this check only. Layout: Dec 2026 security refresh (dark intro, bento, diff-style limits).
 */
const CHECKS = [
  { tag: "Connection", t: "Secure connection", d: "Is everything your customers send encrypted?", points: ["Certificate and expiry date", "Old, unsafe connection versions", "HTTP to HTTPS redirect"] },
  { tag: "Browser", t: "Browser protections", d: "Does your site tell browsers how to block attacks?", points: ["Which scripts can run", "Copying inside another page", "Device features the site can use"] },
  { tag: "Exposure", t: "Exposed files and software", d: "Is anything public that should be private?", points: ["Config and code files", "Secret keys in public code", "Outdated software we can identify", "Admin pages open to the public"] },
  { tag: "Data", t: "Cookies and forms", d: "Is what customers type in sent safely?", points: ["Cookie security settings", "Forms sent over HTTPS", "Cookie and tracking consent"] },
  { tag: "Email", t: "Email in your name", d: "Can someone send a fake invoice as you?", points: ["SPF, DKIM and DMARC", "Contact address can receive email", "Domain record protection"] },
  { tag: "Privacy", t: "Privacy and third parties", d: "Who else receives data from your site?", points: ["Third-party scripts we can see", "Privacy policy and terms", "Services your policy misses"] },
];

// Report structure (31 Dec 2026). Delivery time approved by the owner: typically 3–7 business days after the yes.
const REPORT = [
  { t: "Summary", d: "One page: what's protected, what isn't, what to fix first." },
  { t: "Findings", d: "Each gap in plain English, and what we couldn't check (marked unknown, never safe)." },
  { t: "Risk", d: "How serious each finding is, and why it matters to your business." },
  { t: "Evidence", d: "What we saw, so your developer can confirm it." },
  { t: "What to do", d: "A short fix list, top priority first." },
  { t: "Retest", d: "After you fix, we can check again and mark each item fixed or not." },
];

const DO = ["Read public pages and domain records", "Start only with your written permission", "Go slowly, and stop if your site asks us to", "Have a person review the report"];
const DONT = ["Guess passwords or try to log in", "Inject code or try to break in", "Change, copy or delete your data", "Promise a website is 100% secure"];

const RULES = [
  { t: "Passive check", d: "Nothing behind your login is tested. Need that? Ask about an authorised penetration test." },
  { t: "A person checks every finding", d: "Tools collect what your site shows the public. A person reviews every result before it goes in your report." },
];

export default function WebsiteSecurityPage() {
  return (
    <div>
      <PageIntro
        eyebrow="Website security check"
        title={<>Know what your website <Accent>shows to strangers</Accent>.</>}
        lead="We look at your site from the outside, like anyone on the internet can. You get a plain-English answer: what's protected, what isn't, what to fix first."
        actions={<><PrimaryLink href="/contact?service=website-security-check">Request a security check</PrimaryLink><SecondaryLink href="#checks">What we check</SecondaryLink></>}
        aside={<IsoArt name="data-analysis" priority className="max-w-[360px] lg:max-w-[500px]" />}
      />

      <section id="checks" className="scroll-mt-20 bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead kicker="What we check" title="Six areas. One clear answer for each." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CHECKS.map((c, i) => (
              <Reveal key={c.t} delay={(i % 3) * 0.06} className="h-full">
                <article className="flex h-full flex-col rounded-[20px] border-[2.5px] border-[#e6f8f3] bg-white p-7 transition-colors hover:border-[#00e0b4]">
                  <p className={MONO_LABEL} style={{ color: ACCENT }}>0{i + 1} · {c.tag}</p>
                  <h3 className="mt-3 text-[20px] font-semibold tracking-tight text-[#0B0B1A]">{c.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#4B5563]">{c.d}</p>
                  <ul className="mt-6 divide-y divide-[#F0F1F5] border-t border-[#F0F1F5] font-mono text-[12.5px] text-[#4B5563]">
                    {c.points.map((p) => (
                      <li key={p} className="flex items-center gap-2.5 py-2.5"><span className="text-[#a5a0ff]" aria-hidden="true">›</span>{p}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#ECEDF2] bg-[#FAFAFC] py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead kicker="What you receive" title="Written for the owner. Useful to the developer." />
          <p className="mt-4 text-[15px] text-[#4B5563]">Typically 3–7 business days after you say yes. Reviewed by a person before you get it.</p>
          <div className="mt-12"><StepRow steps={REPORT} /></div>
        </div>
      </section>

      <section id="scope" className="scroll-mt-20 bg-white py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHead kicker="Clear limits" title="What this check does, and doesn't." />
            <div className="mt-10"><RuleList items={RULES} /></div>
          </div>
          <Reveal>
            <TerminalFrame label="security-check.scope">
              <div className="grid gap-0 font-mono text-[13px] leading-relaxed sm:grid-cols-2">
                <ul className="space-y-2 border-b border-white/10 p-5 sm:border-b-0 sm:border-r">
                  <li className={`${CODE_LABEL} mb-3 text-emerald-300/80`}>We do</li>
                  {DO.map((d) => <li key={d} className="flex gap-2 text-white/85"><span className="text-emerald-400">+</span>{d}</li>)}
                </ul>
                <ul className="space-y-2 p-5">
                  <li className={`${CODE_LABEL} mb-3 text-rose-300/80`}>We don&apos;t</li>
                  {DONT.map((d) => <li key={d} className="flex gap-2 text-white/60"><span className="text-rose-400">−</span>{d}</li>)}
                </ul>
              </div>
            </TerminalFrame>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Free first call"
        title="Start with a free call."
        text="Send us your website address. We'll explain what we'd check and confirm the price in writing, no obligation."
        primary={{ href: "/contact?service=website-security-check", label: "Request a security check" }}
      />
    </div>
  );
}
