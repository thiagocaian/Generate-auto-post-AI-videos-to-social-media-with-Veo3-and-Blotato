"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { track } from "@vercel/analytics";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Check, ChevronRight, Eye, Plus, ScrollText, ShieldCheck, UserCheck } from "lucide-react";
import { AI_AGENTS_MEDIA, type MediaSlot } from "@/lib/ai-agents-media";

/* ------------------------------------------------------------------ copy -- */

const HERO = {
  eyebrow: "Cytron automation · AI agents",
  title: "Ever thought about having more time for your business, and fewer repetitive tasks in the way?",
  lead: "At Cytron, we build AI agents tailored to the way your business runs.",
};

const FEATURES = [
  {
    slot: AI_AGENTS_MEDIA.checks,
    t: "Every order checked before it goes out.",
    d: "Your agents check orders, addresses, weights and stock information before sending everything to Starshipit and your other systems.",
  },
  {
    slot: AI_AGENTS_MEDIA.allDay,
    t: "Checks that run 24 hours a day.",
    d: "The agents take care of these checks around the clock, 24 hours a day, so nothing waits for someone to get to it.",
  },
  {
    slot: AI_AGENTS_MEDIA.control,
    t: "Your team stays in control.",
    d: "While the agents do the checking, your team gets the alerts and approves whatever needs approving.",
  },
  {
    slot: AI_AGENTS_MEDIA.time,
    t: "Time back for the work that matters.",
    d: "Your team gains time to organise products and improve the operation.",
  },
  {
    slot: AI_AGENTS_MEDIA.agents,
    t: "Up to 10 agents, one lead agent.",
    d: "Up to 10 agents coordinated by a lead agent, in an isolated and secure architecture.",
  },
];

// Existing site copy (home page security list), reused as the "everything else" grid.
const ESSENTIALS = [
  { icon: ShieldCheck, t: "Isolated by client", d: "Each client runs in an isolated environment on our own servers." },
  { icon: Eye, t: "Read-only first", d: "Every automation starts by watching, not acting." },
  { icon: UserCheck, t: "Human approval on exceptions", d: "Anything unusual is held for a person, with the context they need." },
  { icon: ScrollText, t: "Full logs and audit trail", d: "Every decision is recorded, so you can see what ran and why." },
];

// Split of the narrative itself: what the agents do and what your team does.
const SPLIT = [
  {
    k: "Your AI agents",
    t: "Handle the checks",
    d: "Tailored to your business and working 24 hours a day.",
    points: [
      "Check orders and addresses",
      "Check weights and stock information",
      "Send everything to Starshipit and your other systems",
      "Up to 10 agents, coordinated by a lead agent",
    ],
    dark: true,
  },
  {
    k: "Your team",
    t: "Stays in control",
    d: "With more time for the work that grows the business.",
    points: [
      "Receives the alerts",
      "Approves whatever needs approving",
      "Organises products",
      "Improves the operation",
    ],
    dark: false,
  },
];

// Existing site copy (pricing FAQ and home security list).
const FAQ = [
  { q: "Do I need to change the software I use?", a: "No. We connect to what you already use: your store, warehouse system, accounting, email and chat." },
  { q: "What if the automation gets something wrong?", a: "It is built to stop rather than guess. Anything outside the rules is held for a person, and every decision is logged." },
  { q: "Where do the agents run?", a: "Each client runs in an isolated environment on our own servers." },
  { q: "How long until it runs?", a: "A first workflow usually goes from assessment to shadow test in a few weeks, depending on access to your systems." },
  { q: "Is there a lock-in contract?", a: "Your workflows, your data, your accounts. No black box and no lock-in." },
  { q: "Is it only for one type of business?", a: "No. We work with trade and wholesale, e-commerce, and warehouse and fulfilment operations. If a task follows the same steps every time, it can usually run on its own." },
];

const CLOSING = {
  statement: "Cytron is here to add to your team.",
  cta: "Let's talk about what we can automate in your business.",
  button: "Free Automation Assessment",
};

/* --------------------------------------------------------------- motion -- */

const EASE = [0.22, 1, 0.36, 1] as const;

/** Scroll reveal. Reduced motion: start visible (initial false) and still
 *  animate to the visible state, never drop the props. */
function reveal(reduced: boolean, delay = 0, y = 28) {
  return {
    initial: reduced ? (false as const) : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: reduced ? { duration: 0 } : { duration: 0.7, delay, ease: EASE },
  };
}

/** True only on devices with a real hovering pointer (mouse / trackpad). */
function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}

/** Pointer position over an element, normalised to -1..1 from its centre and
 *  smoothed with a spring. Stays at 0 on touch or with reduced motion. */
function usePointerField(ref: React.RefObject<HTMLElement | null>, enabled: boolean) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 20, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 120, damping: 20, mass: 0.6 });
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) {
      px.set(0);
      py.set(0);
      return;
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      px.set(Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)));
      py.set(Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)));
    };
    const leave = () => {
      px.set(0);
      py.set(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [ref, enabled, px, py]);
  return { x: sx, y: sy };
}

/** Maps a -1..1 field value to a pixel offset. */
function useShift(v: MotionValue<number>, px: number) {
  return useTransform(v, (n) => n * px);
}

/** Button that leans towards the cursor and springs back when it leaves. */
function Magnetic({ children, enabled, strength = 0.3 }: { children: React.ReactNode; enabled: boolean; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  return (
    <motion.span
      ref={ref}
      data-magnetic
      className="inline-flex"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (!enabled || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/* ----------------------------------------------------------- primitives -- */

const BTN_LIGHT =
  "inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0A0038] transition-colors hover:bg-[#F9D6F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const BTN_GHOST =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const BTN_NAVY =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#0A0038] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1b1260] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0038]";

function AssessmentLink({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <a href="/contact" onClick={() => track("lead_audit_started")} className={className}>
      {children}
      <ChevronRight size={16} aria-hidden="true" />
    </a>
  );
}

/** Rounded image frame. Shows the real image once `slot.src` is set in
 *  lib/ai-agents-media.ts, otherwise a labelled navy/lavender placeholder. */
function MediaFrame({ slot, className = "", priority = false, sizes }: { slot: MediaSlot; className?: string; priority?: boolean; sizes: string }) {
  return (
    <div
      data-slot={slot.id}
      className={`relative w-full overflow-hidden rounded-[20px] border border-[#D9D4F0]/40 bg-[#0A0038] sm:rounded-[28px] ${className}`}
      style={{ aspectRatio: `${slot.aspect.w} / ${slot.aspect.h}` }}
    >
      {slot.src ? (
        <Image src={slot.src} alt={slot.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div role="img" aria-label={`Image coming soon: ${slot.alt}`} className="absolute inset-0 flex items-center justify-center">
          <div className="absolute inset-3 rounded-[14px] border border-dashed border-[#D9D4F0]/35 sm:inset-5 sm:rounded-[20px]" aria-hidden="true" />
          <div className="relative px-6 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E0C6F4]">Image slot</p>
            <p className="mt-2 text-sm font-medium text-white sm:text-base">{slot.label}</p>
            <p className="mt-1 text-xs text-[#D9D4F0]">
              {slot.aspect.w}:{slot.aspect.h} · {slot.exportPx.w}×{slot.exportPx.h}px
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------- sections -- */

function Hero({ reduced, fine }: { reduced: boolean; fine: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const field = usePointerField(sectionRef, fine && !reduced);
  const textX = useShift(field.x, -6);
  const textY = useShift(field.y, -4);
  const frameX = useShift(field.x, 16);
  const frameY = useShift(field.y, 10);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [0.9, 1]);

  return (
    <section ref={sectionRef} className="cytron-page-intro relative overflow-hidden" aria-labelledby="ai-agents-title">
      <div className="cytron-hero-bg" aria-hidden="true" />
      <div className="cytron-page-intro-scrim" aria-hidden="true" />
      {/* Centred copy sits over the light side of the wave art too, so a soft
          navy wash behind the text column keeps it AA. */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
        style={{ background: "radial-gradient(60% 520px at 50% 300px, rgba(10,0,56,0.9) 0%, rgba(10,0,56,0.75) 45%, rgba(10,0,56,0) 100%)" }}
      />
      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-16 pt-16 text-center sm:pb-24 sm:pt-24">
        <motion.div style={{ x: textX, y: textY }}>
          <motion.p {...reveal(reduced, 0, 12)} className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E0C6F4]">
            {HERO.eyebrow}
          </motion.p>
          <motion.h1
            id="ai-agents-title"
            {...reveal(reduced, 0.05, 16)}
            className="mx-auto max-w-4xl text-[clamp(2rem,5.6vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-white"
          >
            {HERO.title}
          </motion.h1>
          <motion.p {...reveal(reduced, 0.12, 16)} className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-[#D9D4F0] sm:text-lg">
            {HERO.lead}
          </motion.p>
          <motion.div {...reveal(reduced, 0.18, 16)} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Magnetic enabled={fine && !reduced}>
              <AssessmentLink className={BTN_LIGHT}>Free Automation Assessment</AssessmentLink>
            </Magnetic>
            <Magnetic enabled={fine && !reduced}>
              <a href="#how-agents-work" className={BTN_GHOST}>See what the agents do</a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div ref={frameRef} {...reveal(reduced, 0.25, 40)} className="mx-auto mt-14 max-w-[1152px] sm:mt-20">
          <motion.div style={{ x: frameX, y: frameY, scale }} className="will-change-transform">
            <MediaFrame slot={AI_AGENTS_MEDIA.hero} priority sizes="(min-width: 1200px) 1152px, 100vw" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/** Sticky feature list: on desktop the text steps scroll past a pinned frame
 *  that swaps to each step's image. On smaller screens every step shows its
 *  own frame above the text. */
function Features({ reduced, fine }: { reduced: boolean; fine: boolean }) {
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const field = usePointerField(stageRef, fine && !reduced);
  const fx = useShift(field.x, 12);
  const fy = useShift(field.y, 12);

  return (
    <section id="how-agents-work" className="scroll-mt-24 bg-white py-20 sm:py-28" aria-label="What the agents do">
      <div ref={stageRef} className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <ol className="lg:py-[18vh]">
          {FEATURES.map((f, i) => (
            <motion.li
              key={f.slot.id}
              onViewportEnter={() => setActive(i)}
              viewport={{ amount: 0.6 }}
              className="flex flex-col justify-center py-8 lg:min-h-[64vh] lg:py-0"
            >
              <motion.div {...reveal(reduced, 0, 20)} className="lg:hidden">
                <MediaFrame slot={f.slot} sizes="(min-width: 640px) 640px, 100vw" />
              </motion.div>
              <motion.div
                {...reveal(reduced, 0.05, 20)}
                className={`mt-6 transition-opacity duration-500 lg:mt-0 ${active === i ? "lg:opacity-100" : "lg:opacity-35"}`}
              >
                <p className="mb-3 text-xs font-semibold tabular-nums tracking-[0.16em] text-[#3f37a2]">
                  {String(i + 1).padStart(2, "0")} / {String(FEATURES.length).padStart(2, "0")}
                </p>
                <h3 className="text-[24px] font-semibold leading-snug tracking-tight text-[#0f1222] sm:text-[30px]">{f.t}</h3>
                <p className="mt-3 max-w-md text-[16px] leading-relaxed text-[#4b5067] sm:text-[17px]">{f.d}</p>
              </motion.div>
            </motion.li>
          ))}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-[calc(50vh-228px)]">
            <motion.div style={{ x: fx, y: fy }} className="relative will-change-transform">
              {/* Sizing ghost keeps the 4:3 box; the active frame fades in over it. */}
              <div className="invisible">
                <MediaFrame slot={FEATURES[0].slot} sizes="1px" />
              </div>
              <AnimatePresence initial={false}>
                <motion.div
                  key={FEATURES[active].slot.id}
                  className="absolute inset-0"
                  initial={reduced ? false : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={reduced ? { duration: 0 } : { duration: 0.55, ease: EASE }}
                >
                  <MediaFrame slot={FEATURES[active].slot} sizes="(min-width: 1200px) 688px, 55vw" />
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <div className="mt-5 flex justify-center gap-2" aria-hidden="true">
              {FEATURES.map((f, i) => (
                <span
                  key={f.slot.id}
                  className={`h-1.5 rounded-full transition-all duration-500 ${active === i ? "w-8 bg-[#0A0038]" : "w-1.5 bg-[#c9c5e6]"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TiltCard({ children, className, fine, reduced, delay }: { children: React.ReactNode; className: string; fine: boolean; reduced: boolean; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const field = usePointerField(ref, fine && !reduced);
  const x = useShift(field.x, 6);
  const y = useShift(field.y, 6);
  return (
    <motion.div ref={ref} {...reveal(reduced, delay)} className={className}>
      <motion.div style={{ x, y }} className="h-full">
        {children}
      </motion.div>
    </motion.div>
  );
}

function Essentials({ reduced, fine }: { reduced: boolean; fine: boolean }) {
  return (
    <section className="bg-[#f6f5ff] py-20 sm:py-28" aria-labelledby="essentials-title">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div {...reveal(reduced)} className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#4b5067]">Built in from day one</p>
          <h2 id="essentials-title" className="text-[28px] font-semibold leading-snug tracking-tight text-[#0f1222] sm:text-[40px]">
            An isolated and secure architecture.
          </h2>
        </motion.div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ESSENTIALS.map((e, i) => (
            <TiltCard
              key={e.t}
              fine={fine}
              reduced={reduced}
              delay={i * 0.06}
              className="group rounded-[20px] border border-[#e7e6f0] bg-white p-6 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#c9c5e6] hover:shadow-[0_18px_40px_-24px_rgba(10,0,56,0.35)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A0038] text-white">
                <e.icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[17px] font-semibold text-[#0f1222]">{e.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#4b5067]">{e.d}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Split({ reduced, fine }: { reduced: boolean; fine: boolean }) {
  return (
    <section className="relative overflow-hidden bg-[#0A0038] py-20 sm:py-28" aria-labelledby="split-title">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div {...reveal(reduced)} className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E0C6F4]">Agents and people, side by side</p>
          <h2 id="split-title" className="text-[28px] font-semibold leading-snug tracking-tight text-white sm:text-[40px]">
            The agents check. Your team decides.
          </h2>
        </motion.div>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {SPLIT.map((s, i) => (
            <TiltCard
              key={s.k}
              fine={fine}
              reduced={reduced}
              delay={i * 0.08}
              className={`rounded-[28px] border p-8 transition-transform duration-300 hover:-translate-y-1 sm:p-10 ${
                s.dark ? "border-white/15 bg-white/[0.06]" : "border-transparent bg-white"
              }`}
            >
              <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${s.dark ? "text-[#E0C6F4]" : "text-[#3f37a2]"}`}>{s.k}</p>
              <h3 className={`mt-3 text-[26px] font-semibold tracking-tight ${s.dark ? "text-white" : "text-[#0f1222]"}`}>{s.t}</h3>
              <p className={`mt-2 text-[16px] leading-relaxed ${s.dark ? "text-[#D9D4F0]" : "text-[#4b5067]"}`}>{s.d}</p>
              <ul className="mt-7 space-y-3">
                {s.points.map((p) => (
                  <li key={p} className={`flex gap-3 text-[15px] leading-relaxed ${s.dark ? "text-white" : "text-[#0f1222]"}`}>
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${s.dark ? "bg-white text-[#0A0038]" : "bg-[#0A0038] text-white"}`}>
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing({ reduced, fine }: { reduced: boolean; fine: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const field = usePointerField(ref, fine && !reduced);
  const x = useShift(field.x, 14);
  const y = useShift(field.y, 8);
  return (
    <section className="bg-white py-20 sm:py-28" aria-labelledby="closing-title">
      <div ref={ref} className="mx-auto max-w-6xl px-5 text-center">
        <motion.h2 id="closing-title" {...reveal(reduced)} className="mx-auto max-w-3xl text-[30px] font-semibold leading-tight tracking-tight text-[#0f1222] sm:text-[48px]">
          {CLOSING.statement}
        </motion.h2>
        <motion.p {...reveal(reduced, 0.08)} className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-[#4b5067] sm:text-lg">
          {CLOSING.cta}
        </motion.p>
        <motion.div {...reveal(reduced, 0.14)} className="mt-9 flex justify-center">
          <Magnetic enabled={fine && !reduced}>
            <AssessmentLink className={BTN_NAVY}>{CLOSING.button}</AssessmentLink>
          </Magnetic>
        </motion.div>
        <motion.div {...reveal(reduced, 0.2, 40)} className="mx-auto mt-14 max-w-[1152px]">
          <motion.div style={{ x, y }} className="will-change-transform">
            <MediaFrame slot={AI_AGENTS_MEDIA.closing} sizes="(min-width: 1200px) 1152px, 100vw" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Faq({ reduced }: { reduced: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-[#f6f5ff] py-20 sm:py-28" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <motion.h2 id="faq-title" {...reveal(reduced)} className="text-[28px] font-semibold leading-snug tracking-tight text-[#0f1222] sm:text-[40px]">
          Answers to your top questions
        </motion.h2>
        <motion.div {...reveal(reduced, 0.06)} className="divide-y divide-[#dcd9ee] border-y border-[#dcd9ee]">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-[16px] font-semibold text-[#0f1222] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0038] sm:text-[17px]"
                  >
                    {f.q}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={reduced ? { duration: 0 } : { duration: 0.3, ease: EASE }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0A0038] text-white"
                      aria-hidden="true"
                    >
                      <Plus size={16} />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduced ? { height: 0, opacity: 0, transition: { duration: 0 } } : { height: 0, opacity: 0 }}
                      transition={reduced ? { duration: 0 } : { duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-5 text-[15px] leading-relaxed text-[#4b5067] sm:text-[16px]">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default function AiAgentsPage() {
  const reduced = useReducedMotion() === true;
  const fine = useFinePointer();
  return (
    <>
      <Hero reduced={reduced} fine={fine} />
      <Features reduced={reduced} fine={fine} />
      <Essentials reduced={reduced} fine={fine} />
      <Split reduced={reduced} fine={fine} />
      <Closing reduced={reduced} fine={fine} />
      <Faq reduced={reduced} />
    </>
  );
}
