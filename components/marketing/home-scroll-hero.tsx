"use client";

import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { AgentsHero, AgentsStaticHero, BTN_BRAND, useFinePointer } from "@/components/marketing/agents-hero";
import HomeChapters from "@/components/marketing/home-chapters";
import { STAGED_TITLE_CLASS, StagedTitle } from "@/components/marketing/home-editorial";
import { displayFont } from "@/lib/fonts";

/** Home hero copy: what Cytron does, for whom, where. Every claim is already on the site (pricing, services, footer, JSON-LD). */
export const HOME_HERO = {
  title: "The office work behind a trade business, handled in the background.",
  eyebrow: "Cytron automation for trade businesses, Gold Coast",
  lead: "When the team is on the tools, the phone still rings and the paperwork still builds up. Cytron automation handles missed calls, bookings, quote follow-up and invoices on our own servers — and holds anything unusual for a person. Start with a Free Automation Assessment.",
  secondaryLabel: "See how trade works",
};

/*
 * Home top: the /ai-agents hero (same copy, buttons, SCROLL hint and blurred
 * diagram), with the headline staged editorially. Below it, the scroll story
 * (HomeChapters): one chapter per service, led by the client's pain, over a
 * sticky 3D backdrop. The page never pins or eats the wheel.
 */

/**
 * GSAP ScrollTrigger reads the intro's scroll progress (no pin, no scrub
 * smoothing, so the wheel moves the page 1:1). GSAP is imported after
 * hydration so it stays out of the first-load bundle.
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

export default function HomeScrollHero() {
  const reduced = useReducedMotionSafe();
  const fine = useFinePointer();
  const introRef = useRef<HTMLDivElement>(null);
  const progress = useIntroProgress(introRef);
  // Fade the intro backdrop into the story's first tone instead of a hard seam.
  const introOp = useTransform(progress, [0, 0.15, 0.6], [1, 1, 0]);
  const bottomScrim = useTransform(progress, [0, 0.1, 0.35], [0, 1, 1]);
  const heroProps = {
    reduced,
    fine,
    headingId: "home-title",
    secondaryHref: "#hero-story",
    secondaryLabel: HOME_HERO.secondaryLabel,
    eyebrow: HOME_HERO.eyebrow,
    lead: HOME_HERO.lead,
    decorativeHeading: true,
    title: <StagedTitle reduced={reduced} />,
    titleClassName: STAGED_TITLE_CLASS,
    eyebrowClassName: "text-[#A5A6FF]",
    primaryClassName: BTN_BRAND,
  };

  return (
    <>
      <section id="hero" aria-labelledby="home-title" className={`relative bg-[#0A0038] ${displayFont.variable}`}>
        {/* The page's one H1. The two staged copies below are decorative (aria-hidden), whichever one is shown. */}
        <h1 id="home-title" className="sr-only">{HOME_HERO.title}</h1>
        {reduced ? (
          <AgentsStaticHero {...heroProps} architecture={false} still />
        ) : (
          <>
            <div className="lg:hidden">
              <AgentsStaticHero {...heroProps} title={<StagedTitle reduced />} architecture={false} still />
            </div>
            <div ref={introRef} className="relative hidden h-[calc(100svh-4rem)] lg:block">
              <motion.div className="h-full" style={{ opacity: introOp }}>
                <AgentsHero {...heroProps} progress={progress} />
              </motion.div>
              {/* Keep the seam blend below the headline and CTA row so the last
                  line never loses contrast on shorter viewports. */}
              <motion.div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[12%] bg-gradient-to-b from-transparent to-[#0A0038]"
                style={{ opacity: bottomScrim }}
                aria-hidden="true"
              />
            </div>
          </>
        )}
      </section>
      <HomeChapters reduced={reduced} fine={fine} />
    </>
  );
}
