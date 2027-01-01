"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { track } from "@vercel/analytics";
import { SERVICE_NODE_COUNT } from "@/components/marketing/ai-agents-architecture";
import { BTN_BRAND, BTN_GHOST } from "@/components/marketing/agents-hero";
import ContourBackdrop from "@/components/marketing/contour-backdrop";
import { DISPLAY } from "@/components/marketing/home-editorial";
import { HOME_STORY } from "@/components/marketing/home-story";
import NdisPhoneStory from "@/components/marketing/ndis-phone-story";
import Image from "next/image";
import { serviceHref } from "@/lib/how-it-works-services";
import { CHAPTER_MEDIA, chapterKey, type ChapterMedia } from "@/lib/home-chapter-media";
import { displayFont } from "@/lib/fonts";
import { LOGO_SOFT } from "@/lib/brand";

/*
 * Home scroll story. Eight chapters (intro, six services, close), each one
 * screen tall and led by the client's pain in very large type. Behind them a
 * sticky backdrop of slowly drifting contour lines (ContourBackdrop) in the
 * logo colours; the page scrolls natively the whole time — no pin, no
 * scroll-jacking, no wheel handling. The chapter crossing the middle of the
 * viewport sets the background tone and the highlighted jump button.
 *
 * Six native buttons (keyboard accessible) jump to each service chapter.
 * Reduced motion: still contour frame, no text animation.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

/** One background tone per chapter, all from the Cytron navy/violet family. */
export const CHAPTER_TONES = ["#0A0038", "#140a52", "#1b0c5a", "#0f1150", "#200f52", "#0c1352", "#1a0a4c", "#0A0038"];

const CHAPTERS = HOME_STORY; // trade-focused home story
const SERVICE_COUNT = CHAPTERS.filter((c) => c.slug).length;

/** Index of the chapter that crosses the vertical middle of the viewport. */
function useActiveChapter(root: React.RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-chapter]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.chapter));
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root]);
  return active;
}

/** Swappable image slot (data in lib/home-chapter-media.ts): 21:9 strip on phones, 3:2 frame on desktop. */
function ChapterImage({ media, large = false }: { media: ChapterMedia; large?: boolean }) {
  const style = {
    "--focus-m": media.focus?.mobile ?? "50% 50%",
    "--focus-d": media.focus?.desktop ?? "50% 50%",
  } as React.CSSProperties;
  return (
    <figure
      className={`relative aspect-[21/9] w-full max-w-[26rem] overflow-hidden rounded-2xl border border-white/15 bg-white/5 ${
        large ? "lg:order-2 lg:aspect-[4/3] lg:w-[min(34vw,30rem)] lg:max-w-none" : "mb-6 lg:mb-7 lg:aspect-[3/2] lg:w-[16.5rem]"
      }`}
      style={style}
    >
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes={large ? "(min-width: 1024px) 34vw, calc(100vw - 40px)" : "(min-width: 1024px) 264px, calc(100vw - 40px)"}
        quality={72}
        loading="lazy"
        className="object-cover object-[var(--focus-m)] lg:object-[var(--focus-d)]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0A0038]/35 to-transparent" />
    </figure>
  );
}

function ChapterText({ i, reduced, inlineImage = false }: { i: number; reduced: boolean; inlineImage?: boolean }) {
  const c = CHAPTERS[i];
  const isService = c.step >= 0 && c.step < SERVICE_NODE_COUNT;
  const isLast = c.step >= SERVICE_NODE_COUNT;
  const media = CHAPTER_MEDIA[chapterKey(c.step, c.slug)];
  // Reduced motion must end visible with no transform. The first (server) render does not know the
  // preference, so the hidden start state is already in the DOM: animate to visible instantly instead
  // of dropping the props, otherwise the text stays at opacity 0 / translateY(40px).
  const reveal = reduced
    ? { initial: false as const, animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { amount: 0.35, once: false },
        transition: { duration: 0.9, ease: EASE },
      };
  return (
    <motion.div {...reveal} className="pointer-events-auto min-w-0 w-full max-w-[44rem] lg:w-auto">
      {inlineImage && media && <ChapterImage media={media} />}
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#A5A6FF]">
        {isService ? (
          <>
            <span className="tabular-nums text-white">{String(c.step + 1).padStart(2, "0")}</span>
            {SERVICE_COUNT > 1 && (
              <>
                <span className="h-px w-8 bg-[#A5A6FF]/50" aria-hidden="true" />
                <span>of {String(SERVICE_COUNT).padStart(2, "0")}</span>
              </>
            )}
          </>
        ) : (
          <span>Cytron automation</span>
        )}
      </p>
      {isService && (
        <p className={`${DISPLAY} mt-3 break-words text-[clamp(2.5rem,12vw,3.4rem)] font-extrabold leading-[0.9] tracking-[-0.005em] text-[#C9CAFF] sm:text-7xl lg:text-[6.4rem]`}>{c.eyebrow}</p>
      )}
      <h3
        className={`${DISPLAY} mt-4 break-words font-bold leading-[0.95] tracking-[0.002em] text-white ${
          isService ? "text-[clamp(1.9rem,8.5vw,2.15rem)] sm:text-5xl lg:text-[3.7rem]" : "text-[2.9rem] sm:text-6xl lg:text-[5.4rem]"
        }`}
      >
        {c.pain}
      </h3>
      <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#D9D4F0] sm:text-lg">{c.line}</p>
      {c.how && <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/90 sm:text-[17px]">{c.how}</p>}
      {c.slug ? (
        <a
          href={serviceHref(c.slug)}
          aria-label={`See how it works: ${c.eyebrow}`}
          className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
        >
          See how it works
          <ChevronRight size={16} aria-hidden="true" />
        </a>
      ) : isLast ? (
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/contact" onClick={() => track("lead_audit_started")} className={BTN_BRAND}>
            Free Automation Assessment
            <ChevronRight size={16} aria-hidden="true" />
          </a>
          <a href="/services" className={BTN_GHOST}>
            See all services
          </a>
          <a href="/pricing" className={BTN_GHOST}>
            See pricing
          </a>
        </div>
      ) : null}
      {/* A booking CTA after every second service chapter (02, 04, 06). */}
      {isService && c.step % 2 === 1 && (
        <div className="mt-3">
          <a href="/contact" onClick={() => track("lead_audit_started")} className={BTN_BRAND}>
            Free Automation Assessment
            <ChevronRight size={16} aria-hidden="true" />
          </a>
        </div>
      )}
    </motion.div>
  );
}

/** True while the chapter zone covers the middle of the viewport (so the pill bar is only live there). */
function useInZone(root: React.RefObject<HTMLElement | null>) {
  const [inZone, setInZone] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInZone(e.isIntersecting), { rootMargin: "-35% 0px -35% 0px", threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [root]);
  return inZone;
}

function ChapterNav({ active, onJump, inZone }: { active: number; onJump: (chapter: number) => void; inZone: boolean }) {
  return (
    // visibility:hidden outside the zone removes the pills from view and from the tab order together.
    <nav aria-label="Service chapters" className={`pointer-events-auto transition-opacity duration-300 ${inZone ? "opacity-100" : "invisible opacity-0"}`}>
      <ol className="flex gap-1 rounded-full border border-white/10 bg-[#0A0038]/95 p-1 backdrop-blur-md lg:gap-1.5">
        {CHAPTERS.map((c, i) => {
          if (c.step < 0 || c.step >= SERVICE_NODE_COUNT) return null;
          const current = active === i;
          return (
            <li key={c.slug}>
              <button
                type="button"
                onClick={() => onJump(i)}
                aria-current={current ? "step" : undefined}
                aria-label={`${String(c.step + 1).padStart(2, "0")} ${c.eyebrow}`}
                className={`group flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border px-3 text-xs font-semibold tabular-nums tracking-[0.12em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  current ? "border-[#C9CAFF]/70 bg-white/10 text-white" : "border-white/25 text-white/75 hover:border-white/45 hover:text-white"
                }`}
              >
                <span>{String(c.step + 1).padStart(2, "0")}</span>
                <span className={`hidden whitespace-nowrap uppercase lg:inline ${current ? "" : "lg:hidden lg:group-hover:inline lg:group-focus-visible:inline"}`}>{c.eyebrow}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default function HomeChapters({ reduced }: { reduced: boolean; fine?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const active = useActiveChapter(trackRef);
  const inZone = useInZone(sectionRef);
  const tone = CHAPTER_TONES[active] ?? CHAPTER_TONES[0];

  const jump = (chapter: number) => {
    const el = trackRef.current?.querySelector<HTMLElement>(`[data-chapter="${chapter}"]`);
    el?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero-story"
      aria-labelledby="story-title"
      className={`relative scroll-mt-16 text-white transition-colors duration-700 ${displayFont.variable}`}
      style={{ backgroundColor: tone }}
      data-chapter-active={active}
    >
      <a
        href="#service-boxes"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#0B1020] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Skip the service chapters
      </a>
      <h2 id="story-title" className="sr-only">
        What Cytron automation takes off your plate, one kind of business at a time
      </h2>
      <p className="sr-only" aria-live="polite">
        {CHAPTERS[active]?.eyebrow}
      </p>

      {/* Sticky backdrop: contour lines stay in view while the chapters scroll over them. Native scroll only. */}
      <div className="pointer-events-none sticky top-16 z-0 h-[calc(100svh-4rem)] overflow-hidden">
        <ContourBackdrop tone={tone} line={LOGO_SOFT} reduced={reduced} scrollRef={sectionRef} />
      </div>
      {/* Chapter nav lives above the text so copy never runs over it. */}
      {/* Desktop only: on phones the bar would cover the copy, so the chapters and the skip link do the job there. */}
      <div className="pointer-events-none sticky top-16 z-20 hidden h-0 lg:block">
        <div className="pointer-events-auto absolute right-8 top-4 flex justify-end">
          <ChapterNav active={active} onJump={jump} inZone={inZone} />
        </div>
      </div>

      {/* The chapters scroll over the backdrop. */}
      <div ref={trackRef} className="pointer-events-none relative z-10 -mt-[calc(100svh-4rem)]">
        {CHAPTERS.map((c, i) => {
          const media = CHAPTER_MEDIA[chapterKey(c.step, c.slug)];
          const isNdis = c.slug === "ndis";
          return (
            <article
              key={c.step}
              id={c.slug ? `chapter-${c.slug}` : undefined}
              data-chapter={i}
              aria-label={c.eyebrow}
              className="flex min-h-[72svh] items-end px-5 pb-10 pt-20 sm:min-h-[78svh] sm:px-8 lg:min-h-[86svh] lg:items-center lg:px-[6vw] lg:pb-0 lg:pt-0"
            >
              <div className="pointer-events-none flex w-full min-w-0 flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
                {!isNdis && media && <ChapterImage media={media} large />}
                <ChapterText i={i} reduced={reduced} inlineImage={isNdis} />
                {isNdis && <NdisPhoneStory reduced={reduced} />}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
