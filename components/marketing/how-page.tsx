"use client";

import React, { useEffect } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { ChevronRight, Eye, Lock, MessageSquare, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import { Accent, Eyebrow, Heading } from "@/components/site";
import ScrollSteps, { type ScrollStep } from "@/components/marketing/scroll-steps";
import { BuildFlow, ProcessMap, RulesCard, RunStatus } from "@/components/marketing/ui-fragments-more";
import { CtaBand, PageIntro, PrimaryLink, SecondaryLink } from "@/components/marketing/page-kit";
import { LiquidGlass } from "@/components/marketing/glass";
import ServiceCardGrid from "@/components/marketing/service-card";

const STEPS: ScrollStep[] = [
  {
    id: "audit",
    kicker: "Week 1",
    label: "Assess",
    detail:
      "We sit with your team, in person on the Coast or online, and map the repetitive tasks that take the most time. You get the top three worth automating first.",
    card: <ProcessMap />,
  },
  {
    id: "design",
    kicker: "Week 1–2",
    label: "Design",
    detail:
      "We write down how your best person decides, so Cytron automation follows the same rules. You approve every rule and every message.",
    card: <RulesCard />,
  },
  {
    id: "build",
    kicker: "Week 2–4",
    label: "Build",
    detail:
      "We connect the workflow to the tools you already use, then run a read-only shadow test next to your team before anything goes live.",
    card: <BuildFlow />,
  },
  {
    id: "run",
    kicker: "Ongoing",
    label: "Run",
    detail:
      "Switched on one step at a time. Cytron automation runs in the background. We monitor it, report in plain English, and adjust the rules as needed.",
    card: <RunStatus />,
  },
];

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

const FAQ = [
  { q: "Which one should I start with?", a: "It starts with the free assessment. We map the tasks that take the most time and you get the top three worth automating first." },
  { q: "How long until it runs?", a: "A first workflow usually goes from assessment to shadow test in a few weeks, depending on access to your systems." },
  { q: "What does pricing look like?", a: "The assessment is free. Monthly plans start at $349, plus a setup fee from $990 (AUD). See the pricing page for the full breakdown." },
];

export default function HowPage() {
  const reduced = useReducedMotionSafe();
  // Arriving from another page via the "Services" nav link (/how-it-works#services):
  // the page transition resets scroll, so jump to the section once it has settled.
  useEffect(() => {
    if (window.location.hash !== "#services") return;
    const id = window.setTimeout(() => document.getElementById("services")?.scrollIntoView({ block: "start" }), 900);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <div>
      <PageIntro
        eyebrow="How it works"
        title={<>We map the work, build the workflow, and run it <Accent>on our servers</Accent>.</>}
        lead={<>Cytron automation takes repetitive office tasks off your team. We map the work, build the workflow and run it in the background on our own servers, separate for each company.</>}
        actions={<><PrimaryLink href="/contact">Free Automation Assessment</PrimaryLink><SecondaryLink href="/services">What we automate</SecondaryLink></>}
      />

      <ScrollSteps
        id="process"
        label="Assess, design, build, run"
        steps={STEPS}
        header={
          <div className="max-w-3xl">
            <Eyebrow dark>The process</Eyebrow>
            <Heading dark>Four steps, <Accent>one at a time</Accent>.</Heading>
          </div>
        }
      />

      <section className="bg-white py-20 sm:py-24">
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

      <section id="services" className="scroll-mt-20 bg-[#F6F4FA] py-20 sm:py-24">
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

      <section className="cytron-band-navy py-20 pb-28 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow dark>Our principles</Eyebrow>
          <Heading dark>Automation you can trust with real customers.</Heading>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map(({ icon: Icon, t, d }) => (
              <div key={t} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/20 bg-white text-[#2e3248]"><Icon size={18} /></div>
                <div><h3 className="mb-1.5 text-lg font-semibold text-white">{t}</h3><p className="text-[15px] leading-relaxed text-[#D9D4F0]">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand secondary={{ href: "/pricing", label: "See pricing" }} />
    </div>
  );
}
