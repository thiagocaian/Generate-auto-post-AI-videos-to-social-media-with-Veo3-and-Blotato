"use client";

import React from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { ArrowRight, ChevronRight } from "lucide-react";
import { BTN_PRIMARY, BTN_SECONDARY } from "@/components/site";
import { Reveal } from "@/components/marketing/reveal";

/** Links and buttons inside a dark block pick the on-dark style without a prop. */
const OnDark = React.createContext(false);

/** Mono micro-label used above headings (security-site style). */
export const MONO_LABEL = "font-mono text-[11px] uppercase tracking-[0.14em]";
export const INK = "#0B0B1A";
export const ACCENT = "#3f37a2";
export const ACCENT_ON_DARK = "#a5a0ff";

/** Dark band with a faint grid and an indigo glow. Shared by the page intro and CTA. */
export function DarkBand({ children, className = "", glow = "right" }: { children: React.ReactNode; className?: string; glow?: "right" | "center" }) {
  return (
    <OnDark.Provider value={true}>
      <div className={`cytron-dark-band relative overflow-hidden bg-[#08081a] text-white ${className}`}>
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse at 70% 40%, black 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at 70% 40%, black 30%, transparent 75%)",
          }}
          aria-hidden="true"
        />
        <div
          className={`pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-[#5b52ff] opacity-25 blur-[140px] ${glow === "center" ? "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" : "-right-40 top-0"}`}
          aria-hidden="true"
        />
        <div className="relative">{children}</div>
      </div>
    </OnDark.Provider>
  );
}

/** Top block for inner pages: dark band, mono label, large headline, optional visual. */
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
  const rise = (d = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: reduced ? { duration: 0 } : { delay: d, duration: 0.4, ease: "easeOut" as const },
  });
  return (
    <section className="cytron-page-intro-dark">
      <DarkBand>
        <div className={`mx-auto grid max-w-6xl gap-14 px-5 pb-24 pt-20 sm:pt-28 ${aside ? "lg:grid-cols-[1.05fr_0.95fr] lg:items-center" : ""}`}>
          <div>
            {crumb && <div className="mb-6">{crumb}</div>}
            <motion.p {...rise()} className={MONO_LABEL} style={{ color: ACCENT_ON_DARK }}>{eyebrow}</motion.p>
            <h1 className="cytron-dark-title mt-5 max-w-3xl text-[clamp(2.3rem,6vw,3.9rem)] font-bold leading-[1.04] tracking-tight text-white">
              {title}
            </h1>
            <motion.p {...rise(0.08)} className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{lead}</motion.p>
            {actions && <motion.div {...rise(0.12)} className="mt-9 flex flex-wrap items-center gap-3">{actions}</motion.div>}
          </div>
          {aside && <motion.div {...rise(0.15)} className="relative flex justify-center lg:justify-end">{aside}</motion.div>}
        </div>
      </DarkBand>
    </section>
  );
}

/** Section heading: mono label, headline, optional one-line lead. */
export function SectionHead({ kicker, title, lead, dark = false, className = "" }: { kicker: string; title: React.ReactNode; lead?: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <p className={MONO_LABEL} style={{ color: dark ? ACCENT_ON_DARK : ACCENT }}>{kicker}</p>
      <h2 className={`mt-4 text-[clamp(1.9rem,4vw,2.75rem)] font-semibold leading-tight tracking-tight ${dark ? "text-white" : "text-[#0B0B1A]"}`}>{title}</h2>
      {lead && <p className={`mt-4 text-[17px] leading-relaxed ${dark ? "text-white/70" : "text-[#4B5563]"}`}>{lead}</p>}
    </Reveal>
  );
}

/** Window chrome for code / report style panels. */
export function TerminalFrame({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d24]/90 text-white shadow-[0_30px_80px_-30px_rgba(99,91,255,0.55)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" aria-hidden="true" />
        <span className={`${MONO_LABEL} ml-2 text-white/45`}>{label}</span>
      </div>
      {children}
    </div>
  );
}

/** Short principles: a hairline on top, a title and one line each. */
export function RuleList({ items, cols = 2 }: { items: { t: string; d: string }[]; cols?: 2 | 4 }) {
  return (
    <dl className={`grid gap-x-10 gap-y-8 sm:grid-cols-2 ${cols === 4 ? "lg:grid-cols-4" : ""}`}>
      {items.map((p) => (
        <div key={p.t} className="border-t border-[#0B0B1A] pt-5">
          <dt className="text-[17px] font-semibold text-[#0B0B1A]">{p.t}</dt>
          <dd className="mt-1.5 text-[15px] leading-relaxed text-[#6B7280]">{p.d}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Numbered steps on one row, joined by a thin line. */
export function StepRow({ steps }: { steps: { t: string; d: string }[] }) {
  return (
    <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
      {steps.map((s, i) => (
        <li key={s.t} className="relative lg:pr-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8D6F5] bg-white font-mono text-[12px] font-semibold" style={{ color: ACCENT }}>0{i + 1}</span>
            {i < steps.length - 1 && <span className="hidden h-px flex-1 bg-gradient-to-r from-[#D8D6F5] to-transparent lg:block" aria-hidden="true" />}
          </div>
          <h3 className="mt-5 text-lg font-semibold text-[#0B0B1A]">{s.t}</h3>
          <p className="mt-1 text-[15px] leading-relaxed text-[#6B7280]">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

/** Text link with an arrow, used under cards. */
export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B1A] underline-offset-4 hover:underline">
      {children}<ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  );
}

// On the deep-indigo CTA band the buttons invert: white with indigo text, and a
// translucent white secondary.
const BTN_PRIMARY_ON_DARK =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0038] transition-colors hover:bg-[#C9CAFF]";
const BTN_SECONDARY_ON_DARK =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/45 bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function PrimaryLink({ href, children, onDark }: { href: string; children: React.ReactNode; onDark?: boolean }) {
  const ctx = React.useContext(OnDark);
  onDark = onDark ?? ctx;
  return (
    <a href={href} className={onDark ? BTN_PRIMARY_ON_DARK : BTN_PRIMARY}>
      {children}
      <ChevronRight size={16} />
    </a>
  );
}

export function SecondaryLink({ href, children, onDark }: { href: string; children: React.ReactNode; onDark?: boolean }) {
  const ctx = React.useContext(OnDark);
  onDark = onDark ?? ctx;
  return <a href={href} className={onDark ? BTN_SECONDARY_ON_DARK : BTN_SECONDARY}>{children}</a>;
}

export function TextLink({ href, children, onDark }: { href: string; children: React.ReactNode; onDark?: boolean }) {
  const ctx = React.useContext(OnDark);
  onDark = onDark ?? ctx;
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
  eyebrow = "Free Automation Assessment",
  primary = { href: "/contact?topic=automation", label: "Free Automation Assessment" },
}: {
  title?: string;
  text?: string;
  secondary?: { href: string; label: string };
  eyebrow?: string;
  primary?: { href: string; label: string };
}) {
  return (
    <section className="py-16 sm:py-20">
      <Reveal className="mx-auto max-w-6xl px-5">
        <DarkBand className="rounded-[28px]" glow="center">
          <div className="flex flex-col items-start justify-between gap-8 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className={`mb-3 ${MONO_LABEL}`} style={{ color: ACCENT_ON_DARK }}>{eyebrow}</p>
              <h2 className="text-[26px] font-semibold leading-snug tracking-tight text-white sm:text-[34px]">{title}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-white/70">{text}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <PrimaryLink href={primary.href}>{primary.label}</PrimaryLink>
              {secondary && <SecondaryLink href={secondary.href}>{secondary.label}</SecondaryLink>}
            </div>
          </div>
        </DarkBand>
      </Reveal>
    </section>
  );
}

export const CARD_CLS = "rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_2px_rgba(15,18,34,0.04),0_10px_28px_-14px_rgba(63,55,162,0.14)]";
