"use client";

import React, { useEffect } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { ChevronRight, Eye, Lock, MessageSquare, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import { Accent, Eyebrow, Heading } from "@/components/site";
import { CtaBand, PageIntro, PrimaryLink, SecondaryLink } from "@/components/marketing/page-kit";
import { Reveal } from "@/components/marketing/reveal";
import StepSequence from "@/components/marketing/step-sequence";
import { LiquidGlass } from "@/components/marketing/glass";
import ServiceCardGrid from "@/components/marketing/service-card";
import { scrollToId } from "@/lib/scroll-to-id";
import AgentLoop from "@/components/marketing/agent-loop";

const RUNS_ON_OUR_SERVERS = [
  { t: "Hosted on our servers", d: "Your agent runs on Cytron's own servers, in an environment kept separate from every other client." },
  { t: "Working inside your accounts", d: "It connects to the tools you already use, with only the access it needs. Your data and accounts stay yours." },
  { t: "Watched by Cytron", d: "We monitor it every day, report in plain English and adjust the rules with you. Manual is always one switch away." },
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
  { q: "Is this a chatbot?", a: "No. The agent works in the background across your tools: it reads, checks, prepares and logs the routine work. Your customers only see the messages you approved." },
  { q: "Which one should I start with?", a: "It starts with the Free Automation Assessment. We map the tasks that take the most time and you get the top three worth automating first." },
  { q: "How long until it runs?", a: "A first workflow usually goes from assessment to shadow test in a few weeks, depending on access to your systems." },
  { q: "What does pricing look like?", a: "The Free Automation Assessment is free. Monthly plans start at $349, plus a setup fee from $990 (AUD). See the pricing page for the full breakdown." },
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
        title={<>One agent runs the repetitive work, <Accent>safely</Accent>.</>}
        lead={<>Cytron gives your business an AI agent, hosted on our own servers, that works across your tools. It checks its own work, logs every step and asks a person before anything important goes out.</>}
        actions={<><PrimaryLink href="/contact?topic=automation">Free Automation Assessment</PrimaryLink><SecondaryLink href="/services">What it can do</SecondaryLink></>}
      />

      <section className="cytron-on-dark pt-16 sm:pt-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="max-w-3xl">
            <Eyebrow>The agent</Eyebrow>
            <Heading>Four moves, <Accent>every single task</Accent>.</Heading>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4B5563]">Whether it is an online order or a missed call, the agent follows the same loop. That is what makes it easier for your team and safer for your customers.</p>
          </Reveal>
          <Reveal className="mt-10"><AgentLoop /></Reveal>
        </div>
      </section>

      <section className="cytron-on-dark pt-20 sm:pt-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow>Where it runs</Eyebrow>
            <Heading>On our servers, <Accent>inside your accounts</Accent>.</Heading>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4B5563]">
              You don&apos;t install or maintain anything. We host the agent, connect it to your tools and look after it for you.
            </p>
          </Reveal>
          <ol className="relative space-y-3 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-px before:bg-[#E5E7EB]">
            {RUNS_ON_OUR_SERVERS.map((c, i) => (
              <Reveal as="li" key={c.t} delay={i * 0.08} className="relative flex gap-4">
                <span className="relative z-10 mt-5 flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-white">
                  <span className="h-2 w-2 rounded-full bg-[#3f37a2]" />
                </span>
                <LiquidGlass reduced={reduced} lite className="flex-1" panelClassName="p-5" sheenDelay={`${i * 0.8 + 0.6}s`}>
                  <div className="font-semibold text-[#111827]">{c.t}</div>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#4B5563]">{c.d}</p>
                </LiquidGlass>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Moved from the home page: the four-step process, plus the security
          points that this page did not already cover. Isolated environments,
          read-only-first and human approval already live in the server and
          principles sections above and below. */}
      <section id="safe-by-design" className="cytron-on-dark scroll-mt-28 pb-20 sm:pb-24">
        <div className="mx-auto max-w-6xl border-t border-[#E5E7EB] px-5 pt-16 sm:pt-20">
          <Reveal>
            <Eyebrow>Safe by design</Eyebrow>
            <Heading>Safe by design, <Accent>live in weeks</Accent>.</Heading>
          </Reveal>
          <StepSequence steps={STEPS} label="How we work with you, in four steps" />
          <Reveal className="mt-14">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3f37a2]">Secure by design</p>
            <h3 className="mt-3 max-w-2xl text-[22px] font-semibold tracking-tight text-[#111827] sm:text-[26px]">
              Secure by design, built by a team with a cyber security practice.
            </h3>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {SECURITY_EXTRAS.map((item) => (
                <li key={item.t} className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
                  <h4 className="text-[16px] font-semibold text-[#111827]">{item.t}</h4>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#4B5563]">{item.d}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="cytron-on-dark py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <Eyebrow>Our principles</Eyebrow>
            <Heading>Automation you can trust with real customers.</Heading>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map(({ icon: Icon, t, d }, i) => (
              <Reveal key={t} delay={(i % 3) * 0.07} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-[#374151]"><Icon size={18} /></div>
                <div><h3 className="mb-1.5 text-lg font-semibold text-[#111827]">{t}</h3><p className="text-[15px] leading-relaxed text-[#4B5563]">{d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="cytron-on-dark scroll-mt-28 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
          <Eyebrow>Who it&apos;s for</Eyebrow>
          <Heading>Two industries <Accent>we know inside out</Accent>.</Heading>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#4B5563]">
            See what the agent does day to day in each one.
          </p>
          </Reveal>
          <Reveal className="mt-12"><ServiceCardGrid showPhotos={false} slugs={["ecommerce", "trade"]} /></Reveal>

        </div>
      </section>

      <section id="faq" className="cytron-on-dark py-20 sm:py-24">
        <Reveal className="mx-auto max-w-3xl px-5">
          <Eyebrow>Questions</Eyebrow>
          <Heading>Before you start.</Heading>
          <div className="mt-8 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-[#111827]">
                  {f.q}
                  <ChevronRight size={16} aria-hidden="true" className="shrink-0 text-slate-400 transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-2 text-[15px] leading-relaxed text-[#4B5563]">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm"><a href="/pricing" className="font-semibold text-[#3f37a2] hover:text-[#352e8c]">See pricing</a></p>
        </Reveal>
      </section>

      <CtaBand secondary={{ href: "/pricing", label: "See pricing" }} />
    </div>
  );
}
