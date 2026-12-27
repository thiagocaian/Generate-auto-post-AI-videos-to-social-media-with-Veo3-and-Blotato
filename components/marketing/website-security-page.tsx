"use client";

import React from "react";
import { Check, Cookie, FileWarning, Lock, Mail, PlugZap, ShieldCheck, UserCheck, X } from "lucide-react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { Accent, Eyebrow, Heading } from "@/components/site";
import { PageIntro, PrimaryLink, SecondaryLink } from "@/components/marketing/page-kit";
import { Reveal } from "@/components/marketing/reveal";
import { LiquidGlass } from "@/components/marketing/glass";

/*
 * What the check covers. Every point below is something the passive collector really
 * looks at (public pages and DNS). Keep it that way: add a line here only after the
 * check does it.
 */
const CHECKS = [
  { icon: Lock, t: "Secure connection", d: "Is everything between your customer and your website encrypted?", points: ["Security certificate and expiry date", "Old, unsafe connection versions", "Automatic move from HTTP to HTTPS"] },
  { icon: ShieldCheck, t: "Browser protections", d: "Does your website tell the browser how to block common attacks?", points: ["Rules on which scripts can run", "Protection against being copied inside another page", "Which device features the site can use"] },
  { icon: FileWarning, t: "Exposed files and software", d: "Is anything visible that should be private?", points: ["Common configuration and code files", "Secret keys in public code", "Outdated website software we can identify", "Admin pages open to the public"] },
  { icon: Cookie, t: "Cookies and forms", d: "Is the information your customers type in sent safely?", points: ["Cookie security settings", "Contact and booking forms sent over HTTPS", "Cookie and tracking consent"] },
  { icon: Mail, t: "Email in your name", d: "Can someone send a fake invoice that looks like it came from you?", points: ["SPF, DKIM and DMARC records", "Whether your contact address can receive email", "Domain record protection"] },
  { icon: PlugZap, t: "Privacy and connected services", d: "Do you know who else receives data from your website?", points: ["Third-party scripts and services we can see", "Privacy policy and terms", "Services your policy doesn't mention"] },
];

const REPORT = [
  { t: "What is fine", d: "The protections already working, so you know what not to touch." },
  { t: "What needs fixing", d: "Each problem in plain English, with how serious it is and why it matters to your business." },
  { t: "What to do first", d: "A short list in order, ready to hand to whoever looks after your website." },
  { t: "What we couldn't check", d: "Anything we could not confirm is written down as unknown, not as safe." },
];

const DO = ["Read public pages and domain records", "Start only with your written permission", "Go slowly, and stop if your website asks us to", "Have a person review the report"];
const DONT = ["Guess passwords or try to log in", "Inject code or try to break in", "Change, copy or delete your data", "Promise that a website is 100% secure"];

export default function WebsiteSecurityPage() {
  const reduced = useReducedMotionSafe();
  return (
    <div>
      <PageIntro
        eyebrow="Website security check"
        title={<>Know what your website <Accent>shows to strangers</Accent>.</>}
        lead="We look at your website and domain from the outside, the way anyone on the internet can. Then we tell you in plain English what is protected, what isn't and what to fix first."
        actions={<><PrimaryLink href="/contact">Request a security check</PrimaryLink><SecondaryLink href="#checks">What we check</SecondaryLink></>}
      />

      <section id="checks" className="cytron-on-dark scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="max-w-3xl">
            <Eyebrow>What we check</Eyebrow>
            <Heading>Six areas, <Accent>one clear answer for each</Accent>.</Heading>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CHECKS.map(({ icon: Icon, t, d, points }, i) => (
              <Reveal key={t} delay={(i % 3) * 0.07} className="h-full">
                <LiquidGlass reduced={reduced} lite fill panelClassName="p-6 sm:p-7" sheenDelay={`${i * 0.7 + 0.6}s`}>
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E7EB] text-[#3f37a2]"><Icon size={18} aria-hidden="true" /></div>
                  <h3 className="text-lg font-semibold text-[#111827]">{t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#4B5563]">{d}</p>
                  <ul className="mt-5 space-y-2.5 text-[15px] text-[#374151]">
                    {points.map((p) => <li key={p} className="flex gap-2.5"><Check size={17} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />{p}</li>)}
                  </ul>
                </LiquidGlass>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cytron-on-dark border-t border-[#E5E7EB] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="max-w-3xl">
            <Eyebrow>Your report</Eyebrow>
            <Heading>Written for the owner, <Accent>useful to the developer</Accent>.</Heading>
          </Reveal>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {REPORT.map((r, i) => (
              <Reveal as="li" key={r.t} delay={i * 0.07}>
                <p className="text-sm font-semibold text-[#3f37a2]">0{i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold text-[#111827]">{r.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4B5563]">{r.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="scope" className="cytron-on-dark scroll-mt-20 border-t border-[#E5E7EB] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="max-w-3xl">
            <Eyebrow>Clear limits</Eyebrow>
            <Heading>What we do, and what we don&apos;t.</Heading>
            <p className="mt-5 text-lg leading-relaxed text-[#4B5563]">This is a passive check, not a penetration test. It finds problems visible from the outside. It doesn&apos;t test what sits behind your login.</p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <LiquidGlass reduced={reduced} lite fill panelClassName="p-7" sheenDelay="0.8s">
              <h3 className="text-lg font-semibold text-[#111827]">We do</h3>
              <ul className="mt-5 space-y-3 text-[15px] text-[#374151]">{DO.map((p) => <li key={p} className="flex gap-2.5"><Check size={17} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />{p}</li>)}</ul>
            </LiquidGlass>
            <LiquidGlass reduced={reduced} lite fill panelClassName="p-7" sheenDelay="1.6s">
              <h3 className="text-lg font-semibold text-[#111827]">We don&apos;t</h3>
              <ul className="mt-5 space-y-3 text-[15px] text-[#374151]">{DONT.map((p) => <li key={p} className="flex gap-2.5"><X size={17} className="mt-0.5 shrink-0 text-[#B91C1C]" aria-hidden="true" />{p}</li>)}</ul>
            </LiquidGlass>
          </div>
          <p className="mt-8 flex max-w-3xl gap-3 text-[15px] leading-relaxed text-[#4B5563]"><UserCheck size={19} className="mt-0.5 shrink-0 text-[#3f37a2]" aria-hidden="true" />An AI model on our own server helps read the results. Fixed rules check its answers, and a person reviews the report before you get it.</p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <Reveal className="mx-auto max-w-6xl px-5">
          <div className="cytron-inner-dark flex flex-col items-start justify-between gap-8 overflow-hidden rounded-[28px] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-[26px] font-semibold leading-snug tracking-tight text-white sm:text-[32px]">Start with a free call.</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#E0E7FF]">Send us your website address. We&apos;ll explain what we would check and give you a fixed price, with no obligation.</p>
            </div>
            <PrimaryLink href="/contact" onDark>Request a security check</PrimaryLink>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
