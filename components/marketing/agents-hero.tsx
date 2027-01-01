"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronRight } from "lucide-react";
import { track } from "@vercel/analytics";
import HeroArchitecture from "@/components/marketing/ai-agents-architecture";

/*
 * Shared /ai-agents hero. The home page reuses it so the top of the cover
 * stays identical: same copy, typography, buttons, blurred diagram and
 * scroll-driven shrink. The home page drives progress from ordinary viewport
 * scroll (no sticky lock); /ai-agents still pins it over 200vh.
 */

export const HERO = {
  eyebrow: "Cytron automation",
  title: "Ever thought about having more time for your business, and fewer repetitive tasks in the way?",
  lead: "At Cytron, we don't build AI agents: they're already part of our cloud infrastructure. We connect that infrastructure to your business's routine.",
};

const EASE = [0.22, 1, 0.36, 1] as const;
const END_ASPECT = 1290 / 890;
const NAV_H = 64;

export const BTN_LIGHT =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-[#0A0038] transition-colors hover:bg-[#F9D6F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
/** Home variant of BTN_LIGHT: logo ink on white, logo periwinkle on hover (lib/brand.ts). */
export const BTN_BRAND =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-[#0B1020] transition-colors hover:bg-[#C9CAFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
export const BTN_GHOST =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function useFinePointer() {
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

export function Magnetic({ children, enabled, strength = 0.22 }: { children: React.ReactNode; enabled: boolean; strength?: number }) {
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

export function AssessmentLink({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <a href="/contact?topic=automation" onClick={() => track("lead_audit_started")} className={className}>
      {children}
      <ChevronRight size={16} aria-hidden="true" />
    </a>
  );
}

function useIsLg() {
  const [lg, setLg] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setLg(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return lg;
}

export function AgentsHero({
  reduced,
  fine,
  progress,
  headingId = "ai-agents-title",
  secondaryHref = "#how-agents-work",
  secondaryLabel = "See what the agents do",
  title,
  titleClassName,
  eyebrowClassName = "text-[#E0C6F4]",
  leadClassName = "text-[#D9D4F0]",
  primaryClassName = BTN_LIGHT,
  eyebrow = HERO.eyebrow,
  lead = HERO.lead,
  decorativeHeading = false,
  plainTitle = false,
}: {
  reduced: boolean;
  fine: boolean;
  progress: MotionValue<number>;
  eyebrow?: string;
  lead?: React.ReactNode;
  /** Render the title as an aria-hidden div, so the page keeps a single H1 elsewhere. */
  decorativeHeading?: boolean;
  /** Title is painted at once (no fade-in), so it can be the LCP element. */
  plainTitle?: boolean;
  headingId?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  /** Optional staged rendering of HERO.title (same words). */
  title?: React.ReactNode;
  titleClassName?: string;
  eyebrowClassName?: string;
  leadClassName?: string;
  primaryClassName?: string;
}) {
  const [vw, setVw] = useState(1440);
  const [vh, setVh] = useState(900);
  useEffect(() => {
    const measure = () => {
      setVw(window.innerWidth);
      setVh(window.innerHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const stickyH = Math.max(0, vh - NAV_H);
  let endW = Math.min(1290, Math.max(280, vw - 48));
  let endH = endW / END_ASPECT;
  if (endH > stickyH - 32) {
    endH = Math.max(200, stickyH - 32);
    endW = endH * END_ASPECT;
  }

  const width = useTransform(progress, [0, 1], [vw, endW]);
  const height = useTransform(progress, [0, 1], [stickyH, endH]);
  const radius = useTransform(progress, [0, 1], [0, 22]);
  const blur = useTransform(progress, [0, 1], [16, 0]);
  const scale = useTransform(progress, [0, 1], [1.05, 1]);
  const filter = useMotionTemplate`blur(${blur}px)`;
  const wallpaper = useTransform(progress, [0, 1], [0, 1]);
  const textOp = useTransform(progress, [0, 0.2, 0.25], [1, 0.15, 0]);
  const textY = useTransform(progress, [0, 0.25], [0, -16]);
  const [textGone, setTextGone] = useState(false);
  const [blurred, setBlurred] = useState(true);
  useMotionValueEvent(progress, "change", (v) => {
    setTextGone(v >= 0.25);
    setBlurred(v < 0.85);
  });

  const rise = (delay: number) => ({
    initial: reduced ? (false as const) : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: reduced ? { duration: 0 } : { duration: 0.9, delay, ease: EASE },
  });
  const Title = decorativeHeading ? motion.div : motion.h1;

  return (
    <div data-arch-host className="relative isolate h-[calc(100svh-4rem)] overflow-hidden lg:h-[calc(100svh-4rem)]">
      <motion.div className="absolute inset-0" style={{ opacity: wallpaper }} aria-hidden="true">
        <picture>
          <source srcSet="/brand/hero-bg.avif" type="image/avif" />
          <source srcSet="/brand/hero-bg.webp" type="image/webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/hero-bg.webp" alt="" className="h-full w-full object-cover object-right" loading={plainTitle ? "lazy" : undefined} />
        </picture>
        <div className="absolute inset-0 bg-[#0A0038]/45" />
      </motion.div>

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="overflow-hidden will-change-transform"
          style={{
            width,
            height,
            borderRadius: radius,
            scale,
            borderWidth: 1,
            borderStyle: "solid",
            borderColor: "rgba(255,255,255,0.10)",
            boxShadow: "0 30px 70px rgba(0,0,0,.55)",
          }}
        >
          <motion.div className="h-full w-full" style={{ filter }}>
            <HeroArchitecture reduced={reduced} fine={fine} paused={blurred} />
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-5 text-center"
        style={{ opacity: textOp, y: textY, pointerEvents: "none", visibility: textGone ? "hidden" : "visible" }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[32rem] -translate-y-1/2 bg-[radial-gradient(55%_70%_at_50%_50%,rgba(10,0,56,0.88)_0%,rgba(10,0,56,0.55)_42%,rgba(10,0,56,0)_75%)]" aria-hidden="true" />
        <div className="relative">
          <motion.p {...rise(0)} className={`mb-5 text-xs font-semibold uppercase tracking-[0.18em] ${eyebrowClassName}`}>
            {eyebrow}
          </motion.p>
          <Title
            id={decorativeHeading ? undefined : headingId}
            aria-hidden={decorativeHeading ? true : undefined}
            {...(plainTitle ? {} : rise(0))}
            className={titleClassName ?? "max-w-4xl text-[2rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl"}
          >
            {title ?? HERO.title}
          </Title>
          {/* The lead is plain text, never animated in: it is the first thing read and the LCP candidate. */}
          <div className="mt-6">
            <p className={`mx-auto max-w-2xl text-[17px] leading-relaxed ${leadClassName} sm:text-lg`}>{lead}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3" style={{ pointerEvents: "auto" }}>
              <Magnetic enabled={fine && !reduced}>
                <AssessmentLink className={primaryClassName}>Free Automation Assessment</AssessmentLink>
              </Magnetic>
              <Magnetic enabled={fine && !reduced}>
                <a href={secondaryHref} className={BTN_GHOST}>
                  {secondaryLabel}
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
        <motion.p
          {...rise(0.3)}
          className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-xs font-semibold uppercase tracking-[0.22em] text-white/70"
          aria-hidden="true"
        >
          <motion.span
            animate={reduced ? undefined : { y: [0, 6, 0] }}
            transition={reduced ? { duration: 0 } : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1"
          >
            Scroll
            <span>↓</span>
          </motion.span>
        </motion.p>
      </motion.div>
    </div>
  );
}

export function AgentsStaticHero({
  reduced,
  fine,
  headingId = "ai-agents-title",
  secondaryHref = "#how-agents-work",
  secondaryLabel = "See what the agents do",
  architecture = true,
  children,
  title,
  titleClassName,
  eyebrowClassName = "text-[#E0C6F4]",
  leadClassName = "text-[#D9D4F0]",
  primaryClassName = BTN_LIGHT,
  eyebrow = HERO.eyebrow,
  lead = HERO.lead,
  decorativeHeading = false,
  plainTitle = false,
  still = false,
}: {
  eyebrow?: string;
  lead?: React.ReactNode;
  decorativeHeading?: boolean;
  /** Title is painted at once (no fade-in), so it can be the LCP element. */
  plainTitle?: boolean;
  /** No entrance animation at all: all copy is painted on first render (mobile LCP). */
  still?: boolean;
  title?: React.ReactNode;
  titleClassName?: string;
  eyebrowClassName?: string;
  leadClassName?: string;
  primaryClassName?: string;
  reduced: boolean;
  fine: boolean;
  headingId?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  /** The /ai-agents page shows the architecture under the copy. Home replaces it with its own story. */
  architecture?: boolean;
  children?: React.ReactNode;
}) {
  const lg = useIsLg();
  const rise = (delay: number) => ({
    initial: reduced || still ? (false as const) : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: reduced || still ? { duration: 0 } : { duration: 0.9, delay, ease: EASE },
  });
  const Title = decorativeHeading ? motion.div : motion.h1;
  return (
    <div className="bg-[#0A0038] px-5 pb-12 pt-14 text-center lg:mx-auto lg:max-w-5xl lg:pt-20 lg:pb-16">
      <motion.p {...rise(0)} className={`mb-5 text-xs font-semibold uppercase tracking-[0.18em] ${eyebrowClassName}`}>
        {eyebrow}
      </motion.p>
      <Title
        id={decorativeHeading ? undefined : headingId}
        aria-hidden={decorativeHeading ? true : undefined}
        {...(plainTitle ? {} : rise(0))}
        className={titleClassName ?? "text-[2rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl"}
      >
        {title ?? HERO.title}
      </Title>
      <motion.div {...rise(0.15)}>
        <p className={`mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed ${leadClassName}`}>{lead}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Magnetic enabled={fine && !reduced}>
            <AssessmentLink className={primaryClassName}>Free Automation Assessment</AssessmentLink>
          </Magnetic>
          <Magnetic enabled={fine && !reduced}>
            <a href={secondaryHref} className={BTN_GHOST}>
              {secondaryLabel}
            </a>
          </Magnetic>
        </div>
      </motion.div>
      {architecture ? (
        <motion.div {...rise(0.25)} className="mx-auto mt-10 max-w-lg lg:max-w-4xl">
          <div data-arch-host className="relative w-full overflow-hidden" style={{ aspectRatio: "1564 / 1080" }}>
            <HeroArchitecture reduced={reduced} fine={fine} compact={!lg} className="absolute inset-0" />
          </div>
        </motion.div>
      ) : (
        children
      )}
    </div>
  );
}
