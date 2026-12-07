"use client";

import React from "react";
import { ArrowLeft, ChevronRight, Clock, Eye, Lock, MessageSquare, Server, ShieldCheck, Sparkles, Users } from "lucide-react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { Accent, Eyebrow, Heading } from "@/components/site";
import { CARD_CLS, CtaBand, PageIntro, PrimaryLink, SecondaryLink } from "@/components/marketing/page-kit";
import { LiquidGlass } from "@/components/marketing/glass";
import ServicePhoto from "@/components/marketing/service-photo";
import { SERVICE_DETAILS, serviceHref, type ServiceDetail } from "@/lib/how-it-works-services";

const IMPROVE_ICONS = [Clock, MessageSquare, ShieldCheck, Users];

const SERVER_POINTS = [
  { icon: Server, t: "Your own workspace", d: "Your workflows run in an isolated environment on Cytron's own servers, kept apart from every other company's." },
  { icon: Sparkles, t: "Runs in the background", d: "Once live, Cytron automation keeps running without your team starting it each day." },
  { icon: Eye, t: "Monitored by Cytron", d: "We watch the flows, report in plain English and adjust the rules when something needs a change." },
  { icon: Lock, t: "A person in the loop", d: "Anything unclear or outside the rules is held for a person, with the reason written down." },
];

function Crumb({ title }: { title: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-[#D9D4F0]">
      <a href="/how-it-works" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
        <ArrowLeft size={14} aria-hidden="true" />
        How it works
      </a>
      <ChevronRight size={13} aria-hidden="true" className="opacity-60" />
      <span aria-current="page" className="text-white">{title}</span>
    </nav>
  );
}

function FlowColumn({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-[#e7e6f0] bg-white p-4">
      <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5b6078]">{label}</p>
      <ul className="mt-2.5 space-y-2">
        {items.map((i) => (
          <li key={i} className="flex gap-2 text-[14px] leading-snug text-[#1a1d33]">
            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#3f37a2]" aria-hidden="true" />
            {i}
          </li>
        ))}
      </ul>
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

/** Part 1: trigger -> rules -> actions, inside "your workspace on Cytron's servers". */
function ArchitectureDiagram({ s }: { s: ServiceDetail }) {
  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-[#d9d4f0] bg-[#f6f5ff] p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-[#0f1222]">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#e7e6f0] bg-white text-[#2e3248]"><Server size={14} aria-hidden="true" /></span>
            Your workspace, on Cytron&apos;s own servers
          </p>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">Running in the background</span>
        </div>
        <div className="grid items-stretch gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <FlowColumn label="1 · Trigger" items={s.flow.triggers} />
          <Arrow />
          <FlowColumn label="2 · Rules" items={s.flow.rules} />
          <Arrow />
          <FlowColumn label="3 · Actions" items={s.flow.actions} />
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
            <p className="text-[13px] font-semibold text-amber-900">Held for a person</p>
            <p className="mt-1 text-[13px] leading-relaxed text-amber-900">{s.flow.held.join(" · ")}. Nothing goes out on a guess.</p>
          </div>
          <div className="rounded-xl border border-[#e7e6f0] bg-white px-4 py-3">
            <p className="text-[13px] font-semibold text-[#0f1222]">Monitored by Cytron</p>
            <p className="mt-1 text-[13px] leading-relaxed text-[#4b5067]">We watch every workflow and report in plain English.</p>
          </div>
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-2" aria-label="Other companies' workspaces are separate">
        {["Another company's workspace", "Another company's workspace"].map((l, i) => (
          <div key={i} className="rounded-xl border border-dashed border-[#cfcde0] px-4 py-2.5 text-[12.5px] text-[#5b6078]">
            {l} · <span className="font-medium">kept separate</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ServiceDetailPage({ service: s }: { service: ServiceDetail }) {
  const reduced = useReducedMotionSafe();
  const others = SERVICE_DETAILS.filter((o) => o.slug !== s.slug);
  return (
    <div>
      <PageIntro
        crumb={<Crumb title={s.title} />}
        eyebrow={`How it works · ${s.title}`}
        title={<>{s.headline} <Accent>{s.headlineAccent}</Accent>.</>}
        lead={s.lead}
        actions={<><PrimaryLink href="/contact">Free Automation Assessment</PrimaryLink><SecondaryLink href="/how-it-works">How it works</SecondaryLink></>}
        aside={
          <div className="overflow-hidden rounded-[22px] border border-white/20">
            <ServicePhoto slug={s.slug} alt={s.alt} priority sizes="(min-width: 1024px) 480px, 100vw" />
          </div>
        }
      />

      {/* Part 1: how the architecture works */}
      <section id="architecture" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>1 · How Cytron works</Eyebrow>
          <Heading>Trigger, rules, actions. <Accent>Running on our servers</Accent>.</Heading>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#4b5067]">
            Each workflow starts with something that happens in your business, follows rules you&apos;ve approved, and then does the repetitive work. It runs in the background for your company only, and a person steps in for anything unusual.
          </p>
          <div className="mt-10"><ArchitectureDiagram s={s} /></div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVER_POINTS.map(({ icon: Icon, t, d }) => (
              <div key={t} className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#e7e6f0] bg-white text-[#2e3248]"><Icon size={18} aria-hidden="true" /></div>
                <div><h3 className="text-[15px] font-semibold text-[#0f1222]">{t}</h3><p className="mt-1 text-[14px] leading-relaxed text-[#4b5067]">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Part 2: task by task */}
      <section id="tasks" className="bg-[#F6F4FA] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>2 · The repetitive work</Eyebrow>
          <Heading>How it handles the work, <Accent>task by task</Accent>.</Heading>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#4b5067]">
            The repetitive {s.title.toLowerCase()} work we typically see, and what Cytron automation does about it. Tools we connect to: {s.tools}.
          </p>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {s.tasks.map((t, i) => (
              <li key={t.t} className="h-full">
                <LiquidGlass reduced={reduced} lite className="h-full" panelClassName="p-5 sm:p-6" sheenDelay={`${(i % 3) * 0.8 + 0.6}s`}>
                  <h3 className="text-[17px] font-semibold text-[#0f1222]">{t.t}</h3>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5b6078]">Today</p>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-[#4b5067]">{t.before}</p>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3f37a2]">With Cytron automation</p>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-[#1a1d33]">{t.how}</p>
                </LiquidGlass>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How Cytron works with you: Assess, Design, Build, Run */}
      <section id="process" className="cytron-band-navy py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow dark>How we work with you</Eyebrow>
          <Heading dark>Assess, design, build, run. <Accent>One step at a time</Accent>.</Heading>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((st, i) => (
              <li key={st.id} className={`${CARD_CLS} flex flex-col`}>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#3f37a2] text-[11px] font-semibold text-white">{i + 1}</span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4b5067]">{st.kicker}</span>
                </div>
                <h3 className="mt-3 text-[18px] font-semibold text-[#0f1222]">{st.label}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#4b5067]">{st.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Part 3: how it improves the business */}
      <section id="improves" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>3 · What improves</Eyebrow>
          <Heading>How it improves <Accent>the way you work</Accent>.</Heading>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {s.improves.map((b, i) => {
              const Icon = IMPROVE_ICONS[i % IMPROVE_ICONS.length];
              return (
                <div key={b.t} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#e7e6f0] bg-white text-[#2e3248]"><Icon size={18} aria-hidden="true" /></div>
                  <div><h3 className="text-lg font-semibold text-[#0f1222]">{b.t}</h3><p className="mt-1 text-[15px] leading-relaxed text-[#4b5067]">{b.d}</p></div>
                </div>
              );
            })}
          </div>
          <p className="mt-10 max-w-2xl text-[15px] leading-relaxed text-[#4b5067]">
            You own your workflows, your data and your accounts. Every step can be switched off and handed back to your team at any time.
          </p>
        </div>
      </section>

      {/* Other services */}
      <section aria-label="Other services" className="bg-[#F6F4FA] py-14">
        <div className="mx-auto max-w-6xl px-5">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#4b5067]">Other kinds of business</p>
          <div className="flex flex-wrap gap-2">
            {others.map((o) => (
              <a key={o.slug} href={serviceHref(o.slug)} className="rounded-md border border-[#e7e6f0] bg-white px-4 py-2 text-sm font-medium text-[#2e3248] transition-colors hover:border-slate-300 hover:text-[#0f1222]">{o.title}</a>
            ))}
          </div>
        </div>
      </section>

      <div className="pb-16 lg:pb-0">
        <CtaBand secondary={{ href: "/how-it-works", label: "How it works" }} />
      </div>
    </div>
  );
}
