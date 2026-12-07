"use client";

import React from "react";
import Image from "next/image";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { Eye, Lock, MessageSquare, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import { Accent, Eyebrow, Heading } from "@/components/site";
import ScrollSteps, { type ScrollStep } from "@/components/marketing/scroll-steps";
import { BuildFlow, ProcessMap, RulesCard, RunStatus } from "@/components/marketing/ui-fragments-more";
import { CtaBand, PageIntro, PrimaryLink, SecondaryLink } from "@/components/marketing/page-kit";
import { LiquidGlass } from "@/components/marketing/glass";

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
  {
    t: "Isolated by client",
    d: "Each client runs in an isolated environment on our own servers, so one company's workflows stay apart from another's.",
  },
  {
    t: "Runs in the background",
    d: "Once a workflow is live, Cytron automation keeps it running in the background — your team doesn't have to start it each day.",
  },
  {
    t: "Managed and monitored by Cytron",
    d: "We watch the flows, report in plain English, and adjust the rules when something needs a change.",
  },
  {
    t: "A person in the loop",
    d: "If something is out of the ordinary, it's held for a person, with the reason written down.",
  },
];

const PRINCIPLES = [
  { icon: ShieldCheck, t: "Rules decide, AI assists", d: "Prices, dates and amounts come from rules you can check. AI writes the messages and helps with judgment calls." },
  { icon: Eye, t: "Read-only first", d: "Every automation starts by watching, not acting. You see its decisions before it makes any." },
  { icon: Lock, t: "Nothing goes out on a guess", d: "Unclear request? Missing detail? It's held for a person, with the reason written down." },
  { icon: RotateCcw, t: "One click back to manual", d: "Every step can be switched off and handed back to your team at any time." },
  { icon: MessageSquare, t: "Sounds like you", d: "Every message is written in your tone and approved by you before it goes live." },
  { icon: Sparkles, t: "You own it", d: "Your workflows, your data, your accounts. No black box and no lock-in." },
];

/*
 * UNLICENSED Magnific / Freepik preview stills, for this preview deployment only.
 * Do not publish to production until Thiago has downloaded the licensed free
 * versions from Magnific (Freepik) and replaced the files in public/how-it-works/.
 */
const SERVICES = [
  {
    slug: "office",
    title: "Office / admin",
    copy: "Missed calls and messages, bookings, reminders, invoices and lead capture — the repetitive office work, with anything unusual held for a person.",
    alt: "Two people reviewing documents together at an office desk",
  },
  {
    slug: "trade",
    title: "Trade",
    copy: "The office work behind a trade business: missed calls, bookings, follow-up and invoices, connected to the tools you already use.",
    alt: "Two people at a warehouse desk, one on the phone, looking over a laptop",
  },
  {
    slug: "wholesale",
    title: "Wholesale",
    copy: "Repeat admin around stock, orders and invoices, so the team isn't re-typing the same details.",
    alt: "A person taking a carton from a rack in a wholesale warehouse",
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    copy: "Order admin, invoices and dispatch paperwork, with unusual cases held for a person.",
    alt: "Two people in a packing area discussing a tablet next to cartons",
  },
  {
    slug: "warehouse",
    title: "Warehouse / fulfilment",
    copy: "Stock checks, order paperwork and dispatch admin, running in the background on our servers.",
    alt: "A warehouse worker scanning a carton, with a colleague checking stock",
  },
  {
    slug: "ndis",
    title: "NDIS",
    copy: "For NDIS providers, Cytron automation can take care of repetitive admin such as bookings, rostering reminders and invoices. Anything unusual is held for a person.",
    alt: "A support worker sitting with a person at a kitchen table",
  },
] as const;

function ServicePhoto({ slug, alt }: { slug: string; alt: string }) {
  // Photos stay in document flow at opacity 1. No whileInView fade, so they
  // are visible on first paint without depending on an IntersectionObserver.
  // Companion AVIF files live next to the WebP sources in public/how-it-works/.
  return (
    <Image
      src={`/how-it-works/${slug}.webp`}
      alt={alt}
      width={626}
      height={417}
      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
      className="block h-auto w-full object-cover"
      loading="lazy"
    />
  );
}

export default function HowPage() {
  const reduced = useReducedMotionSafe();
  return (
    <div>
      <PageIntro
        eyebrow="How it works"
        title={<>We map the work, build the workflow, and run it <Accent>on our servers</Accent>.</>}
        lead={<>Cytron specialises in repetitive office tasks for trade, wholesale, <span className="whitespace-nowrap">e-commerce</span>, warehouse operations and NDIS providers. We sit with you, build the workflow, and run Cytron automation in the background on our own servers — each company&apos;s flows kept apart from the others.</>}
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
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#D9D4F0]">
              From mapping a repetitive task to going live, we work with you at every step. Nothing acts on its own until you&apos;ve seen it work.
            </p>
          </div>
        }
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>On our servers</Eyebrow>
            <Heading>Each company&apos;s workflows run independently, <Accent>on our own servers</Accent>.</Heading>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4b5067]">
              Cytron automation runs in the background on our own servers. We manage and monitor each company&apos;s flows, kept apart from other clients.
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

      <section id="services" className="bg-[#F6F4FA] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Who it&apos;s for</Eyebrow>
          <Heading>The same kind of office work, <Accent>across different businesses</Accent>.</Heading>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#4b5067]">
            Cytron automation handles the repetitive admin — enquiries, bookings, invoices and the like — for the kinds of operations below.
          </p>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.slug} className="overflow-hidden rounded-[22px] border border-[#e7e6f0] bg-white">
                <ServicePhoto slug={s.slug} alt={s.alt} />
                <div className="px-5 pb-6 pt-5">
                  <h3 className="text-lg font-semibold text-[#0f1222]"><span className="whitespace-nowrap">{s.title}</span></h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#4b5067]">{s.copy}</p>
                </div>
              </li>
            ))}
          </ul>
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
