"use client";

import React, { useEffect } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { ChevronRight, Eye, Lock, MessageSquare, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import { Accent, Eyebrow, Heading } from "@/components/site";
import { CtaBand, PageIntro, PrimaryLink, SecondaryLink } from "@/components/marketing/page-kit";
import { LiquidGlass } from "@/components/marketing/glass";
import ServiceCardGrid from "@/components/marketing/service-card";
import { scrollToId } from "@/lib/scroll-to-id";

const RUNS_ON_OUR_SERVERS = [
  { t: "Separate for each company", d: "Each client runs in an isolated environment on our own servers, apart from every other company." },
  { t: "Runs in the background", d: "Once live, Cytron automation keeps running without your team starting it each day." },
  { t: "Monitored by Cytron", d: "We watch the flows, report in plain English and adjust the rules as needed. Anything unusual is held for a person." },
];

const PRINCIPLES = [
  { icon: ShieldCheck, t: "Rules decide, AI assists", d: "Prices, dates and amounts come from rules you can check. AI writes the messages and helps with judgment calls." },
  { icon: Eye, t: "Read-only first", d: "Every automation starts by watching, not acting. You see its decisions before it makes any." },
  { icon: Lock, t: "Nothing goes out on a guess", d: "Unclear request? Missing detail? It's held for a person, with the reason written down." },
  { icon: RotateCcw, t: "One click back to manual", d: "Every step can be switched off and handed back to your team at any time." },
  { icon: MessageSquare, t: "Sounds like you", d: "Every message is written in your tone and approved by you before it goes live." },
  { icon: Sparkles, t: "You own it", d: "Your workflows, your data, your accounts. No black box and no lock-in." },
];


const STEPS = [
  { n: "01", t: "Assess", d: "We map where your team's hours go." },
  { n: "02", t: "Design", d: "Rules written the way your best person decides." },
  { n: "03", t: "Build", d: "Connected to your tools, shadow-tested first." },
  { n: "04", t: "Run", d: "Monitored daily, improved every month." },
];

const SECURITY_EXTRAS = [
  { t: "Full logs and audit trail", d: "Every decision is recorded, so you can see what ran and why." },
  { t: "Least-privilege access", d: "Automations only get the access they need to do the job." },
];
const FAQ = [
  { q: "Which one should I start with?", a: "It starts with the free assessment. We map the tasks that take the most time and you get the top three worth automating first." },
  { q: "How long until it runs?", a: "A first workflow usually goes from assessment to shadow test in a few weeks, depending on access to your systems." },
  { q: "What does pricing look like?", a: "The assessment is free. Monthly plans start at $349, plus a setup fee from $990 (AUD). See the pricing page for the full breakdown." },
];

export default function HowPage() {
  const reduced = useReducedMotionSafe();
  // Honour hash targets (same-page or after a transition). scroll-mt keeps
  // the section below the sticky header.
  useEffect(() => {
    const go = () => {
      const id = window.location.hash.slice(1);
      if (id === "services" || id === "safe-by-design") scrollToId(id);
    };
    go();
    const t1 = window.setTimeout(go, 50);
    const t2 = window.setTimeout(go, 500);
    window.addEventListener("hashchange", go);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("hashchange", go);
    };
  }, []);
  return (
    <div>
      <PageIntro
        eyebrow="How it works"
        title={<>We map the work, build the workflow, and run it <Accent>on our servers</Accent>.</>}
        lead={<>Cytron automation takes repetitive office tasks off your team. We map the work, build the workflow and run it in the background on our own servers, separate for each company.</>}
        actions={<><PrimaryLink href="/contact">Free Automation Assessment</PrimaryLink><SecondaryLink href="/services">What we automate</SecondaryLink></>}
      />

      <section className="bg-white pt-20 sm:pt-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>On our servers</Eyebrow>
            <Heading>Separate for each company, <Accent>on our own servers</Accent>.</Heading>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4b5067]">
              We manage and monitor each company&apos;s flows for you.
            </p>
          </div>
          <ol className="relative space-y-3 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-px before:bg-[#e7e6f0]">
            {RUNS_ON_OUR_SERVERS.map((c, i) => (
              <li key={c.t} className="relative flex gap-4">
                <span className="relative z-10 mt-5 flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full border border-[#e7e6f0] bg-white">
                  <span className="h-2 w-2 rounded-full bg-[#3f37a2]" />
                </span>
                <LiquidGlass reduced={reduced} lite className="flex-1" panelClassName="p-5" sheenDelay={`${i * 0.8 + 0.6}s`}>
                  <div className="font-semibold text-[#0f1222]">{c.t}</div>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#4b5067]">{c.d}</p>
                </LiquidGlass>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Moved from the home page: the four-step process, plus the security
          points that this page did not already cover. Isolated environments,
          read-only-first and human approval already live in the server and
          principles sections above and below. */}
      <section id="safe-by-design" className="scroll-mt-28 bg-white pb-20 sm:pb-24">
        <div className="mx-auto max-w-6xl border-t border-[#e7e6f0] px-5 pt-16 sm:pt-20">
          <Eyebrow>Safe by design</Eyebrow>
          <Heading>Safe by design, <Accent>live in weeks</Accent>.</Heading>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <li key={step.n} className="rounded-xl border border-[#e7e6f0] bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-[#3f37a2]">{step.n}</p>
                <h3 className="mt-2 text-lg font-semibold text-[#0f1222]">{step.t}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#4b5067]">{step.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3f37a2]">Secure by design</p>
            <h3 className="mt-3 max-w-2xl text-[22px] font-semibold tracking-tight text-[#0f1222] sm:text-[26px]">
              Secure by design, built by a team with a cyber security practice.
            </h3>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {SECURITY_EXTRAS.map((item) => (
                <li key={item.t} className="rounded-xl border border-[#e7e6f0] bg-[#F6F4FA] p-6">
                  <h4 className="text-[16px] font-semibold text-[#0f1222]">{item.t}</h4>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#4b5067]">{item.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-28 bg-[#F6F4FA] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Who it&apos;s for</Eyebrow>
          <Heading>The same kind of office work, <Accent>across different businesses</Accent>.</Heading>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#4b5067]">
            Pick the one closest to your business.
          </p>
          <div className="mt-12"><ServiceCardGrid /></div>

        </div>
      </section>

      <section id="faq" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-5">
          <Eyebrow>Questions</Eyebrow>
          <Heading>Before you start.</Heading>
          <div className="mt-8 divide-y divide-[#e7e6f0] border-y border-[#e7e6f0]">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-[#0f1222]">
                  {f.q}
                  <ChevronRight size={16} aria-hidden="true" className="shrink-0 text-slate-400 transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4b5067]">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm"><a href="/pricing" className="font-semibold text-[#3f37a2] hover:text-[#352e8c]">See pricing</a></p>
        </div>
      </section>

      <section className="cytron-band-navy cytron-contours cytron-inner-dark py-20 pb-28 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow dark soft>Our principles</Eyebrow>
          <Heading dark>Automation you can trust with real customers.</Heading>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map(({ icon: Icon, t, d }) => (
              <div key={t} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/20 bg-white text-[#2e3248]"><Icon size={18} /></div>
                <div><h3 className="mb-1.5 text-lg font-semibold text-white">{t}</h3><p className="text-[15px] leading-relaxed text-[#C9CAFF]">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand secondary={{ href: "/pricing", label: "See pricing" }} />
    </div>
  );
}
