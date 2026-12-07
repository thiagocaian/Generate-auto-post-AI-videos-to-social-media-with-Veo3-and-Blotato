"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { track } from "@vercel/analytics";
import HeroArchitecture, { SERVICE_NODE_COUNT } from "@/components/marketing/ai-agents-architecture";
import { BTN_GHOST, BTN_LIGHT } from "@/components/marketing/agents-hero";
import ServicesStage3D from "@/components/marketing/home-three/services-stage-3d";
import { DISPLAY } from "@/components/marketing/home-editorial";
import { STORY } from "@/components/marketing/home-story";
import NdisPhoneStory from "@/components/marketing/ndis-phone-story";
import Image from "next/image";
import { serviceHref } from "@/lib/how-it-works-services";
import { CHAPTER_MEDIA, chapterKey, type ChapterMedia } from "@/lib/home-chapter-media";
import { displayFont } from "@/lib/fonts";

/*
 * Home scroll story. Eight chapters (intro, six services, close), each one
 * screen tall and led by the client's pain in very large type. The 3D stage
 * (or the SVG diagram) sits in a sticky backdrop behind the text: the page
 * scrolls natively the whole time — no pin, no scroll-jacking, no wheel
 * handling. The chapter crossing the middle of the viewport sets the lit
 * service and the background tone; a GSAP ScrollTrigger (scrub 0.2) feeds a
 * 0–1 progress value that moves the camera along its path.
 *
 * Six native buttons (keyboard accessible) jump to each service chapter.
 * Reduced motion: no camera path or text animation; the SVG diagram follows
 * the chapter in view.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

/** One background tone per chapter, all from the Cytron navy/violet family. */
export const CHAPTER_TONES = ["#0A0038", "#140a52", "#1b0c5a", "#0f1150", "#200f52", "#0c1352", "#1a0a4c", "#0A0038"];

const CHAPTERS = STORY; // step -1 … 6, in order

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

function useInView(ref: React.RefObject<HTMLElement | null>, margin = "0px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return inView;
}

/**
 * Camera progress over the chapter track, 0 → 1 (chapter k sits at k / 7).
 * A GSAP ScrollTrigger (scrub 0.2, no pin) reads the raw scroll position;
 * it is then mapped through the real chapter offsets, so a chapter taller
 * than the screen (NDIS) holds the camera on its service while it is read,
 * and the camera only travels during the last screen before the next one.
 * GSAP is imported after hydration so it stays out of the first-load bundle.
 */
function useTrackProgress(track: React.RefObject<HTMLElement | null>, enabled: boolean) {
  const progress = useRef(0);
  useEffect(() => {
    if (!enabled) return;
    let kill: (() => void) | undefined;
    let cancelled = false;
    const m = { d: [] as number[], h: [] as number[], D: 1, vh: 1 };
    const measure = () => {
      const el = track.current;
      if (!el) return;
      const items = Array.from(el.querySelectorAll<HTMLElement>("[data-chapter]"));
      const top0 = el.getBoundingClientRect().top;
      m.d = items.map((i) => i.getBoundingClientRect().top - top0);
      m.h = items.map((i) => i.offsetHeight);
      m.vh = window.innerHeight;
      m.D = Math.max(1, el.offsetHeight - m.vh);
    };
    const remap = (p: number) => {
      const n = m.d.length;
      if (n < 2) return p;
      const y = p * m.D;
      let k = 0;
      for (let i = n - 1; i >= 0; i--) if (y >= m.d[i]) { k = i; break; }
      if (k >= n - 1) return 1;
      const holdEnd = m.d[k] + Math.max(0, m.h[k] - m.vh);
      const next = Math.min(m.d[k + 1], m.D);
      const frac = y <= holdEnd || next <= holdEnd ? 0 : Math.min(1, (y - holdEnd) / (next - holdEnd));
      return (k + frac) / (n - 1);
    };
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      const el = track.current;
      if (cancelled || !el) return;
      gsap.registerPlugin(ScrollTrigger);
      measure();
      const proxy = { p: 0 };
      const tween = gsap.to(proxy, {
        p: 1,
        ease: "none",
        onUpdate: () => {
          progress.current = remap(proxy.p);
        },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.2, invalidateOnRefresh: true, onRefresh: measure },
      });
      kill = () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    })();
    return () => {
      cancelled = true;
      kill?.();
    };
  }, [track, enabled]);
  return progress;
}

/** Swappable image slot (data in lib/home-chapter-media.ts): 21:9 strip on phones, 3:2 frame on desktop. */
function ChapterImage({ media }: { media: ChapterMedia }) {
  const style = {
    "--focus-m": media.focus?.mobile ?? "50% 50%",
    "--focus-d": media.focus?.desktop ?? "50% 50%",
  } as React.CSSProperties;
  return (
    <figure className="relative mb-6 aspect-[21/9] w-full max-w-[26rem] overflow-hidden rounded-2xl border border-white/15 bg-white/5 lg:mb-7 lg:aspect-[3/2] lg:w-[16.5rem]" style={style}>
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes="(min-width: 1024px) 264px, (min-width: 640px) 416px, calc(100vw - 40px)"
        className="object-cover object-[var(--focus-m)] lg:object-[var(--focus-d)]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0A0038]/35 to-transparent" />
    </figure>
  );
}

function ChapterText({ i, reduced }: { i: number; reduced: boolean }) {
  const c = CHAPTERS[i];
  const isService = c.step >= 0 && c.step < SERVICE_NODE_COUNT;
  const isLast = c.step >= SERVICE_NODE_COUNT;
  const media = CHAPTER_MEDIA[chapterKey(c.step, c.slug)];
  const reveal = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { amount: 0.35, once: false },
        transition: { duration: 0.9, ease: EASE },
      };
  return (
    <motion.div {...reveal} className="pointer-events-auto w-full max-w-[44rem]">
      {media && <ChapterImage media={media} />}
      <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E0C6F4]">
        {isService ? (
          <>
            <span className="tabular-nums text-white">{String(c.step + 1).padStart(2, "0")}</span>
            <span className="h-px w-8 bg-[#E0C6F4]/50" aria-hidden="true" />
            <span>of 06</span>
          </>
        ) : (
          <span>Cytron automation</span>
        )}
      </p>
      {isService && (
        <p className={`${DISPLAY} mt-3 text-[3.4rem] font-extrabold leading-[0.9] tracking-[-0.005em] text-[#E4B0EA] sm:text-7xl lg:text-[6.4rem]`}>{c.eyebrow}</p>
      )}
      <h3
        className={`${DISPLAY} mt-4 font-bold leading-[0.95] tracking-[0.002em] text-white ${
          isService ? "text-[2.15rem] sm:text-5xl lg:text-[3.7rem]" : "text-[2.9rem] sm:text-6xl lg:text-[5.4rem]"
        }`}
      >
        {c.pain}
      </h3>
      <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#D9D4F0] sm:text-lg">{c.line}</p>
      {c.how && <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/90 sm:text-[17px]">{c.how}</p>}
      {c.slug ? (
        <a
          href={serviceHref(c.slug)}
          aria-label={`See how Cytron automation works for ${c.eyebrow}`}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
        >
          See how it works
          <ChevronRight size={16} aria-hidden="true" />
        </a>
      ) : isLast ? (
        <div className="mt-8 flex flex-wrap gap-3">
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
  );
}

function ChapterNav({ active, onJump }: { active: number; onJump: (chapter: number) => void }) {
  return (
    <nav aria-label="Service chapters" className="pointer-events-auto">
      <ol className="flex gap-1 rounded-full border border-white/10 bg-[#0A0038]/70 p-1 backdrop-blur-md lg:gap-1.5">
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
                className={`group flex items-center gap-2 rounded-full border px-2.5 py-1 text-[11px] font-semibold tabular-nums tracking-[0.12em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  current ? "border-[#F9D6F9]/70 bg-white/10 text-white" : "border-white/15 text-white/60 hover:border-white/40 hover:text-white"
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

export default function HomeChapters({ reduced, fine }: { reduced: boolean; fine: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const active = useActiveChapter(trackRef);
  const near = useInView(sectionRef, "200px 0px");
  const tabHidden = useHiddenTab();
  const progress = useTrackProgress(trackRef, !reduced);
  const step = CHAPTERS[active]?.step ?? -1;
  const tone = CHAPTER_TONES[active] ?? CHAPTER_TONES[0];

  const jump = (chapter: number) => {
    const el = trackRef.current?.querySelector<HTMLElement>(`[data-chapter="${chapter}"]`);
    el?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };
  const onSelectService = (serviceIndex: number) => jump(CHAPTERS.findIndex((c) => c.step === serviceIndex));

  return (
    <section
      ref={sectionRef}
      id="hero-story"
      aria-labelledby="story-title"
      className={`relative scroll-mt-16 text-white transition-colors duration-700 ${displayFont.variable}`}
      style={{ backgroundColor: tone }}
      data-chapter-active={active}
    >
      <h2 id="story-title" className="sr-only">
        What Cytron automation takes off your plate, one kind of business at a time
      </h2>
      <p className="sr-only" aria-live="polite">
        {CHAPTERS[active]?.eyebrow}
      </p>

      {/* Sticky backdrop: stays in view while the chapters scroll over it. Native scroll only. */}
      <div className="pointer-events-none sticky top-16 z-0 h-[calc(100svh-4rem)] overflow-hidden">
        <div className="pointer-events-auto absolute inset-0">
          <ServicesStage3D
            reduced={reduced}
            fine={fine}
            active={step}
            tone={tone}
            progress={progress}
            visible={near && !tabHidden}
            onSelect={onSelectService}
            fallback={
              <div className="absolute inset-x-3 top-[9%] aspect-[1230/880] overflow-hidden rounded-[22px] border border-white/10 lg:inset-x-auto lg:right-[4%] lg:top-1/2 lg:w-[50%] lg:-translate-y-1/2">
                <HeroArchitecture
                  reduced={reduced}
                  fine={fine}
                  compact
                  variant="services"
                  active={step}
                  paused={reduced || !near}
                  onSelectService={onSelectService}
                  className="absolute inset-0"
                />
              </div>
            }
          />
        </div>
        {/* Scrims keep the large type readable: left on desktop, bottom on phones. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[6] hidden lg:block"
          style={{ background: `linear-gradient(90deg, ${tone} 0%, ${tone}f5 40%, ${tone}a6 52%, ${tone}00 68%)`, transition: "background 700ms" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-[6] h-[62%] lg:hidden"
          style={{ background: `linear-gradient(180deg, ${tone}00 0%, ${tone}d9 38%, ${tone} 70%)`, transition: "background 700ms" }}
        />
        <div className="absolute left-4 right-4 top-4 z-[7] flex justify-center lg:left-auto lg:right-8 lg:top-auto lg:bottom-8">
          <ChapterNav active={active} onJump={jump} />
        </div>
      </div>

      {/* The chapters scroll over the backdrop. */}
      <div ref={trackRef} className="pointer-events-none relative z-10 -mt-[calc(100svh-4rem)]">
        {CHAPTERS.map((c, i) => (
          <article
            key={c.step}
            id={c.slug ? `chapter-${c.slug}` : undefined}
            data-chapter={i}
            aria-label={c.eyebrow}
            className="flex min-h-[calc(100svh-4rem)] items-end px-5 pb-14 pt-24 sm:px-8 lg:items-center lg:px-[6vw] lg:pb-0 lg:pt-0"
          >
            {c.slug === "ndis" ? (
              <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-center lg:gap-14">
                <ChapterText i={i} reduced={reduced} />
                <NdisPhoneStory reduced={reduced} />
              </div>
            ) : (
              <ChapterText i={i} reduced={reduced} />
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
