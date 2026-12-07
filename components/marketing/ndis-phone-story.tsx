"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Check, FileText, Mic, PenLine } from "lucide-react";

/*
 * NDIS chapter: a literal four-step phone story instead of an abstract
 * diagram. Example content only (no names, numbers or prices).
 *   1. Record — the support worker records a short voice note after the shift.
 *   2. Draft  — a progress note types itself out, marked Draft.
 *   3. Approve — a person taps Approve and signs.
 *   4. Invoice — an invoice draft slides in: "Draft, ready to check".
 * Loops only while in view. Reduced motion: static final state (all four).
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const STEP_MS = [2600, 3400, 2400, 3200];
const NOTE = "Shopping and meal prep together. The participant chose the recipe and led the cooking. No incidents.";

const STEPS = [
  { title: "Record a voice note", icon: Mic },
  { title: "A draft note appears", icon: FileText },
  { title: "A person approves", icon: PenLine },
  { title: "Invoice draft, ready", icon: Check },
];

function Waveform({ live }: { live: boolean }) {
  const bars = [0.35, 0.7, 0.5, 0.9, 0.45, 0.8, 0.6, 1, 0.5, 0.75, 0.4, 0.65, 0.3];
  return (
    <div className="flex h-8 items-center gap-[3px]" aria-hidden="true">
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className="w-[3px] rounded-full bg-[#F9D6F9]"
          initial={false}
          animate={live ? { scaleY: [h * 0.4, h, h * 0.55, h * 0.9, h * 0.4] } : { scaleY: h * 0.7 }}
          transition={live ? { duration: 1.1, repeat: Infinity, delay: i * 0.06, ease: "easeInOut" } : { duration: 0.3 }}
          style={{ height: "100%", originY: 0.5 }}
        />
      ))}
    </div>
  );
}

function useTyped(text: string, run: boolean, done: boolean) {
  const [n, setN] = useState(done ? text.length : 0);
  useEffect(() => {
    if (done) return setN(text.length);
    if (!run) return setN(0);
    setN(0);
    const id = window.setInterval(() => setN((v) => (v >= text.length ? v : v + 2)), 38);
    return () => window.clearInterval(id);
  }, [text, run, done]);
  return text.slice(0, n);
}

const card = "rounded-2xl border border-white/12 bg-white/[0.06] p-3.5";
const enter = { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: { duration: 0.55, ease: EASE } };

export default function NdisPhoneStory({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [step, setStep] = useState(reduced ? 3 : 0);

  useEffect(() => {
    if (reduced) return setStep(3);
    if (!inView) return;
    const t = window.setTimeout(() => setStep((s) => (s + 1) % 4), STEP_MS[step]);
    return () => window.clearTimeout(t);
  }, [step, inView, reduced]);

  // Restart from the first step each time it scrolls back into view.
  useEffect(() => {
    if (!reduced && inView) setStep(0);
  }, [inView, reduced]);

  const typed = useTyped(NOTE, step === 1, reduced || step > 1);
  const S = STEPS[step];
  const Icon = S.icon;

  return (
    <div ref={ref} className="pointer-events-auto w-full max-w-[21.5rem] rounded-[2rem] border border-white/12 bg-[#0e0745]/90 p-4 backdrop-blur-md sm:p-5" data-ndis-step={step}>
      <p className="sr-only">
        Example: after the shift, a support worker records a short voice note. It becomes a draft progress note, a person approves and signs it, and an invoice draft is ready to check.
      </p>
      <div aria-hidden="true">
        {/* One idea per step, in large type */}
        <div className="mb-4 flex items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#F9D6F9]/50 bg-white/10">
            <Icon size={19} color="#F9D6F9" strokeWidth={2} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E0C6F4]">Step {step + 1} of 4</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={step} {...(reduced ? {} : enter)} className="font-[family-name:var(--font-display)] text-[1.75rem] font-bold uppercase leading-[0.95] text-white">
                {S.title}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Phone */}
        <div className="relative rounded-[2.6rem] border border-white/20 bg-[#0d0640] p-2.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
          <div className="relative h-[30rem] overflow-hidden rounded-[2.1rem] bg-gradient-to-b from-[#1b0c5c] to-[#120848] px-3.5 pb-4 pt-8">
            <div className="absolute left-1/2 top-2.5 h-4 w-20 -translate-x-1/2 rounded-full bg-black/60" />
            <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">After the shift</p>
            <div className="flex flex-col gap-2.5">
              {/* 1. Voice note */}
              <div className={`${card} flex items-center gap-3`}>
                <motion.span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#F9D6F9] text-[#1b0c5c]"
                  animate={!reduced && step === 0 ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                  transition={{ duration: 1.1, repeat: !reduced && step === 0 ? Infinity : 0 }}
                >
                  <Mic size={20} strokeWidth={2.2} />
                </motion.span>
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-white">{step === 0 && !reduced ? "Recording…" : "Voice note"}</p>
                  <Waveform live={!reduced && step === 0} />
                </div>
              </div>

              {/* 2. Draft progress note */}
              <AnimatePresence initial={false}>
                {step >= 1 && (
                  <motion.div key="note" {...(reduced ? {} : enter)} className={card}>
                    <div className="flex items-center justify-between">
                      <p className="text-[15px] font-bold text-white">Progress note</p>
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${step >= 2 ? "bg-emerald-400/20 text-emerald-300" : "bg-[#F9D6F9]/15 text-[#F9D6F9]"}`}>
                        {step >= 2 ? "Approved" : "Draft"}
                      </span>
                    </div>
                    <p className="mt-1.5 min-h-[3.9rem] text-[13.5px] leading-snug text-[#D9D4F0]">
                      {typed}
                      {step === 1 && !reduced && <span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-[#F9D6F9]" />}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 3. Approve / sign */}
              <AnimatePresence initial={false}>
                {step >= 2 && (
                  <motion.div key="approve" {...(reduced ? {} : enter)}>
                    <motion.div
                      className="flex h-12 items-center justify-center gap-2 rounded-xl bg-white text-[15px] font-bold text-[#0A0038]"
                      animate={!reduced && step === 2 ? { scale: [1, 0.94, 1] } : { scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.7 }}
                    >
                      <Check size={18} strokeWidth={2.6} />
                      Approved and signed
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 4. Invoice draft */}
              <AnimatePresence initial={false}>
                {step >= 3 && (
                  <motion.div
                    key="invoice"
                    initial={reduced ? false : { opacity: 0, x: 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className={`${card} border-[#F9D6F9]/40`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-[15px] font-bold text-white">Invoice</p>
                      <span className="rounded-full bg-[#F9D6F9]/15 px-2 py-0.5 text-[11px] font-bold text-[#F9D6F9]">Draft, ready to check</span>
                    </div>
                    <div className="mt-2.5 space-y-1.5">
                      {["Support item", "Hours", "Shift date"].map((l) => (
                        <div key={l} className="flex items-center justify-between text-[12.5px] text-[#D9D4F0]">
                          <span>{l}</span>
                          <span className="h-2 w-16 rounded-full bg-white/15" />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
        {/* Step dots */}
        <div className="mt-4 flex justify-center gap-1.5">
          {STEPS.map((s, i) => (
            <span key={s.title} className={`h-1.5 rounded-full transition-all duration-300 ${i === step ? "w-6 bg-white" : i < step ? "w-1.5 bg-[#E0C6F4]" : "w-1.5 bg-white/25"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
