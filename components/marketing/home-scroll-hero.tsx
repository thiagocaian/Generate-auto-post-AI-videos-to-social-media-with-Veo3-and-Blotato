"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronRight, Play } from "lucide-react";
import { track } from "@vercel/analytics";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { useSiteNavigate } from "@/components/page-transition";
import HeroArchitecture, { SERVICE_NODE_COUNT } from "@/components/marketing/ai-agents-architecture";
import { SERVICE_DETAILS, serviceHref } from "@/lib/how-it-works-services";

/*
 * Home hero: the /ai-agents scroll-driven 3D architecture, reused.
 *
 * Desktop (lg+): the diagram starts full-bleed under the headline, shrinks to a
 * card as you scroll, and the six services light up one by one beside it.
 * Mobile: the headline block is static, then a sticky card + caption advances
 * with the scroll. Reduced motion: one static frame, everything lit, no sticky.
 *
 * Copy is existing site copy and the service data in lib/how-it-works-services.
 * No photos in this section, so nothing here depends on an IntersectionObserver
 * for images (the SVG only pauses its own animation offscreen).
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const NAV_H = 64; // SiteNav is h-16 and sticky.
const ASPECT = 1450 / 1000; // diagram viewBox
const CAP_W = 380;
const CAP_GAP = 32;

// Scroll map (0..1 over the tall section).
// Track is ~3 viewport heights. Shrink quickly, then give the six services most of the scroll.
const SHRINK_FROM = 0.02;
const SHRINK_TO = 0.12;
const SERVICES_FROM = 0.14;
const SERVICES_TO = 0.88;

/** -1 = intro/server, 0..5 = that service is current, 6 = all lit (end). */
function stepAt(p: number) {
  if (p < SERVICES_FROM) return -1;
  if (p >= SERVICES_TO) return SERVICE_NODE_COUNT;
  return Math.min(SERVICE_NODE_COUNT - 1, Math.floor(((p - SERVICES_FROM) / (SERVICES_TO - SERVICES_FROM)) * SERVICE_NODE_COUNT));
}

const BTN_LIGHT =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-[#0A0038] transition-colors hover:bg-[#F9D6F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const BTN_GHOST =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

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

/**
 * Scroll progress of a tall section as a plain MotionValue. Framer can hand
 * opacity/transform/filter derived from useScroll to a native scroll timeline,
 * whose range maths ignores our sticky stage and drifts. Copying the value
 * through useMotionValue keeps every derived value on the JS path.
 */
function useSectionProgress(ref: React.RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useMotionValue(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => p.set(v));
  useEffect(() => {
    p.set(scrollYProgress.get());
  }, [p, scrollYProgress]);
  return p;
}

function useViewport() {
  const [size, setSize] = useState({ vw: 1440, vh: 900 });
  useEffect(() => {
    const measure = () => setSize({ vw: window.innerWidth, vh: window.innerHeight });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  return size;
}

/** Eyebrow, headline, lead and email form: the existing home hero copy. */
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
        className="max-w-[20.5em] text-[clamp(1.85rem,7vw,2.5rem)] font-semibold leading-[1.12] tracking-tight text-white lg:text-[3.35rem]"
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
        style={{ pointerEvents: "auto" }}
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
        href="#service-boxes"
        {...rise(0.18)}
        style={{ pointerEvents: "auto" }}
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

/** Caption that follows the scroll: server, then each service, then the end. */
function StoryCaption({ step, reduced, className = "" }: { step: number; reduced: boolean; className?: string }) {
  const svc = step >= 0 && step < SERVICE_NODE_COUNT ? SERVICE_DETAILS[step] : null;
  return (
    <div className={`rounded-[22px] border border-white/10 bg-[#140a4a] p-5 text-white sm:p-6 ${className}`}>
      <motion.div
        key={step}
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduced ? { duration: 0 } : { duration: 0.35, ease: EASE }}
      >
        {svc ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E0C6F4]">
              Service {step + 1} of {SERVICE_NODE_COUNT}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">{svc.title}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#D9D4F0]">{svc.line}</p>
            <dl className="mt-4 space-y-2 text-[14px] leading-snug">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E0C6F4]">It starts with</dt>
                <dd className="mt-0.5 text-[#D9D4F0]">{svc.flow.trigger}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E0C6F4]">Cytron automation then</dt>
                <dd className="mt-0.5 text-[#D9D4F0]">{svc.flow.action}</dd>
              </div>
            </dl>
            <a
              href={serviceHref(svc.slug)}
              aria-label={`See how Cytron automation works for ${svc.title}`}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              See how it works
              <ChevronRight size={16} aria-hidden="true" />
            </a>
          </>
        ) : step >= SERVICE_NODE_COUNT ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E0C6F4]">Cytron automation</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">Six services, one server.</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#D9D4F0]">
              Pick the one closest to your business, or start with a free assessment.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="/contact" onClick={() => track("lead_audit_started")} className={BTN_LIGHT}>
                Free Assessment
                <ChevronRight size={16} aria-hidden="true" />
              </a>
              <a href="#service-boxes" className={BTN_GHOST}>
                See the six services
              </a>
            </div>
          </>
        ) : (
          <>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E0C6F4]">How it fits together</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">One Cytron server. A separate workflow for each business.</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#D9D4F0]">
              Each client runs in an isolated environment on our own servers, so every workflow runs on its own. Keep scrolling: the six kinds of business light up one by one.
            </p>
          </>
        )}
      </motion.div>
      <div className="mt-5 flex gap-1.5" aria-hidden="true">
        {SERVICE_DETAILS.map((s, i) => (
          <span key={s.slug} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= step ? "bg-[#E0C6F4]" : "bg-white/15"}`} />
        ))}
      </div>
    </div>
  );
}

/** Links for assistive tech: the sticky diagram is an image, so list the six services as text. */
function ServiceLinksSrOnly() {
  return (
    <ul className="sr-only">
      {SERVICE_DETAILS.map((s) => (
        <li key={s.slug}>
          <a href={serviceHref(s.slug)}>{s.title}: {s.line}</a>
        </li>
      ))}
    </ul>
  );
}

function DesktopStage({ progress, reduced, fine }: { progress: MotionValue<number>; reduced: boolean; fine: boolean }) {
  const { vw, vh } = useViewport();
  const stickyH = Math.max(0, vh - NAV_H);

  let endH = Math.min(stickyH - 48, 760);
  let endW = Math.min(endH * ASPECT, vw - 48 - CAP_W - CAP_GAP);
  if (endW < endH * ASPECT) endH = endW / ASPECT;
  const total = endW + CAP_GAP + CAP_W;
  const left0 = Math.max(24, (vw - total) / 2);
  const top0 = Math.max(0, (stickyH - endH) / 2);
  const compact = endW < 820;

  const k: [number, number] = [SHRINK_FROM, SHRINK_TO];
  const width = useTransform(progress, k, [vw, endW], { clamp: true });
  const height = useTransform(progress, k, [stickyH, endH], { clamp: true });
  const left = useTransform(progress, k, [0, left0], { clamp: true });
  const top = useTransform(progress, k, [0, top0], { clamp: true });
  const radius = useTransform(progress, k, [0, 22], { clamp: true });
  const wallpaper = useTransform(progress, k, [0, 1], { clamp: true });
  // Blurred while the headline sits on top (as on /ai-agents), sharp once it is a card.
  const blur = useTransform(progress, k, [reduced ? 0 : 14, 0], { clamp: true });
  const filter = useTransform(blur, (b) => (b > 0.2 ? `blur(${b.toFixed(1)}px)` : "none"));
  const textOp = useTransform(progress, [0, 0.06, 0.10], [1, 0.15, 0]);
  const textY = useTransform(progress, [0, 0.10], [0, -16]);
  const capOp = useTransform(progress, [0.08, 0.14], [0, 1]);
  const [textGone, setTextGone] = useState(false);
  const [blurred, setBlurred] = useState(true);
  const [step, setStep] = useState(reduced ? SERVICE_NODE_COUNT : -1);
  useMotionValueEvent(progress, "change", (v) => {
    setTextGone(v >= 0.10);
    setBlurred(v < SHRINK_TO);
    setStep(stepAt(v));
  });

  return (
    <div data-arch-host className="relative isolate h-[calc(100svh-4rem)] overflow-hidden bg-[#0A0038]">
      <motion.div className="absolute inset-0" style={{ opacity: wallpaper }} aria-hidden="true">
        <picture>
          <source srcSet="/brand/hero-bg.avif" type="image/avif" />
          <source srcSet="/brand/hero-bg.webp" type="image/webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/hero-bg.webp" alt="" className="h-full w-full object-cover object-right" />
        </picture>
        <div className="absolute inset-0 bg-[#0A0038]/45" />
      </motion.div>

      <motion.div
        className="absolute overflow-hidden will-change-[width,height]"
        style={{
          width,
          height,
          left,
          top,
          borderRadius: radius,
          borderWidth: 1,
          borderStyle: "solid",
          borderColor: "rgba(255,255,255,0.10)",
          boxShadow: "0 30px 70px rgba(0,0,0,.55)",
        }}
      >
        <motion.div className="h-full w-full" style={{ filter }}>
          <HeroArchitecture reduced={reduced} fine={fine} compact={compact} variant="services" active={step} paused={blurred} />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute inset-y-0 flex items-center"
        style={{ left: left0 + endW + CAP_GAP, width: CAP_W, opacity: capOp }}
      >
        <StoryCaption step={step} reduced={reduced} className="w-full" />
      </motion.div>

      <motion.div
        className="absolute inset-0 z-10 flex items-center justify-center px-5"
        style={{ opacity: textOp, y: textY, pointerEvents: "none", visibility: textGone ? "hidden" : "visible" }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[34rem] -translate-y-1/2 bg-[radial-gradient(55%_70%_at_50%_50%,rgba(10,0,56,0.9)_0%,rgba(10,0,56,0.6)_45%,rgba(10,0,56,0)_78%)]" aria-hidden="true" />
        <div className="relative">
          <HeroCopy reduced={reduced} center headingId="home-title-desktop" />
        </div>
        <p className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70" aria-hidden="true">
          Scroll
          <span>↓</span>
        </p>
      </motion.div>
    </div>
  );
}

function MobileStory({ progress, reduced, fine }: { progress: MotionValue<number>; reduced: boolean; fine: boolean }) {
  const [step, setStep] = useState(-1);
  useMotionValueEvent(progress, "change", (v) => setStep(stepAt(v)));
  return (
    <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col gap-4 px-4 py-4">
      <div data-arch-host className="relative w-full shrink-0 overflow-hidden rounded-[22px] border border-white/10" style={{ aspectRatio: "1230 / 880" }}>
        <HeroArchitecture reduced={reduced} fine={fine} compact variant="services" active={step} className="absolute inset-0" />
      </div>
      <StoryCaption step={step} reduced={reduced} className="min-h-0 flex-1 overflow-y-auto" />
    </div>
  );
}

export default function HomeScrollHero() {
  const reduced = useReducedMotionSafe();
  const fine = useFinePointer();
  const deskRef = useRef<HTMLDivElement>(null);
  const mobRef = useRef<HTMLDivElement>(null);
  const deskP = useSectionProgress(deskRef);
  const mobP = useSectionProgress(mobRef);

  if (reduced) {
    return (
      <section id="hero" aria-labelledby="home-title-static" className="relative overflow-hidden bg-[#0A0038]">
        <div className="cytron-hero-bg" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-6xl px-5 pb-8 pt-14 lg:pt-20">
          <HeroCopy reduced center={false} headingId="home-title-static" />
        </div>
        <div className="relative z-10 mx-auto max-w-6xl px-5 pb-12">
          <div className="relative w-full overflow-hidden rounded-[22px] border border-white/10" style={{ aspectRatio: "1450 / 1000" }}>
            <HeroArchitecture reduced fine={false} compact={false} variant="services" active={SERVICE_NODE_COUNT} className="absolute inset-0" />
          </div>
          <StoryCaption step={SERVICE_NODE_COUNT} reduced className="mt-4" />
        </div>
        <ServiceLinksSrOnly />
      </section>
    );
  }

  return (
    <section id="hero" className="relative bg-[#0A0038]">
      {/* Desktop: one tall section, a sticky stage inside it. */}
      <div ref={deskRef} className="relative hidden lg:block lg:h-[300vh]">
        <div className="sticky top-16">
          <DesktopStage progress={deskP} reduced={reduced} fine={fine} />
        </div>
      </div>

      {/* Mobile and tablet: static headline block, then a sticky card + caption. */}
      <div className="lg:hidden">
        <div className="relative overflow-hidden">
          <div className="cytron-hero-bg" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-xl px-5 pb-10 pt-14">
            <HeroCopy reduced={reduced} center={false} headingId="home-title-mobile" />
          </div>
        </div>
        <div ref={mobRef} className="relative h-[300vh]">
          <MobileStory progress={mobP} reduced={reduced} fine={fine} />
        </div>
      </div>
      <ServiceLinksSrOnly />
    </section>
  );
}
