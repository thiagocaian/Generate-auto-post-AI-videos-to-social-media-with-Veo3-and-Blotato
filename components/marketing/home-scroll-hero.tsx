"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { track } from "@vercel/analytics";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import HeroArchitecture, { SERVICE_NODE_COUNT } from "@/components/marketing/ai-agents-architecture";
import {
  AgentsHero,
  AgentsStaticHero,
  BTN_GHOST,
  BTN_LIGHT,
  useFinePointer,
} from "@/components/marketing/agents-hero";
import ServicesStage3D from "@/components/marketing/home-three/services-stage-3d";
import { STAGED_TITLE_CLASS, StagedTitle } from "@/components/marketing/home-editorial";
import { editorialSerif } from "@/lib/fonts";
import { SERVICE_DETAILS, serviceHref, type ServiceSlug } from "@/lib/how-it-works-services";

/*
 * Home hero: the /ai-agents top is reused as-is (same component, same copy,
 * buttons, SCROLL hint and blurred diagram). Progress is driven by the intro
 * leaving the viewport — the page never pins or eats the wheel. Once the
 * intro has scrolled away, the services diagram autoplays as before: Cytron
 * server, then each of the six services, then all lit, then loop. Hover,
 * focus or a hidden tab pauses the loop; a click on a node or a progress bar
 * jumps to that step. Reduced motion: static centred typography, then a
 * static all-lit diagram.
 *
 * Card copy leads with the client's pain, then what Cytron automation does.
 * No invented numbers, clients or guarantees.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const LAST_STEP = SERVICE_NODE_COUNT; // 6 = all lit
const INTRO_MS = 4000;
const SERVICE_MS = 3500;
const END_MS = 4000;

type StoryCard = {
  step: number;
  eyebrow: string;
  pain: string;
  line: string;
  slug?: ServiceSlug;
};

/** Pain-led cards, grounded in lib/how-it-works-services.ts (line, tasks, flow, improves). */
const STORY: StoryCard[] = [
  {
    step: -1,
    eyebrow: "Cytron automation",
    pain: "Repetitive office work keeps stealing the day.",
    line: "Cytron automation runs that work in the background, on our own servers — a separate, isolated workflow for each business.",
  },
  {
    step: 0,
    eyebrow: "Office / admin",
    pain: "Calls, messages and invoices pile up faster than anyone can clear them.",
    line: "Cytron automation replies, books, reminds, invoices and saves the lead, and holds anything unusual for a person.",
    slug: "office",
  },
  {
    step: 1,
    eyebrow: "Trade",
    pain: "Every missed call on the tools is a job going to someone else.",
    line: "Cytron automation texts back, follows up the quote and sends the invoice — so the paperwork isn't waiting when you finish the job.",
    slug: "trade",
  },
  {
    step: 2,
    eyebrow: "Wholesale",
    pain: "The same order details get typed in twice — and that's how mistakes get through.",
    line: "Cytron automation takes the order in, flags low stock and raises the invoice, and holds unclear lines for a person.",
    slug: "wholesale",
  },
  {
    step: 3,
    eyebrow: "E-commerce",
    pain: "Order problems shouldn't first turn up at the packing bench.",
    line: "Cytron automation checks the order, prepares the paperwork and updates the customer before packing starts.",
    slug: "ecommerce",
  },
  {
    step: 4,
    eyebrow: "Warehouse / fulfilment",
    pain: "The shift has started, and the paperwork still isn't ready.",
    line: "Cytron automation passes clean orders to pick, prepares the labels and sends the updates before the run.",
    slug: "warehouse",
  },
  {
    step: 5,
    eyebrow: "NDIS",
    pain: "Admin eats into the time that should be with participants.",
    line: "Cytron automation takes care of the repetitive admin — enquiries, bookings, reminders and invoices — not the care. Anything unusual is held for a person.",
    slug: "ndis",
  },
  {
    step: 6,
    eyebrow: "Cytron automation",
    pain: "It's the same office pain, whatever the business.",
    line: "Six services, one Cytron server. Pick the one closest to yours, or start with a free assessment.",
  },
];

function cardAt(step: number): StoryCard {
  return STORY.find((c) => c.step === step) ?? STORY[0];
}

function dwellMs(step: number) {
  if (step < 0) return INTRO_MS;
  if (step >= LAST_STEP) return END_MS;
  return SERVICE_MS;
}


function useInView(ref: React.RefObject<HTMLElement | null>, threshold = 0.35) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return inView;
}

function useHiddenTab() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const onVis = () => setHidden(document.visibilityState === "hidden");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);
  return hidden;
}

/** Autoplay through intro → six services → all lit, then loop. */
function useStoryAutoplay(enabled: boolean) {
  const [step, setStep] = useState(-1);
  useEffect(() => {
    if (!enabled) return;
    const t = window.setTimeout(() => {
      setStep((s) => (s >= LAST_STEP ? -1 : s + 1));
    }, dwellMs(step));
    return () => window.clearTimeout(t);
  }, [enabled, step]);
  return { step, setStep };
}

function StoryCaption({
  step,
  reduced,
  onJump,
  className = "",
}: {
  step: number;
  reduced: boolean;
  onJump?: (step: number) => void;
  className?: string;
}) {
  const card = cardAt(step);
  return (
    <div className={`rounded-[22px] border border-white/10 bg-[#140a4a] p-5 text-white sm:p-6 ${className}`}>
      <motion.div
        key={step}
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduced ? { duration: 0 } : { duration: 0.35, ease: EASE }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E0C6F4]">{card.eyebrow}</p>
        <h2 className="mt-2 text-[1.35rem] font-semibold leading-snug tracking-tight sm:text-2xl">{card.pain}</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#D9D4F0]">{card.line}</p>
        {card.slug ? (
          <a
            href={serviceHref(card.slug)}
            aria-label={`See how Cytron automation works for ${card.eyebrow}`}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            See how it works
            <ChevronRight size={16} aria-hidden="true" />
          </a>
        ) : step >= LAST_STEP ? (
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/contact" onClick={() => track("lead_audit_started")} className={BTN_LIGHT}>
              Free Assessment
              <ChevronRight size={16} aria-hidden="true" />
            </a>
            <a href="#service-boxes" className={BTN_GHOST}>
              See the six services
            </a>
          </div>
        ) : null}
      </motion.div>
      <div className="mt-5 flex gap-1.5" role="tablist" aria-label="Service story">
        {SERVICE_DETAILS.map((s, i) => {
          const current = step === i;
          const done = step > i || step >= LAST_STEP;
          return (
            <button
              key={s.slug}
              type="button"
              role="tab"
              aria-selected={current}
              aria-label={s.title}
              onClick={() => onJump?.(i)}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                current ? "bg-white" : done ? "bg-[#E0C6F4]" : "bg-white/15 hover:bg-white/40"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

function StoryStage({ reduced, fine }: { reduced: boolean; fine: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef);
  const tabHidden = useHiddenTab();
  const [held, setHeld] = useState(false);
  const playing = !reduced && inView && !tabHidden && !held;
  const { step, setStep } = useStoryAutoplay(playing);
  const displayStep = reduced ? LAST_STEP : step;
  const card = cardAt(displayStep);

  const hold = () => setHeld(true);
  const release = () => setHeld(false);

  return (
    <div
      ref={wrapRef}
      id="hero-story"
      className="scroll-mt-28 flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8"
      onMouseEnter={hold}
      onMouseLeave={release}
      onFocus={hold}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) release();
      }}
    >
      <p className="sr-only" aria-live="polite">
        {card.eyebrow}: {card.pain}
      </p>
      <div
        data-arch-host
        className="relative w-full shrink-0 overflow-hidden rounded-[22px] border border-white/10 lg:w-[60%] lg:flex-none"
        style={{ aspectRatio: "1230 / 880" }}
      >
        <ServicesStage3D
          reduced={reduced}
          fine={fine}
          active={displayStep}
          visible={inView && !tabHidden}
          onSelect={reduced ? undefined : setStep}
          fallback={
            <HeroArchitecture
              reduced={reduced}
              fine={fine}
              compact
              variant="services"
              active={displayStep}
              paused={reduced || !inView}
              onSelectService={reduced ? undefined : setStep}
              className="absolute inset-0"
            />
          }
        />
      </div>
      <StoryCaption
        step={displayStep}
        reduced={reduced}
        onJump={reduced ? undefined : setStep}
        className="w-full lg:w-[40%] lg:flex-none"
      />
    </div>
  );
}

/**
 * GSAP ScrollTrigger drives the intro → story progress (no pin, no scrub
 * smoothing, so the wheel moves the page 1:1). 0 when the intro's top meets
 * the viewport top, 1 when its bottom does — same range as before. GSAP is
 * imported after hydration so it stays out of the first-load bundle.
 */
function useIntroProgress(introRef: React.RefObject<HTMLDivElement | null>) {
  const progress = useMotionValue(0);
  useEffect(() => {
    let kill: (() => void) | undefined;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      const el = introRef.current;
      if (cancelled || !el) return;
      gsap.registerPlugin(ScrollTrigger);
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => progress.set(self.progress),
        onRefresh: (self) => progress.set(self.progress),
      });
      kill = () => st.kill();
    })();
    return () => {
      cancelled = true;
      kill?.();
    };
  }, [introRef, progress]);
  return progress;
}

function ReducedStory({ reduced, fine }: { reduced: boolean; fine: boolean }) {
  return (
    <div className="mx-auto mt-10 max-w-6xl text-left">
      <StoryStage reduced={reduced} fine={fine} />
      <ul className="mt-6 space-y-3">
        {STORY.filter((c) => c.slug).map((c) => (
          <li key={c.slug}>
            <a href={serviceHref(c.slug!)} className="block rounded-xl border border-white/10 bg-[#140a4a] px-4 py-3 text-white transition-colors hover:border-white/25">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E0C6F4]">{c.eyebrow}</span>
              <span className="mt-1 block text-[15px] font-semibold leading-snug">{c.pain}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HomeScrollHero() {
  const reduced = useReducedMotionSafe();
  const fine = useFinePointer();
  const introRef = useRef<HTMLDivElement>(null);
  const progress = useIntroProgress(introRef);
  // Crossfade the intro backdrop out (and soften its bottom edge) so a second
  // sharp diagram never sits under a hard clipped seam. Progress 0 stays
  // fully opaque — the top of the page stays identical to /ai-agents.
  const introOp = useTransform(progress, [0, 0.15, 0.5], [1, 1, 0]);
  const bottomScrim = useTransform(progress, [0, 0.1, 0.35], [0, 1, 1]);
  const storyOp = useTransform(progress, [0.28, 0.58], [0, 1]);
  const storyPe = useTransform(progress, (v) => (v > 0.28 ? "auto" : "none"));

  return (
    <section id="hero" aria-labelledby="home-title" className={`relative bg-[#0A0038] ${editorialSerif.variable}`}>
      {reduced ? (
        <AgentsStaticHero
          reduced={reduced}
          fine={fine}
          headingId="home-title"
          secondaryHref="#hero-story"
          secondaryLabel="See what the agents do"
                title={<StagedTitle reduced={reduced} />}
                titleClassName={STAGED_TITLE_CLASS}
          architecture={false}
        >
          <ReducedStory reduced={reduced} fine={fine} />
        </AgentsStaticHero>
      ) : (
        <>
          <div className="lg:hidden">
            <AgentsStaticHero
              reduced={reduced}
              fine={fine}
              headingId="home-title"
              secondaryHref="#hero-story"
              secondaryLabel="See what the agents do"
                title={<StagedTitle reduced={reduced} />}
                titleClassName={STAGED_TITLE_CLASS}
              architecture={false}
            />
          </div>
          <div ref={introRef} className="relative hidden h-[calc(100svh-4rem)] lg:block">
            <motion.div className="h-full" style={{ opacity: introOp }}>
              <AgentsHero
                reduced={reduced}
                fine={fine}
                progress={progress}
                headingId="home-title"
                secondaryHref="#hero-story"
                secondaryLabel="See what the agents do"
                title={<StagedTitle reduced={reduced} />}
                titleClassName={STAGED_TITLE_CLASS}
              />
            </motion.div>
            <motion.div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[50%] bg-gradient-to-b from-transparent to-[#0A0038]"
              style={{ opacity: bottomScrim }}
              aria-hidden="true"
            />
          </div>
          <div className="relative z-10 mx-auto max-w-6xl px-5 pb-20 pt-4 lg:pb-56 lg:pt-8">
            <motion.div className="max-lg:!pointer-events-auto max-lg:!opacity-100" style={{ opacity: storyOp, pointerEvents: storyPe }}>
              <StoryStage reduced={reduced} fine={fine} />
            </motion.div>
          </div>
        </>
      )}
    </section>
  );
}
