"use client";

import React, { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import AgentReplyDemo from "@/components/marketing/agent-reply-demo";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { Check, Eye, Plus, ScrollText, ShieldCheck, UserCheck } from "lucide-react";
import { AI_AGENTS_MEDIA, type MediaSlot } from "@/lib/ai-agents-media";
import {
  HERO,
  AgentsHero,
  AgentsStaticHero,
  AssessmentLink,
  BTN_GHOST,
  BTN_LIGHT,
  Magnetic,
  useFinePointer,
} from "@/components/marketing/agents-hero";

/* ------------------------------------------------------------------ copy -- */

const FEATURES = [
  {
    id: "checks",
    nav: "Orders, addresses, weights and stock",
    slot: AI_AGENTS_MEDIA.checks,
    lead: "Orders, addresses, weights and stock are checked",
    rest: "before everything is sent to Starshipit and your other systems.",
  },
  {
    id: "all-day",
    nav: "Checks 24 hours a day",
    slot: AI_AGENTS_MEDIA.allDay,
    lead: "The agents take care of these checks 24 hours a day.",
    rest: "",
  },
  {
    id: "control",
    nav: "Your team stays in control",
    slot: AI_AGENTS_MEDIA.control,
    lead: "Your team stays in control.",
    rest: "They get alerts and approve whatever needs approving.",
  },
  {
    id: "time",
    nav: "Time to organise products",
    slot: AI_AGENTS_MEDIA.time,
    lead: "Your team gains time",
    rest: "to organise products and improve the operation.",
  },
  {
    id: "agents",
    nav: "Up to 10 agents",
    slot: AI_AGENTS_MEDIA.agents,
    lead: "Up to 10 agents coordinated by a lead agent,",
    rest: "in an isolated and secure infrastructure.",
  },
];

// Existing site copy (home page security list).
const ESSENTIALS = [
  { icon: ShieldCheck, t: "Isolated by client", d: "Each client runs in an isolated environment on our own servers." },
  { icon: Eye, t: "Read-only first", d: "Every automation starts by watching, not acting." },
  { icon: UserCheck, t: "Human approval on exceptions", d: "Anything unusual is held for a person, with the context they need." },
  { icon: ScrollText, t: "Full logs and audit trail", d: "Every decision is recorded, so you can see what ran and why." },
];

const SPLIT = [
  {
    k: "Your AI agents",
    t: "They take care of these checks 24 hours a day.",
    points: [
      "Check orders, addresses, weights and stock information",
      "Send everything to Starshipit and your other systems",
      "Up to 10 agents, coordinated by a lead agent",
    ],
  },
  {
    k: "Your team",
    t: "Your team stays in control.",
    points: [
      "Get the alerts",
      "Approve whatever needs approving",
      "Organise products and improve the operation",
    ],
  },
];

// Existing site copy (pricing FAQ and home security list).
const FAQ = [
  { q: "Do I need to change the software I use?", a: "No. We connect to what you already use: your store, warehouse system, accounting, email and chat." },
  { q: "What if the automation gets something wrong?", a: "It is built to stop rather than guess. Anything outside the rules is held for a person, and every decision is logged." },
  { q: "Where do the agents run?", a: "Each client runs in an isolated environment on our own servers." },
  { q: "How long until it runs?", a: "A first workflow usually goes from assessment to shadow test in a few weeks, depending on access to your systems." },
  { q: "Is there a lock-in contract?", a: "Your workflows, your data, your accounts. No black box and no lock-in." },
  {
    q: "Is it only for one type of business?",
    a: (
      <>
        No. We work with trade and wholesale, <span className="whitespace-nowrap">e-commerce</span>, and warehouse and fulfilment operations. If a task follows the same steps every time, it can usually run on its own.
      </>
    ),
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;
const ACCENT = "#C9CAFF";

/* --------------------------------------------------------------- motion -- */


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

function useShift(v: MotionValue<number>, px: number) {
  return useTransform(v, (n) => n * px);
}

function reveal(reduced: boolean, delay = 0, y = 14) {
  // `reduced` is only known after hydration, so `initial` below has already been
  // rendered hidden by then: under reduced motion we animate straight to visible
  // (zero duration) instead of waiting for the block to scroll into view.
  if (reduced) return { initial: false as const, animate: { opacity: 1, y: 0 }, transition: { duration: 0 } };
  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.5, delay, ease: EASE },
  };
}

/** Photos stay painted even if whileInView is late or missed (iOS Safari). */
function revealMedia(reduced: boolean, delay = 0.08, y = 14) {
  if (reduced) return { initial: false as const, animate: { opacity: 1, y: 0 }, transition: { duration: 0 } };
  return {
    initial: { opacity: 1, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.05, margin: "80px 0px 80px 0px" },
    transition: { duration: 0.5, delay, ease: EASE },
  };
}

/* ----------------------------------------------------------- primitives -- */


function MediaFrame({
  slot,
  className = "",
  imgClassName = "block h-auto w-full object-cover",
  priority = false,
  sizes,
  rounded,
  fill = false,
}: {
  slot: MediaSlot;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes: string;
  rounded?: string;
  fill?: boolean;
}) {
  const radius = rounded ?? "rounded-[22px]";
  return (
    <div
      data-slot={slot.id}
      className={`relative w-full overflow-hidden bg-[#0A0038] ${radius} ${className}`}
      style={fill ? undefined : { aspectRatio: `${slot.aspect.w} / ${slot.aspect.h}` }}
    >
      {slot.srcWebp ? (
        <picture>
          {slot.srcAvif && <source srcSet={slot.srcAvif} type="image/avif" sizes={sizes} />}
          <source srcSet={slot.srcWebp} type="image/webp" sizes={sizes} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slot.srcWebp}
            alt={slot.alt}
            width={slot.exportPx.w}
            height={slot.exportPx.h}
            className={imgClassName}
            style={slot.objectPosition ? { objectPosition: slot.objectPosition } : undefined}
            fetchPriority={priority ? "high" : "auto"}
            loading={priority ? "eager" : "lazy"}
            decoding={priority ? "sync" : "async"}
          />
        </picture>
      ) : (
        <div role="img" aria-label={`Image coming soon: ${slot.alt}`} className="absolute inset-0 flex items-center justify-center">
          <div className="absolute inset-3 rounded-[14px] border border-dashed border-[#C9CAFF]/35 sm:inset-5 sm:rounded-[20px]" aria-hidden="true" />
          <div className="relative px-6 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9CAFF]">Image slot</p>
            <p className="mt-2 text-sm font-medium text-white sm:text-base">{slot.label}</p>
            <p className="mt-1 text-xs text-[#C9CAFF]">
              {slot.aspect.w}:{slot.aspect.h} · {slot.exportPx.w}×{slot.exportPx.h}px
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------- sections -- */

function Dock({ reduced, fine, progress }: { reduced: boolean; fine: boolean; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, (p) => Math.min(1, Math.max(0, p * 4 - 1)));
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const cta = document.getElementById("ai-agents-cta");
    if (!cta) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setHidden(e.isIntersecting);
      },
      { threshold: 0.3 },
    );
    io.observe(cta);
    return () => io.disconnect();
  }, []);
  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 bottom-6 z-30 hidden justify-center md:flex"
      style={{ opacity }}
      aria-hidden={hidden}
    >
      <div
        className={`pointer-events-auto flex w-[min(620px,calc(100%-2rem))] items-center justify-between gap-4 rounded-full border border-white/10 bg-[#0A0038]/90 px-5 py-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md transition-opacity duration-300 ${hidden ? "pointer-events-none opacity-0" : ""}`}
      >
        <p className="min-w-0 truncate text-[13px] text-[#C9CAFF]">Cytron is here to add to your team.</p>
        <Magnetic enabled={fine && !reduced}>
          <AssessmentLink className={`${BTN_LIGHT} !h-10 !px-4 !text-[13px] shrink-0`}>Free Automation Assessment</AssessmentLink>
        </Magnetic>
      </div>
    </motion.div>
  );
}

function Features({ reduced }: { reduced: boolean }) {
  const [active, setActive] = useState(0);
  const scrollTo = (id: string, i: number) => {
    setActive(i);
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };
  return (
    <section id="how-agents-work" className="scroll-mt-24 bg-[#0A0038] py-4 sm:py-8" aria-label="What the agents do">
      <div className="mx-auto max-w-[1536px] lg:grid lg:grid-cols-12 lg:pr-16">
        <nav
          aria-label="Agent features"
          className="sticky top-16 z-20 border-b border-white/10 bg-[#0A0038]/95 backdrop-blur lg:top-20 lg:col-span-4 lg:h-[calc(100vh-80px)] lg:border-b-0 lg:bg-transparent lg:backdrop-blur-none"
        >
          <ul className="flex gap-1 overflow-x-auto px-4 py-3 lg:block lg:overflow-visible lg:px-8 lg:py-28 xl:px-16">
            {FEATURES.map((f, i) => {
              const on = active === i;
              return (
                <li key={f.id} className="shrink-0">
                  <button
                    type="button"
                    aria-current={on ? "true" : undefined}
                    onClick={() => scrollTo(f.id, i)}
                    className={`block w-full rounded-md px-3 py-2 text-left text-sm transition-colors duration-300 lg:border-l-2 lg:rounded-none lg:px-5 lg:py-3 lg:text-[15px] ${
                      on
                        ? "border-[#C9CAFF] bg-white/10 font-semibold text-white lg:bg-transparent"
                        : "border-transparent text-white/45 hover:text-white/80"
                    }`}
                  >
                    {f.nav}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="lg:col-span-8">
          {FEATURES.map((f, i) => (
            <motion.article
              key={f.id}
              id={f.id}
              onViewportEnter={() => setActive(i)}
              viewport={{ amount: 0.45, margin: "-10% 0px -10% 0px" }}
              className="scroll-mt-32 px-5 pt-16 pb-24 sm:px-8 lg:min-h-[912px] lg:px-12 lg:pt-20 lg:pb-14 xl:pt-28"
            >
              <motion.h2
                {...reveal(reduced, 0, 14)}
                className="max-w-[560px] text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl"
              >
                <span className="font-bold">{f.lead}</span>
                {f.rest ? <span className="font-normal text-[#C9CAFF]"> {f.rest}</span> : null}
              </motion.h2>
              <motion.div {...revealMedia(reduced)} className="mt-8 lg:mt-10">
                <MediaFrame slot={f.slot} sizes="(min-width: 1536px) 981px, (min-width: 1024px) 62vw, 100vw" />
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Essentials({ reduced }: { reduced: boolean }) {
  return (
    <section className="cytron-contours py-20 sm:py-28" aria-labelledby="essentials-title" style={{ "--contour-alpha": 0.22, "--contour-x": "60%" } as React.CSSProperties}>
      <div className="mx-auto max-w-[1536px] px-5 lg:px-16">
        <motion.div {...reveal(reduced)} className="mx-auto max-w-[52ch] text-center">
          <h2 id="essentials-title" className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            An isolated and secure infrastructure.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[#C9CAFF] sm:text-lg">
            Each client runs in an isolated environment on our own servers.
          </p>
        </motion.div>
        <div className="mx-auto mt-10 grid max-w-[1408px] grid-cols-1 gap-4 sm:grid-cols-2 sm:mt-14 lg:grid-cols-4">
          {ESSENTIALS.map((e, i) => (
            <motion.div
              key={e.t}
              {...reveal(reduced, i * 0.06)}
              className="rounded-[22px] border border-white/10 bg-white/[0.05] p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex flex-col gap-3">
                <e.icon size={18} color={ACCENT} aria-hidden="true" />
                <h3 className="text-[18px] font-semibold leading-snug text-white">{e.t}</h3>
                <p className="text-[15px] leading-relaxed text-[#C9CAFF]">{e.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Split({ reduced }: { reduced: boolean }) {
  return (
    <section className="cytron-contours py-20 sm:py-28" aria-labelledby="split-title" style={{ "--contour-alpha": 0.2, "--contour-x": "15%", "--contour-y": "30%" } as React.CSSProperties}>
      <div className="mx-auto max-w-[1536px] px-5 lg:px-16">
        <motion.h2
          id="split-title"
          {...reveal(reduced)}
          className="mx-auto max-w-3xl text-center text-3xl font-semibold tracking-tight text-white sm:text-5xl"
        >
          The agents take care of the checks. Your team stays in control.
        </motion.h2>
        <div className="mx-auto mt-12 grid max-w-[1572px] gap-8 md:grid-cols-2">
          {SPLIT.map((s, i) => (
            <motion.div
              key={s.k}
              {...reveal(reduced, i * 0.08)}
              className="rounded-[22px] border border-white/10 bg-white/[0.05] p-8 transition-transform duration-300 hover:-translate-y-1"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C9CAFF]">{s.k}</p>
              <h3 className="mt-3 text-[30px] font-semibold leading-snug tracking-tight text-white">{s.t}</h3>
              <ul className="mt-7 space-y-3">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-[#C9CAFF]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C9CAFF] text-[#0A0038]">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <motion.p {...reveal(reduced, 0.12)} className="mt-10 text-center">
          <a href="/contact" onClick={() => track("lead_audit_started")} className="text-[15px] font-semibold text-[#C9CAFF] underline-offset-4 hover:underline">
            Shall we talk about what we can automate in your business?
          </a>
        </motion.p>
      </div>
    </section>
  );
}

function Closing({ reduced, fine }: { reduced: boolean; fine: boolean }) {
  return (
    <section id="ai-agents-cta" className="cytron-contours py-16 sm:py-24" style={{ "--contour-alpha": 0.24, "--contour-x": "80%" } as React.CSSProperties} aria-labelledby="closing-title">
      <div className="mx-auto max-w-[1536px] px-5 lg:px-16">
        <div className="relative overflow-hidden rounded-2xl">
          <picture>
            <source srcSet="/brand/hero-bg.avif" type="image/avif" />
            <source srcSet="/brand/hero-bg.webp" type="image/webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/hero-bg.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
          </picture>
          <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
          <div className="relative flex min-h-[399px] flex-col items-center justify-center px-6 py-12 text-center lg:p-16">
            <motion.h2
              id="closing-title"
              {...reveal(reduced)}
              className="max-w-[24ch] text-4xl font-semibold tracking-tight text-white sm:text-6xl"
            >
              Cytron is here to add to your team.
            </motion.h2>
            <motion.p {...reveal(reduced, 0.08)} className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#C9CAFF] sm:text-lg">
              Shall we talk about what we can automate in your business?
            </motion.p>
            <motion.div {...reveal(reduced, 0.14)} className="mt-8 flex flex-wrap items-center justify-center gap-6">
              <Magnetic enabled={fine && !reduced}>
                <AssessmentLink className={BTN_LIGHT}>Free Automation Assessment</AssessmentLink>
              </Magnetic>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq({ reduced }: { reduced: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="cytron-contours py-20 sm:py-28" aria-labelledby="faq-title" style={{ "--contour-alpha": 0.16, "--contour-x": "40%", "--contour-y": "70%" } as React.CSSProperties}>
      <div className="mx-auto max-w-[770px] px-5">
        <motion.h2 id="faq-title" {...reveal(reduced)} className="text-center text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Answers to your top questions
        </motion.h2>
        <motion.div {...reveal(reduced, 0.06)} className="mt-12 divide-y divide-white/15 border-y border-white/15">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={typeof f.q === "string" ? f.q : i}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-[18px] font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {f.q}
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/10 text-[#C9CAFF] transition-transform duration-200 ease-out"
                      style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
                      aria-hidden="true"
                    >
                      <Plus size={18} />
                    </span>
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
                      transition={reduced ? { duration: 0 } : { duration: 0.28, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-6 text-[15px] leading-relaxed text-[#C9CAFF] sm:text-[16px]">{f.a}</p>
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
  const reduced = useReducedMotionSafe();
  const fine = useFinePointer();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });
  const settled = useMotionValue(1);
  const progress = reduced ? settled : scrollYProgress;

  return (
    <div className="bg-[#0A0038] text-white">
      <section
        ref={heroRef}
        id="hero"
        aria-labelledby="ai-agents-title"
        className={reduced ? "relative" : "relative lg:h-[200vh]"}
      >
        {/* The page's one H1. Both hero layouts below render their title as a decorative copy,
            so the heading exists once whichever layout is on screen. */}
        <h1 id="ai-agents-title" className="sr-only">{HERO.title}</h1>
        {reduced ? (
          <AgentsStaticHero reduced={reduced} fine={fine} decorativeHeading plainTitle eyebrowClassName="text-[#A5A6FF]" leadClassName="text-[#C9CAFF]" />
        ) : (
          <>
            <div className="cytron-contours lg:hidden [&>div]:!bg-transparent" style={{ "--contour-alpha": 0.2, "--contour-x": "60%" } as React.CSSProperties}>
              <AgentsStaticHero reduced={reduced} fine={fine} decorativeHeading plainTitle eyebrowClassName="text-[#A5A6FF]" leadClassName="text-[#C9CAFF]" />
            </div>
            <div className="hidden lg:block lg:sticky lg:top-16">
              <AgentsHero reduced={reduced} fine={fine} progress={progress} decorativeHeading plainTitle eyebrowClassName="text-[#A5A6FF]" leadClassName="text-[#C9CAFF]" />
            </div>
          </>
        )}
      </section>
      <Dock reduced={reduced} fine={fine} progress={progress} />
      <Features reduced={reduced} />
      <AgentReplyDemo reduced={reduced} />
      <Essentials reduced={reduced} />
      <Split reduced={reduced} />
      <Closing reduced={reduced} fine={fine} />
      <Faq reduced={reduced} />
    </div>
  );
}
