"use client";

import React from "react";
import { ArrowLeft, Check, ChevronRight, Server } from "lucide-react";
import { Accent, Eyebrow, Heading } from "@/components/site";
import { Reveal } from "@/components/marketing/reveal";
import { CtaBand, PageIntro, PrimaryLink, SecondaryLink } from "@/components/marketing/page-kit";
import ServicePhoto from "@/components/marketing/service-photo";
import AgentLoop, { AgentFlowCard } from "@/components/marketing/agent-loop";
import type { ServiceDetail } from "@/lib/how-it-works-services";

// Same four steps and week labels as the main /how-it-works process.
const WAYS_OF_WORKING = [
  { k: "Week 1", t: "Assess", d: "We map the tasks that take the most time." },
  { k: "Week 1–2", t: "Design", d: "You approve every rule and message." },
  { k: "Week 2–4", t: "Build", d: "Connected to your tools, shadow-tested first." },
  { k: "Ongoing", t: "Run", d: "Monitored by us, adjusted as needed." },
];

function Crumb({ title }: { title: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-[#4B5563]">
      <a href="/how-it-works" className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111827]">
        <ArrowLeft size={14} aria-hidden="true" />
        How it works
      </a>
      <ChevronRight size={13} aria-hidden="true" className="opacity-60" />
      <span aria-current="page" className="text-[#111827]">{title}</span>
    </nav>
  );
}

function FlowBox({ n, label, text }: { n: string; label: string; text: string }) {
  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
      <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">{n} · {label}</p>
      <p className="mt-2 text-[15px] font-medium leading-snug text-[#111827]">{text}</p>
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex items-center justify-center text-[#3f37a2]" aria-hidden="true">
      <ChevronRight size={22} className="hidden lg:block" />
      <ChevronRight size={22} className="rotate-90 lg:hidden" />
    </div>
  );
}

export default function ServiceDetailPage({ service: s }: { service: ServiceDetail }) {
  return (
    <div>
      <PageIntro
        crumb={<Crumb title={s.title} />}
        eyebrow={`How it works · ${s.title}`}
        title={<>{s.headline} <Accent>{s.headlineAccent}</Accent>.</>}
        lead={s.lead}
        actions={<><PrimaryLink href="/contact?topic=automation">Free Automation Assessment</PrimaryLink><SecondaryLink href="/use-cases">See examples</SecondaryLink></>}
        aside={
          s.agent ? (
            <AgentFlowCard inputs={s.agent.tools} outputs={s.agent.done} />
          ) : (
            <div className="overflow-hidden rounded-[22px] border border-[#E5E7EB]">
              <ServicePhoto slug={s.slug} alt={s.alt} priority sizes="(min-width: 1024px) 480px, 100vw" />
            </div>
          )
        }
      />

      {/* 1. How it works */}
      <section id="architecture" className="cytron-on-dark py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
          <Eyebrow>1 · How it works</Eyebrow>
          <Heading>One agent, on our servers, <Accent>inside your tools</Accent>.</Heading>
          </Reveal>
          <Reveal className="mt-8 rounded-2xl border border-[#E0E7FF] bg-[#F5F7FF] p-4 sm:p-5">
            <p className="mb-4 flex items-center gap-2 text-[13px] font-semibold text-[#111827]">
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-[#374151]"><Server size={14} aria-hidden="true" /></span>
              Your agent, hosted on Cytron&apos;s own servers
            </p>
            <div className="grid items-stretch gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
              <FlowBox n="1" label="Trigger" text={s.flow.trigger} />
              <Arrow />
              <FlowBox n="2" label="Rules" text={s.flow.rules} />
              <Arrow />
              <FlowBox n="3" label="Actions" text={s.flow.action} />
            </div>
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[14px] leading-relaxed text-amber-900">
              <span className="font-semibold">A person in the loop.</span> Anything unclear or outside the rules is held for a person.
            </p>
          </Reveal>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4B5563]">
            Each client&apos;s agent runs separately from every other client&apos;s, with full logs, and we monitor it for you.
          </p>
          <Reveal className="mt-10"><AgentLoop /></Reveal>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="How we work with you">
            {WAYS_OF_WORKING.map((w, i) => (
              <Reveal as="li" key={w.t} delay={i * 0.07} className="rounded-xl border border-[#E5E7EB] bg-white p-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#3f37a2] text-[11px] font-semibold text-white">{i + 1}</span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4B5563]">{w.k}</span>
                </div>
                <h3 className="mt-2.5 text-[16px] font-semibold text-[#111827]">{w.t}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-[#4B5563]">{w.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 2. What we automate */}
      <section id="tasks" className="cytron-on-dark py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
          <Eyebrow>2 · What we automate</Eyebrow>
          <Heading>The repetitive work, <Accent>task by task</Accent>.</Heading>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {s.tasks.map((t, i) => (
              <Reveal as="li" key={t.t} delay={(i % 2) * 0.07} className="rounded-xl border border-[#E5E7EB] bg-white p-5">
                <h3 className="text-[16px] font-semibold text-[#111827]">{t.t}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#4B5563]">{t.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. What improves */}
      <section id="improves" className="cytron-on-dark py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
          <Eyebrow>3 · What improves</Eyebrow>
          <Heading>What changes <Accent>for your business</Accent>.</Heading>
          </Reveal>
          <Reveal as="ul" className="mt-8 grid gap-3 sm:grid-cols-2">
            {s.improves.map((b) => (
              <li key={b} className="flex items-center gap-3 text-[16px] font-medium text-[#111827]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"><Check size={16} aria-hidden="true" /></span>
                {b}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <div className="pb-16 lg:pb-0">
        <CtaBand secondary={{ href: "/how-it-works", label: "How it works" }} />
      </div>
    </div>
  );
}
