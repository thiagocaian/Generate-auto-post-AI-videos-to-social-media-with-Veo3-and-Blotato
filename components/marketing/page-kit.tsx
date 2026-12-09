"use client";

import React from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { ChevronRight } from "lucide-react";
import { BTN_PRIMARY, BTN_SECONDARY } from "@/components/site";
import { Reveal } from "@/components/marketing/reveal";

/** Top block for inner pages: same Canva navy / wave field and light type as the home hero. */
export function PageIntro({
  eyebrow,
  title,
  lead,
  actions,
  aside,
  crumb,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  /** Optional breadcrumb / back link shown above the eyebrow. */
  crumb?: React.ReactNode;
}) {
  const reduced = useReducedMotionSafe();
  // The H1 is painted at once (it is the LCP element); the rest rises in around it.
  // Always animate to visible. If reduced-motion is detected after the first
  // paint, dropping the props would leave the intro stuck at opacity 0.
  const rise = (d = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: reduced ? { duration: 0 } : { delay: d, duration: 0.4, ease: "easeOut" as const },
  });
  return (
    <section className="cytron-page-intro cytron-contours relative overflow-hidden" style={{ "--contour-alpha": 0.3 } as React.CSSProperties}>
      <div className={`relative z-10 mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-14 sm:pb-20 sm:pt-20 ${aside ? "lg:grid-cols-[1.1fr_0.9fr] lg:items-center" : ""}`}>
        <div>
          {crumb && <div className="mb-6">{crumb}</div>}
          <motion.p {...rise()} className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#A5A6FF]">{eyebrow}</motion.p>
          <h1 className="max-w-3xl text-[clamp(2.1rem,6.5vw,3.6rem)] font-semibold leading-[1.06] tracking-tight text-white">
            {title}
          </h1>
          <motion.p {...rise(0.08)} className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#C9CAFF] sm:text-lg">{lead}</motion.p>
          {actions && <motion.div {...rise(0.12)} className="mt-8 flex flex-wrap items-center gap-3">{actions}</motion.div>}
        </div>
        {aside && <motion.div {...rise(0.15)} className="relative z-10">{aside}</motion.div>}
      </div>
    </section>
  );
}

// On the deep-indigo CTA band the buttons invert: white with indigo text, and a
// translucent white secondary.
const BTN_PRIMARY_ON_DARK =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0038] transition-colors hover:bg-[#C9CAFF]";
const BTN_SECONDARY_ON_DARK =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20";

export function PrimaryLink({ href, children, onDark = false }: { href: string; children: React.ReactNode; onDark?: boolean }) {
  return (
    <a href={href} className={onDark ? BTN_PRIMARY_ON_DARK : BTN_PRIMARY}>
      {children}
      <ChevronRight size={16} />
    </a>
  );
}

export function SecondaryLink({ href, children, onDark = false }: { href: string; children: React.ReactNode; onDark?: boolean }) {
  return <a href={href} className={onDark ? BTN_SECONDARY_ON_DARK : BTN_SECONDARY}>{children}</a>;
}

export function TextLink({ href, children, onDark = false }: { href: string; children: React.ReactNode; onDark?: boolean }) {
  return (
    <a href={href} className={`inline-flex min-h-11 items-center gap-1 text-sm font-semibold transition-colors ${onDark ? "text-[#C9CAFF] hover:text-white" : "text-[#3f37a2] hover:text-[#352e8c]"}`}>
      {children}
      <ChevronRight size={15} />
    </a>
  );
}

/** Closing call to action used at the bottom of every page. */
export function CtaBand({
  title = "One call and you'll know what to automate first.",
  text = "Tell us which task eats your team's day. We'll come back with a clear plan, no obligation.",
  secondary,
}: {
  title?: string;
  text?: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Reveal className="mx-auto max-w-6xl px-5">
        <div className="cytron-contours cytron-inner-dark flex flex-col items-start justify-between gap-8 overflow-hidden rounded-2xl border border-white/15 p-8 sm:p-10 lg:flex-row lg:items-center" style={{ "--contour-alpha": 0.32, "--contour-x": "20%" } as React.CSSProperties}>
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#A5A6FF]">Free Automation Assessment</p>
            <h2 className="text-[26px] font-semibold leading-snug tracking-tight text-white sm:text-[32px]">{title}</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#C9CAFF]">{text}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <PrimaryLink href="/contact" onDark>Free Automation Assessment</PrimaryLink>
            {secondary && <SecondaryLink href={secondary.href} onDark>{secondary.label}</SecondaryLink>}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export const CARD_CLS = "rounded-xl border border-[#e7e6f0] bg-white p-6 shadow-[0_1px_2px_rgba(15,18,34,0.04),0_10px_28px_-14px_rgba(63,55,162,0.14)]";
