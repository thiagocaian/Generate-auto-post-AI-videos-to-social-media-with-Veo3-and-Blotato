"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Check, ChevronDown, ChevronRight, Eye, ListChecks, Lock, RotateCcw, X } from "lucide-react";
import { BTN_PRIMARY } from "@/components/site";
import { COMPARE, EXPECT, FAQ, FEATURES, FINAL_CTA, HERO, IMAGE_SLOTS } from "@/lib/marketing/automation-page";
import { SlotImage } from "./image-slot";
import { MagneticLink, ParallaxLayer, SpotlightCard, usePointerEffects, usePointerField } from "./pointer";

const BTN_LIGHT =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#0A0038] transition-colors hover:bg-[#F9D6F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0C6F4]";
const BTN_GHOST =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0C6F4]";

const ICONS = { eye: Eye, list: ListChecks, lock: Lock, undo: RotateCcw } as const;

/** Scroll reveal. Reduced motion: render visible straight away (never drop the props). */
function useRise() {
  const reduced = useReducedMotion() === true;
  return (delay = 0, y = 16) => ({
    initial: reduced ? (false as const) : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: reduced ? { duration: 0 } : { delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  });
}

/* ------------------------------------------------------------------ Hero */

function Hero({ fx }: { fx: boolean }) {
  const reduced = useReducedMotion() === true;
  const ref = useRef<HTMLElement>(null);
  const field = usePointerField(ref, fx);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Visual eases up to full size as the page starts to scroll, then drifts up.
  const scale = useTransform(scrollYProgress, [0, 0.35], reduced ? [1, 1] : [0.94, 1]);
  const lift = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, -60]);
  const rise = (d = 0) => ({
    initial: reduced ? (false as const) : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: reduced ? { duration: 0 } : { delay: d, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section ref={ref} data-fx-hero className="relative overflow-hidden bg-[#0A0038] pb-16 pt-14 sm:pb-24 sm:pt-20">
      <ParallaxLayer field={field} depth={-16} className="absolute -inset-8" aria-hidden="true">
        <div className="cytron-hero-bg" />
      </ParallaxLayer>
      <div className="cy-auto-hero-scrim" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 text-center">
        <motion.p {...rise()} className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#E0C6F4]">{HERO.eyebrow}</motion.p>
        <motion.h1 {...rise(0.04)} className="mx-auto max-w-4xl text-[clamp(2.2rem,7vw,4.25rem)] font-semibold leading-[1.04] tracking-tight text-white">
          {HERO.title}
        </motion.h1>
        <motion.p {...rise(0.1)} className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-[#D9D4F0] sm:text-lg">{HERO.lead}</motion.p>
        <motion.div {...rise(0.16)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <MagneticLink href={HERO.primary.href} enabled={fx} className={BTN_LIGHT}>
            {HERO.primary.label}
            <ChevronRight size={16} aria-hidden="true" />
          </MagneticLink>
          <MagneticLink href={HERO.secondary.href} enabled={fx} strength={5} className={BTN_GHOST}>
            {HERO.secondary.label}
          </MagneticLink>
        </motion.div>
        <motion.p {...rise(0.2)} className="mt-4 text-sm text-[#D9D4F0]">{HERO.note}</motion.p>
      </div>

      <motion.div {...rise(0.24)} className="relative z-10 mx-auto mt-12 max-w-5xl px-5 sm:mt-16">
        <motion.div style={{ scale, y: lift }} className="relative origin-top">
          <ParallaxLayer field={field} depth={12}>
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-2 sm:p-3">
              <div className="mb-2 flex items-center gap-1.5 px-2 pt-1 sm:mb-3" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              </div>
              <SlotImage slot={IMAGE_SLOTS.hero} priority sizes="(min-width: 1024px) 1000px, 100vw" />
            </div>
          </ParallaxLayer>
          {/* Foreground chips sit on a deeper layer, so they drift further than the frame. */}
          <ParallaxLayer field={field} depth={30} className="pointer-events-none absolute -left-1 top-[18%] hidden sm:block" aria-hidden="true">
            <Chip tone="ok">{HERO.chips[0].label}</Chip>
          </ParallaxLayer>
          <ParallaxLayer field={field} depth={-24} className="pointer-events-none absolute -right-1 bottom-[16%] hidden sm:block" aria-hidden="true">
            <Chip tone="hold">{HERO.chips[1].label}</Chip>
          </ParallaxLayer>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Chip({ tone, children }: { tone: "ok" | "hold"; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#e7e6f0] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#0f1222] shadow-[0_10px_28px_-12px_rgba(10,0,56,0.45)]">
      <span className={`h-2 w-2 rounded-full ${tone === "ok" ? "bg-emerald-600" : "bg-amber-500"}`} />
      {children}
    </span>
  );
}

/* -------------------------------------------------------------- Features */

function Features({ fx }: { fx: boolean }) {
  const reduced = useReducedMotion() === true;
  const rise = useRise();
  const ref = useRef<HTMLElement>(null);
  const field = usePointerField(ref, fx);
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  const slot = IMAGE_SLOTS[FEATURES[active].slot];

  return (
    <section ref={ref} aria-labelledby="auto-features" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div {...rise()} className="max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#4b5067]">What it does</p>
          <h2 id="auto-features" className="text-[28px] font-semibold leading-snug tracking-tight text-[#0f1222] sm:text-[40px]">
            Five jobs your team stops doing by hand.
          </h2>
        </motion.div>

        <div className="mt-12 lg:mt-16 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            {FEATURES.map((f, i) => (
              <div
                key={f.id}
                id={f.id}
                data-index={i}
                ref={(el) => {
                  rows.current[i] = el;
                }}
                className="scroll-mt-28 border-t border-[#e7e6f0] py-10 first:border-t-0 first:pt-0 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:py-0 lg:first:pt-0"
              >
                <motion.div {...rise()}>
                  <p className={`text-sm font-semibold transition-colors ${active === i ? "text-[#3f37a2]" : "text-[#646982]"}`}>{f.k}</p>
                  <h3 className={`mt-2 text-[24px] font-semibold leading-snug tracking-tight transition-colors sm:text-[30px] ${active === i ? "text-[#0f1222]" : "text-[#0f1222] lg:text-[#767b92]"}`}>
                    {f.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-[#4b5067]">{f.body}</p>
                </motion.div>
                <motion.div {...rise(0.05)} className="mt-6 lg:hidden">
                  <SlotImage slot={IMAGE_SLOTS[f.slot]} />
                </motion.div>
              </div>
            ))}
          </div>

          {/* Sticky visual: swaps to the row in the middle of the viewport. */}
          <div className="relative hidden lg:block">
            <div className="sticky top-28">
              <div className="mb-4 flex gap-1.5" aria-hidden="true">
                {FEATURES.map((f, i) => (
                  <span key={f.id} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= active ? "bg-[#3f37a2]" : "bg-[#e7e6f0]"}`} />
                ))}
              </div>
              <ParallaxLayer field={field} depth={10}>
                <div className="relative rounded-2xl border border-[#e7e6f0] bg-[#f6f5ff] p-3">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={slot.name}
                      initial={reduced ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -10 }}
                      transition={reduced ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <SlotImage slot={slot} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </ParallaxLayer>
              <p className="sr-only" aria-live="polite">{FEATURES[active].title}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Expect */

function Expect({ fx }: { fx: boolean }) {
  const rise = useRise();
  return (
    <section aria-labelledby="auto-expect" className="bg-[#f6f5ff] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div {...rise()} className="max-w-2xl">
          <h2 id="auto-expect" className="text-[28px] font-semibold leading-snug tracking-tight text-[#0f1222] sm:text-[36px]">{EXPECT.title}</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-[#4b5067]">{EXPECT.lead}</p>
        </motion.div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXPECT.cards.map((c, i) => {
            const Icon = ICONS[c.icon];
            return (
              <motion.li key={c.title} {...rise(i * 0.06)} className="h-full">
                <SpotlightCard enabled={fx} className="cy-lift h-full rounded-xl border border-[#e7e6f0] bg-white p-6 shadow-[0_1px_2px_rgba(15,18,34,0.04),0_10px_28px_-14px_rgba(63,55,162,0.14)]">
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-md border border-[#e7e6f0] text-[#3f37a2]">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0f1222]">{c.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#4b5067]">{c.body}</p>
                </SpotlightCard>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Compare */

function Compare({ fx }: { fx: boolean }) {
  const rise = useRise();
  const c = COMPARE.cytron;
  const m = COMPARE.manual;
  return (
    <section aria-labelledby="auto-compare" className="cytron-band-navy py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div {...rise()} className="mx-auto max-w-2xl text-center">
          <h2 id="auto-compare" className="text-[28px] font-semibold leading-snug tracking-tight text-white sm:text-[40px]">{COMPARE.title}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-[#D9D4F0]">{COMPARE.lead}</p>
        </motion.div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <motion.div {...rise(0)} className="h-full">
            <SpotlightCard enabled={fx} as="article" className="cy-lift h-full rounded-2xl border border-white/20 bg-white p-7 sm:p-9">
              <h3 className="text-2xl font-semibold tracking-tight text-[#0f1222]">{c.title}</h3>
              <p className="mt-1 text-[15px] font-medium text-[#3f37a2]">{c.tagline}</p>
              <p className="mt-4 text-[16px] leading-relaxed text-[#4b5067]">{c.body}</p>
              <ul className="mt-6 space-y-3 text-[15px] text-[#2e3248]">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <Check size={18} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.div>
          <motion.div {...rise(0.08)} className="h-full">
            <SpotlightCard enabled={fx} as="article" className="cy-spot-dark cy-lift h-full rounded-2xl border border-white/15 bg-white/[0.06] p-7 sm:p-9">
              <h3 className="text-2xl font-semibold tracking-tight text-white">{m.title}</h3>
              <p className="mt-1 text-[15px] font-medium text-[#E0C6F4]">{m.tagline}</p>
              <p className="mt-4 text-[16px] leading-relaxed text-[#D9D4F0]">{m.body}</p>
              <ul className="mt-6 space-y-3 text-[15px] text-[#D9D4F0]">
                {m.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <X size={18} className="mt-0.5 shrink-0 text-[#C5C4D8]" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.div>
        </div>

        <motion.p {...rise()} className="mt-10 text-center text-[15px] text-[#D9D4F0]">
          {COMPARE.footer}{" "}
          <a href={COMPARE.link.href} className="inline-flex items-center gap-1 font-semibold text-[#E0C6F4] underline-offset-4 transition-colors hover:text-white hover:underline">
            {COMPARE.link.label}
            <ChevronRight size={15} aria-hidden="true" />
          </a>
        </motion.p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Final CTA */

function FinalCta({ fx }: { fx: boolean }) {
  const rise = useRise();
  const ref = useRef<HTMLElement>(null);
  const field = usePointerField(ref, fx);
  return (
    <section ref={ref} aria-labelledby="auto-cta" className="relative overflow-hidden bg-[#0A0038] py-20 sm:py-28">
      <ParallaxLayer field={field} depth={-20} className="absolute -inset-8" aria-hidden="true">
        <div className="cytron-hero-bg" />
      </ParallaxLayer>
      <div className="cy-auto-hero-scrim" aria-hidden="true" />
      <div className="cy-auto-top-fade" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1fr_1fr]">
        <motion.div {...rise()}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#E0C6F4]">{FINAL_CTA.eyebrow}</p>
          <h2 id="auto-cta" className="text-[30px] font-semibold leading-tight tracking-tight text-white sm:text-[44px]">{FINAL_CTA.title}</h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-[#D9D4F0]">{FINAL_CTA.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticLink href={FINAL_CTA.primary.href} enabled={fx} className={BTN_LIGHT}>
              {FINAL_CTA.primary.label}
              <ChevronRight size={16} aria-hidden="true" />
            </MagneticLink>
            <MagneticLink href={FINAL_CTA.secondary.href} enabled={fx} strength={5} className={BTN_GHOST}>
              {FINAL_CTA.secondary.label}
            </MagneticLink>
          </div>
        </motion.div>
        <motion.div {...rise(0.1)}>
          <ParallaxLayer field={field} depth={14}>
            <SlotImage slot={IMAGE_SLOTS.cta} />
          </ParallaxLayer>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- FAQ */

function Faq() {
  const reduced = useReducedMotion() === true;
  const rise = useRise();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section aria-labelledby="auto-faq" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <motion.h2 {...rise()} id="auto-faq" className="text-center text-[28px] font-semibold leading-snug tracking-tight text-[#0f1222] sm:text-[36px]">
          {FAQ.title}
        </motion.h2>
        <div className="mt-10 divide-y divide-[#e7e6f0] border-y border-[#e7e6f0]">
          {FAQ.items.map((f, i) => {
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
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[16px] font-semibold text-[#0f1222] transition-colors hover:text-[#3f37a2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f37a2] sm:text-[17px]"
                  >
                    {f.q}
                    <ChevronDown size={18} aria-hidden="true" className={`shrink-0 text-[#4b5067] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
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
                      transition={reduced ? { duration: 0 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-8 text-[15px] leading-relaxed text-[#4b5067]">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        <p className="mt-8 text-center text-sm text-[#4b5067]">
          Still have a question?{" "}
          <a href="/contact" className={`${BTN_PRIMARY} ml-1 !px-3 !py-1.5`}>
            Ask us
          </a>
        </p>
      </div>
    </section>
  );
}

export default function AutomationPage() {
  const fx = usePointerEffects();
  return (
    <div data-pointer-fx={fx ? "on" : "off"}>
      <Hero fx={fx} />
      <Features fx={fx} />
      <Expect fx={fx} />
      <Compare fx={fx} />
      <FinalCta fx={fx} />
      <Faq />
    </div>
  );
}
