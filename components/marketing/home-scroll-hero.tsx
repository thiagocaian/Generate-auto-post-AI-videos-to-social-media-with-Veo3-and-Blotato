"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Play } from "lucide-react";
import { track } from "@vercel/analytics";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { useSiteNavigate } from "@/components/page-transition";
import HeroArchitecture, { SERVICE_NODE_COUNT } from "@/components/marketing/ai-agents-architecture";
import { SERVICE_DETAILS, serviceHref, type ServiceSlug } from "@/lib/how-it-works-services";

/*
 * Home hero: the /ai-agents 3D architecture, reused, without a scroll-pinned track.
 *
 * The page scrolls normally. Once the diagram is in view it autoplays: the
 * Cytron server first, then each of the six services, then all lit, then loop.
 * The side card (under the diagram on small screens) stays in sync. Hover,
 * focus or a hidden tab pauses the loop; a click on a node or a progress bar
 * jumps to that step. Reduced motion: one static frame, everything lit, no loop.
 *
 * Card copy leads with the client's pain, then what Cytron automation does.
 * No invented numbers, clients or guarantees.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const LAST_STEP = SERVICE_NODE_COUNT; // 6 = all lit
const INTRO_MS = 4000;
const SERVICE_MS = 3500;
const END_MS = 4000;

const BTN_LIGHT =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-[#0A0038] transition-colors hover:bg-[#F9D6F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const BTN_GHOST =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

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

function HeroCopy({ reduced, center, headingId }: { reduced: boolean; center: boolean; headingId?: string }) {
  const [email, setEmail] = useState("");
  const navigate = useSiteNavigate();
  const inputId = useId();
  const rise = (delay: number) => ({
    initial: reduced ? (false as const) : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: reduced ? { duration: 0 } : { duration: 0.6, delay, ease: EASE },
  });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(email ? `/contact?email=${encodeURIComponent(email)}` : "/contact");
  };
  const align = center ? "items-center text-center" : "items-start text-left";
  return (
    <div className={`flex flex-col ${align}`}>
      <motion.p {...rise(0)} className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#E0C6F4]">
        Specialists in repetitive office tasks
      </motion.p>
      <motion.h1
        id={headingId}
        {...rise(0)}
        className="max-w-[20.5em] text-[clamp(1.85rem,7vw,2.5rem)] font-semibold leading-[1.12] tracking-tight text-white lg:text-[2.6rem] xl:text-[2.85rem]"
      >
        Ever thought about having{" "}
        <br className="hidden lg:inline" />
        more time for your business,{" "}
        <br />
        and fewer repetitive tasks in the way?
      </motion.h1>
      <motion.p {...rise(0.06)} className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#D9D4F0] sm:text-lg">
        Cytron specialises in automating repetitive office tasks for trade, wholesale, e-commerce and warehouse operations — in the background, on our own servers.
      </motion.p>
      <motion.form
        onSubmit={onSubmit}
        {...rise(0.12)}
        className="mt-8 flex w-full max-w-md items-center rounded-full border border-[#e7e6f0] bg-white p-1.5 shadow-sm"
      >
        <label htmlFor={inputId} className="sr-only">
          Work email
        </label>
        <input
          id={inputId}
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Enter your work email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-sm text-[#0f1222] outline-none placeholder:text-[#4b5067] sm:px-4"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-[#3f37a2] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#352e8c] sm:px-5 sm:text-sm"
        >
          Free Assessment
        </button>
      </motion.form>
      <motion.a
        href="#hero-story"
        {...rise(0.18)}
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#E0C6F4] transition-colors hover:text-white"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#E0C6F4]/70 text-[#E0C6F4]">
          <Play size={11} fill="currentColor" />
        </span>
        See Cytron in action
      </motion.a>
    </div>
  );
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
      className="scroll-mt-28 flex flex-col gap-4"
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
        className="relative w-full shrink-0 overflow-hidden rounded-[22px] border border-white/10 lg:min-w-0 lg:flex-1"
        style={{ aspectRatio: "1230 / 880" }}
      >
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
      </div>
      <StoryCaption
        step={displayStep}
        reduced={reduced}
        onJump={reduced ? undefined : setStep}
        className="w-full"
      />
    </div>
  );
}

export default function HomeScrollHero() {
  const reduced = useReducedMotionSafe();
  const fine = useFinePointer();

  return (
    <section id="hero" aria-labelledby="home-title" className="relative overflow-hidden bg-[#0A0038]">
      <div className="cytron-hero-bg" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-5 pb-12 pt-14 xl:min-h-[calc(100svh-4rem)] xl:flex-row xl:items-center xl:gap-10 xl:py-12">
        <div className="xl:w-[42%] xl:shrink-0">
          <HeroCopy reduced={reduced} center={false} headingId="home-title" />
        </div>
        <div className="xl:min-w-0 xl:flex-1">
          <StoryStage reduced={reduced} fine={fine} />
          {reduced && (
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
          )}
        </div>
      </div>
    </section>
  );
}
