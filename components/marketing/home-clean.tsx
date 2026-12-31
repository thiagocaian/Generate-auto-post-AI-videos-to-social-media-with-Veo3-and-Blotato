"use client";

import React, { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { Reveal } from "@/components/marketing/reveal";
import { CARD_CLS, CtaBand, FlatBand, KICKER, MONO_LABEL, SectionHead, StepRow } from "@/components/marketing/page-kit";
import { AustraliaFlag, PURPLE } from "@/components/marketing/flat-illustrations";
import HeroShieldIllustration from "@/components/marketing/hero-shield-illustration";
import { LEGACY_HASHES } from "@/lib/site-routes";
import { TRUST } from "@/lib/trust-config";

/*
 * Home (Dec 2026, light flat style chosen by the owner after design-lab/flat-test.html):
 * hero with the animated phone and a short form, the three services, common risks, four steps
 * and a purple closing band. The 3D hero (hero-security-3d.tsx) is no longer used here.
 *
 * Claims: the check is passive (public pages and DNS only). Do not describe the check as a
 * penetration test (that is a separate, authorised service on /services). Prices are the owner's
 * (AGENTS.md); do not add client numbers, testimonials or certifications that Cytron has not confirmed.
 */

/** Where the hero form leaves the visitor's website and email for the contact form (never in the URL). */
export const HERO_PREFILL_KEY = "cytron-hero-prefill";

const SERVICES = [
  {
    tag: "01 · Check",
    t: "Website Security Check",
    price: "From $249",
    d: "See your website the way attackers do. No login, no attack, nothing changed.",
    href: "/website-security",
    icon: (
      <svg width="34" height="34" viewBox="0 0 34 34"><circle cx="15" cy="15" r="10" fill="none" stroke={PURPLE} strokeWidth="4" /><path d="M23 23L31 31" stroke={PURPLE} strokeWidth="4" strokeLinecap="round" /></svg>
    ),
  },
  {
    tag: "02 · Email",
    t: "Email Protection",
    price: "From $349",
    d: "Make fake invoices in your name harder to send. We check SPF, DKIM and DMARC.",
    href: "/services#email",
    icon: (
      <svg width="34" height="34" viewBox="0 0 34 34"><rect x="3" y="7" width="28" height="20" rx="4" fill="none" stroke={PURPLE} strokeWidth="4" /><path d="M5 10L17 19L29 10" stroke="#00b893" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    ),
  },
  {
    tag: "03 · Fix",
    t: "Remediation & Retest",
    price: "Fix + Retest from $990",
    d: "We help you fix what the check found, then check again to confirm each fix works.",
    href: "/services#remediation",
    icon: (
      <svg width="34" height="34" viewBox="0 0 34 34"><path d="M6 18L13 25L28 9" stroke={PURPLE} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    ),
  },
];

const RISKS = [
  {
    t: "Fake emails in your name",
    d: "Scammers can send invoices as you. We check SPF, DKIM and DMARC.",
    icon: <svg width="36" height="36" viewBox="0 0 36 36"><path d="M18 2V18Q18 26 11 26Q5 26 5 20" fill="none" stroke={PURPLE} strokeWidth="3.5" strokeLinecap="round" /><rect x="16" y="20" width="18" height="13" rx="3" fill="#00e0b4" /></svg>,
  },
  {
    t: "Weak connection",
    d: "Old or missing HTTPS settings that put customer data at risk.",
    icon: <svg width="36" height="36" viewBox="0 0 36 36"><path d="M10 16V11A8 8 0 0 1 25 8" fill="none" stroke={PURPLE} strokeWidth="4" strokeLinecap="round" /><rect x="6" y="16" width="24" height="17" rx="4" fill="#00e0b4" /></svg>,
  },
  {
    t: "Files left public",
    d: "Backups, configs or admin pages that anyone can open.",
    icon: <svg width="36" height="36" viewBox="0 0 36 36"><path d="M8 3H22L29 10V33H8Z" fill="#00e0b4" /><path d="M22 3V10H29" fill="#00b893" /><circle cx="18" cy="21" r="4" fill={PURPLE} /></svg>,
  },
  {
    t: "Outdated software",
    d: "Old plugins with known problems that attackers look for first.",
    icon: <svg width="36" height="36" viewBox="0 0 36 36"><rect x="4" y="12" width="28" height="12" rx="6" fill="#262626" /><text x="18" y="22" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700" letterSpacing="1">***</text></svg>,
  },
];

const PRICE_FACTORS = ["How many websites or domains", "An online store or customer logins", "How big the site is", "Urgency or extra scope"];

const FAQ = [
  { q: "Do you need my password?", a: "No. The first check looks only at what your site shows the public. No login, no attack, nothing changed." },
  { q: "How long does it take?", a: "Typically 3–7 business days after you say yes. A person reviews the report before you get it." },
  { q: "Is the price fixed?", a: "Prices start at $249, AUD ex GST. The final price is confirmed in writing before any work starts." },
  { q: "Can you guarantee my site can't be hacked?", a: "No honest provider can. We find common gaps, help fix them and check again." },
];

const STEPS = [
  { t: "You say yes", d: "Written permission and an agreed scope." },
  { t: "We check", d: "From the outside, nothing changed." },
  { t: "You fix", d: "A clear plan, top fix first." },
  { t: "We check again", d: "Proof that each fix works." },
];

function LegacyHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const target = LEGACY_HASHES[window.location.hash.slice(1)];
    if (target) router.replace(target);
  }, [router]);
  return null;
}

const INPUT =
  "min-h-12 w-full rounded-[14px] border-[2.5px] border-[#00e0b4] bg-white px-4 text-[15px] font-medium text-[#1f2030] outline-none placeholder:uppercase placeholder:tracking-[0.04em] placeholder:text-[#008f72] focus:border-[#5a3fd1]";

/** Website + email, handed to the contact form through sessionStorage, then on to /contact. */
function HeroForm() {
  const router = useRouter();
  const [website, setWebsite] = useState("");
  const [email, setEmail] = useState("");
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      sessionStorage.setItem(HERO_PREFILL_KEY, JSON.stringify({ website: website.slice(0, 200), email: email.slice(0, 200) }));
    } catch {
      /* storage blocked: the contact form simply starts empty */
    }
    router.push("/contact#audit");
  };
  return (
    <form onSubmit={go} className="mt-7 grid max-w-[340px] gap-3">
      <input className={INPUT} value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="Your website" aria-label="Your website" autoComplete="url" />
      <input className={INPUT} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" aria-label="Email" type="email" autoComplete="email" />
      <button type="submit" className="mt-1 min-h-12 w-[220px] rounded-full bg-[#00e0b4] text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-[background-color,transform] hover:-translate-y-px hover:bg-[#00b893] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a3fd1]">
        Check my site
      </button>
    </form>
  );
}

export default function HomeClean() {
  return (
    <div className="bg-white text-[#1f2030]">
      <LegacyHashRedirect />

      {/* id="hero": the mobile sticky CTA in SiteNav appears once this scrolls away. */}
      <section id="hero">
        <FlatBand>
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className={`cytron-rise flex items-center gap-2.5 ${MONO_LABEL}`} style={{ color: KICKER }}>Website security · Australia<AustraliaFlag className="h-[14px] w-[28px] flex-none rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,.08)]" /></p>
              {/* Phones and tablets: a small copy of the illustration sits beside the headline. */}
              <div className="mt-4 flex items-center justify-between gap-2">
                <h1 className="cytron-rise cytron-display text-[clamp(2.6rem,7vw,5.4rem)] font-bold uppercase leading-[0.96]" style={{ color: PURPLE, animationDelay: "0.06s" }}>
                  Protect<br />your data
                </h1>
                <HeroShieldIllustration className="hero-vector w-[118px] shrink-0 sm:w-[190px] lg:hidden" />
              </div>
              <p className="cytron-rise mt-7 text-[clamp(1.5rem,2.6vw,1.9rem)] font-medium leading-snug" style={{ animationDelay: "0.12s" }}>Find the gaps before attackers do</p>
              <p className="cytron-rise mt-3 max-w-[470px] text-lg leading-relaxed text-[#4b5563]" style={{ animationDelay: "0.16s" }}>
                We check how well your website protects your business and your customers&apos; data, then explain what to fix in plain English.
              </p>
              <div className="cytron-rise" style={{ animationDelay: "0.22s" }}><HeroForm /></div>
              <p className="cytron-rise mt-3 max-w-[380px] text-[13px] leading-relaxed text-[#6b7280]" style={{ animationDelay: "0.26s" }}>
                Free first call · only with your written permission. Nothing is sent until you finish the form on the next page. <a href="/privacy" className="font-semibold text-[#3f37a2] underline underline-offset-2">Privacy policy</a>
              </p>
            </div>
            <div className="cytron-rise hidden justify-end lg:flex" style={{ animationDelay: "0.18s" }}>
              <HeroShieldIllustration className="hero-vector w-full max-w-[540px]" />
            </div>
          </div>
        </FlatBand>
      </section>

      {/* Price and trust strip, right under the hero */}
      <section aria-label="Price and how we work" className="border-y border-[#e6f8f3] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[16px] font-semibold text-[#1f2030]">
            Website Security Check <span className="text-[#5a3fd1]">from $249</span> <span className="text-[13px] font-medium text-[#6b7280]">AUD ex GST</span>
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[14px] text-[#4b5563]">
            {["Free first call", "Written permission first", "Plain-English report"].map((t) => (
              <li key={t} className="flex items-center gap-1.5"><span className="text-[#00a884]" aria-hidden="true">✓</span>{t}</li>
            ))}
          </ul>
          <a href="/services#pricing" className="text-[14px] font-bold text-[#5a3fd1] underline-offset-4 hover:underline">See all prices</a>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead kicker="What we do" title="Find the gaps. Fix them. Prove they're fixed." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.06} className="h-full">
                <a href={s.href} className={`${CARD_CLS} flex h-full flex-col p-7`}>
                  <span className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-[#aaf5e6]" aria-hidden="true">{s.icon}</span>
                  <span className="mt-5 text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: PURPLE }}>{s.tag}</span>
                  <span className="mt-2 text-[21px] font-bold">{s.t}</span>
                  <span className="mt-1 font-mono text-[13px] font-semibold text-[#007a62]">{s.price}</span>
                  <span className="mt-2 text-[15px] leading-relaxed text-[#4b5563]">{s.d}</span>
                </a>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[15px] text-[#4b5563]">
            Need deeper testing for an app with logins or payments?{" "}
            <a href="/services#pentest" className="font-semibold text-[#5a3fd1] underline-offset-4 hover:underline">Ask about a penetration test</a>, by enquiry.
          </p>
        </div>
      </section>

      <section className="bg-[#f4fdfb] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead kicker="Common risks" title="What we look for" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RISKS.map((r, i) => (
              <Reveal key={r.t} delay={i * 0.06} className="h-full">
                <article className={`${CARD_CLS} h-full`}>
                  <span className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-[#aaf5e6]" aria-hidden="true">{r.icon}</span>
                  <h3 className="mt-5 text-[19px] font-bold">{r.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#4b5563]">{r.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHead kicker="How we work" title="Four steps. No tech talk." />
          <Reveal className="mt-10"><StepRow steps={STEPS} /></Reveal>
        </div>
      </section>

      {/* Who does the check: only details the owner approved (lib/trust-config.ts). No photo or certificates yet. */}
      <section id="about" className="scroll-mt-24 bg-[#f4fdfb] py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2">
          <div>
            <p className={MONO_LABEL} style={{ color: KICKER }}>Who does the check</p>
            <h2 className="cytron-display mt-4 text-[clamp(1.9rem,4vw,2.6rem)] font-bold uppercase leading-[1.02]" style={{ color: PURPLE }}>A real person on the Gold Coast.</h2>
            {TRUST.founderName && (
              <p className="mt-5 text-[17px] font-semibold text-[#1f2030]">
                {TRUST.founderName}{TRUST.founderRole && <span className="font-normal text-[#4b5563]">, {TRUST.founderRole}</span>}
              </p>
            )}
            {TRUST.founderBio && <p className="mt-2 max-w-md text-[16px] leading-relaxed text-[#4b5563]">{TRUST.founderBio}</p>}
          </div>
          <div className={`${CARD_CLS} self-start`}>
            <h3 className="text-[19px] font-bold">What changes the price</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#4b5563]">The check starts at $249. It can cost more with:</p>
            <ul className="mt-4 grid gap-2 text-[15px] text-[#374151] sm:grid-cols-2">
              {PRICE_FACTORS.map((f) => <li key={f} className="flex gap-2"><span className="text-[#00a884]" aria-hidden="true">›</span>{f}</li>)}
            </ul>
            <p className="mt-4 text-[13.5px] text-[#6b7280]">You get the final price in writing before anything starts.</p>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead kicker="FAQ" title="Quick answers." />
          <div className="divide-y divide-[#E6E7EE] border-y border-[#E6E7EE]">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-[#1f2030]">
                  {f.q}<ChevronRight size={18} className="shrink-0 text-[#9CA3AF] transition group-open:rotate-90" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4b5563]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Free first call"
        title="Not sure how safe your website is?"
        text="Tell us your website address. We'll explain what we would check and confirm the price in writing, with no obligation."
        primary={{ href: "/contact?service=website-security-check", label: "Request a security check" }}
      />
    </div>
  );
}
