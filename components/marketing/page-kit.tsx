"use client";

import React from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/marketing/reveal";
import { MINT, PhoneScan, PURPLE } from "@/components/marketing/flat-illustrations";

/*
 * Light flat style (Dec 2026, owner's choice): white and mint-tinted bands, Helvetica bold uppercase
 * headings in purple, system text, pill buttons and scattered ×, ○, + and gear shapes.
 */

/** Links and buttons inside the purple band pick the on-purple style without a prop. */
const OnDark = React.createContext(false);

/** Small spaced caps label above headings. */
export const MONO_LABEL = "cytron-plex text-[12px] font-bold uppercase tracking-[0.22em]";
/** Code-style label, kept for terminal and report panels. */
export const CODE_LABEL = "font-mono text-[11px] uppercase tracking-[0.14em]";
/** Heading face for h1/h2. */
export const DISPLAY = "cytron-display";
export const INK = "#1f2030";
/** Purple used for headings and buttons. */
export const ACCENT = PURPLE;
/** Kicker colour on white: a deep mint that keeps text contrast. */
export const KICKER = "#007a62";
/** Accent on the purple band. */
export const ACCENT_ON_DARK = MINT;
export const PINK_ON_DARK = MINT;

/* ---------- scattered shapes ---------- */
function Cross({ color, size = 30 }: { color: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 34 34"><path d="M6 6L28 28M28 6L6 28" stroke={color} strokeWidth="6" strokeLinecap="round" /></svg>;
}
function Ring({ color, size = 34 }: { color: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 40 40"><circle cx="20" cy="20" r="13" fill="none" stroke={color} strokeWidth="6" /></svg>;
}
function Gear({ color, size = 52 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60">
      <g className="fl-spin">
        <circle cx="30" cy="30" r="15" fill="none" stroke={color} strokeWidth="8" />
        <path d="M30 6v6M30 48v6M6 30h6M48 30h6M13 13l4 4M43 43l4 4M13 47l4-4M43 17l4-4" stroke={color} strokeWidth="7" strokeLinecap="round" />
      </g>
    </svg>
  );
}
function PlusGrid({ color, cols = 4, rows = 3 }: { color: string; cols?: number; rows?: number }) {
  return (
    <svg width={cols * 30} height={rows * 30} viewBox={`0 0 ${cols * 30} ${rows * 30}`}>
      <g fill={color}>
        {Array.from({ length: cols * rows }, (_, i) => {
          const x = (i % cols) * 30, y = Math.floor(i / cols) * 30;
          return <path key={i} d={`M${x + 10} ${y + 3}h5v7h7v5h-7v7h-5v-7h-7v-5h7z`} />;
        })}
      </g>
    </svg>
  );
}

/** Decorative shapes spread over a band. `tone` picks colours that read on white or on purple. */
export function FlatShapes({ tone = "light" }: { tone?: "light" | "purple" }) {
  const a = tone === "light" ? MINT : "#7ff3dc";
  const b = tone === "light" ? PURPLE : "#ffffff";
  const op = tone === "light" ? "" : "opacity-40";
  const at = (cls: string, el: React.ReactNode, delay = 0) => (
    <span className={`fl-float absolute ${cls}`} style={{ animationDelay: `${delay}s` }}>{el}</span>
  );
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${op}`} aria-hidden="true">
      {/* Ring sits by the illustration, never over the headline (top-right corner on phones). */}
      {at("right-4 top-3 lg:right-auto lg:left-[57%] lg:top-8", <Ring color={a} />)}
      {at("left-[52%] top-[42%] hidden lg:block", <Cross color={a} />, 1)}
      {at("left-[38%] bottom-14 hidden sm:block", <Cross color={b} />, 2)}
      {at("right-[6%] top-8 hidden md:block", <Cross color={b} size={26} />, 0.5)}
      {at("left-[60%] bottom-8 hidden md:block", <Ring color={b} size={28} />, 1.5)}
      <span className="absolute -left-2 bottom-6"><Gear color={b} /></span>
      <span className="absolute right-4 bottom-4 hidden lg:block"><Gear color={a} size={40} /></span>
      <span className="absolute left-[30%] -bottom-6 hidden lg:block"><PlusGrid color={a} cols={3} rows={2} /></span>
    </div>
  );
}

/** Light band with scattered shapes: page intros and the home hero. */
export function FlatBand({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`fl-band relative overflow-hidden ${className}`}>
      <FlatShapes />
      <div className="relative">{children}</div>
    </div>
  );
}

/** Purple band (closing call to action). Kept under its old name so every page picks it up. */
export function DarkBand({ children, className = "" }: { children: React.ReactNode; className?: string; glow?: "right" | "center" }) {
  return (
    <OnDark.Provider value={true}>
      <div className={`fl-purple fl-on-purple relative overflow-hidden text-white ${className}`}>
        <FlatShapes tone="purple" />
        <div className="relative">{children}</div>
      </div>
    </OnDark.Provider>
  );
}

/** Top block for inner pages: light band, label, big uppercase headline, illustration. */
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
    <section>
      <FlatBand>
        <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
          <div>
            {crumb && <div className="mb-6">{crumb}</div>}
            <motion.p {...rise()} className={MONO_LABEL} style={{ color: KICKER }}>{eyebrow}</motion.p>
            <h1 className="fl-title cytron-display mt-4 max-w-3xl text-[clamp(2.3rem,5.6vw,4rem)] font-bold uppercase leading-[1] tracking-[0.01em]" style={{ color: ACCENT }}>
              {title}
            </h1>
            <motion.p {...rise(0.08)} className="mt-6 max-w-xl text-lg leading-relaxed text-[#4b5563]">{lead}</motion.p>
            {actions && <motion.div {...rise(0.12)} className="mt-9 flex flex-wrap items-center gap-3">{actions}</motion.div>}
          </div>
          <motion.div {...rise(0.15)} className="relative flex justify-center lg:justify-end">{aside ?? <PhoneScan className="max-w-[360px] lg:max-w-[500px]" />}</motion.div>
        </div>
      </FlatBand>
    </section>
  );
}

/** Section heading: spaced label, uppercase headline, optional one-line lead. */
export function SectionHead({ kicker, title, lead, dark = false, className = "" }: { kicker: string; title: React.ReactNode; lead?: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <p className={MONO_LABEL} style={{ color: dark ? ACCENT_ON_DARK : KICKER }}>{kicker}</p>
      <h2 className={`fl-title cytron-display mt-3 text-[clamp(1.9rem,4vw,2.8rem)] font-bold uppercase leading-[1.02] ${dark ? "text-white" : ""}`} style={dark ? undefined : { color: ACCENT }}>{title}</h2>
      {lead && <p className={`mt-4 text-[17px] leading-relaxed ${dark ? "text-white/75" : "text-[#4B5563]"}`}>{lead}</p>}
    </Reveal>
  );
}

/** Window chrome for code / report style panels. */
export function TerminalFrame({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-full overflow-hidden rounded-2xl bg-[#262626] text-white shadow-[0_30px_60px_-30px_rgba(90,63,209,0.45)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#00e0b4]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" aria-hidden="true" />
        <span className={`${CODE_LABEL} ml-2 text-white/55`}>{label}</span>
      </div>
      {children}
    </div>
  );
}

/** Short principles: a mint rule on top, a title and one line each. */
export function RuleList({ items, cols = 2 }: { items: { t: string; d: string }[]; cols?: 2 | 4 }) {
  return (
    <dl className={`grid gap-x-10 gap-y-8 sm:grid-cols-2 ${cols === 4 ? "lg:grid-cols-4" : ""}`}>
      {items.map((p) => (
        <div key={p.t} className="border-t-[3px] border-[#aaf5e6] pt-5">
          <dt className="text-[18px] font-bold text-[#1f2030]">{p.t}</dt>
          <dd className="mt-1.5 text-[15px] leading-relaxed text-[#6B7280]">{p.d}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Numbered steps on one row: big mint numbers on a mint rule. */
export function StepRow({ steps }: { steps: { t: string; d: string }[] }) {
  return (
    <ol className="grid gap-10 border-t-[3px] border-[#aaf5e6] sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
      {steps.map((s, i) => (
        <li key={s.t} className="relative pt-6 lg:pr-8">
          <span className="cytron-display text-[34px] font-bold leading-none text-[#00b893]">0{i + 1}</span>
          <h3 className="mt-3 text-lg font-bold text-[#1f2030]">{s.t}</h3>
          <p className="mt-1 text-[15px] leading-relaxed text-[#6B7280]">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

/** Text link with an arrow, used under cards. */
export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#5a3fd1] underline-offset-4 hover:underline">
      {children}<ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  );
}

/* ---------- pill buttons ---------- */
const PILL = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-[13px] font-bold uppercase tracking-[0.12em] transition-[background-color,border-color,color,transform] hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
const PILL_PRIMARY = `${PILL} bg-[#5a3fd1] text-white hover:bg-[#4a31b8] focus-visible:outline-[#5a3fd1]`;
const PILL_SECONDARY = `${PILL} border-[2.5px] border-[#00e0b4] bg-white text-[#1f2030] hover:border-[#5a3fd1] focus-visible:outline-[#5a3fd1]`;
const PILL_PRIMARY_ON_PURPLE = `${PILL} bg-[#00e0b4] text-[#14123a] hover:bg-[#7ff3dc] focus-visible:outline-white`;
const PILL_SECONDARY_ON_PURPLE = `${PILL} border-[2.5px] border-white/60 text-white hover:border-white focus-visible:outline-white`;

export function PrimaryLink({ href, children, onDark }: { href: string; children: React.ReactNode; onDark?: boolean }) {
  const ctx = React.useContext(OnDark);
  onDark = onDark ?? ctx;
  return (
    <a href={href} className={onDark ? PILL_PRIMARY_ON_PURPLE : PILL_PRIMARY}>
      {children}
      <ChevronRight size={16} aria-hidden="true" />
    </a>
  );
}

export function SecondaryLink({ href, children, onDark }: { href: string; children: React.ReactNode; onDark?: boolean }) {
  const ctx = React.useContext(OnDark);
  onDark = onDark ?? ctx;
  return <a href={href} className={onDark ? PILL_SECONDARY_ON_PURPLE : PILL_SECONDARY}>{children}</a>;
}

export function TextLink({ href, children, onDark }: { href: string; children: React.ReactNode; onDark?: boolean }) {
  const ctx = React.useContext(OnDark);
  onDark = onDark ?? ctx;
  return (
    <a href={href} className={`inline-flex min-h-11 items-center gap-1 text-sm font-bold transition-colors ${onDark ? "text-[#7ff3dc] hover:text-white" : "text-[#5a3fd1] hover:text-[#4a31b8]"}`}>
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
        <DarkBand className="rounded-[28px]">
          <div className="flex flex-col items-start justify-between gap-8 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className={`mb-3 ${MONO_LABEL}`} style={{ color: ACCENT_ON_DARK }}>{eyebrow}</p>
              <h2 className="cytron-display text-[28px] font-bold uppercase leading-[1.05] text-white sm:text-[36px]">{title}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-white/80">{text}</p>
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

export const CARD_CLS = "fl-tile rounded-[20px] border-[2.5px] border-[#e6f8f3] bg-white p-6";
