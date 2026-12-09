"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Check, Inbox, PenLine, ShieldCheck, UserCheck } from "lucide-react";

/*
 * /ai-agents: one small explanatory demo, in the style of the NDIS phone story
 * on the home. Example content only (no names, numbers or promises).
 *   1. New enquiry   — a customer message arrives.
 *   2. Checks done   — order, address and stock are checked (the page's own wording).
 *   3. Reply drafted — the agent drafts a reply, marked Draft.
 *   4. Team approves — a person approves it.
 * Plays only while in view, then loops. Reduced motion: still final state, no timers.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const STEP_MS = [2600, 2800, 3600, 3000];
const CUSTOMER = "Hi, can you tell me where my order is up to?";
const REPLY = "Thanks for getting in touch. Your order has been checked and we will send tracking once it ships.";

const STEPS = [
  { title: "New enquiry", icon: Inbox },
  { title: "Checks done", icon: ShieldCheck },
  { title: "Reply drafted", icon: PenLine },
  { title: "Your team approves", icon: UserCheck },
];
const CHECKS = ["Order", "Address", "Stock"];

function useTyped(text: string, run: boolean, done: boolean) {
  const [n, setN] = useState(done ? text.length : 0);
  useEffect(() => {
    if (done) return setN(text.length);
    if (!run) return setN(0);
    setN(0);
    const id = window.setInterval(() => setN((v) => (v >= text.length ? v : v + 2)), 34);
    return () => window.clearInterval(id);
  }, [text, run, done]);
  return text.slice(0, n);
}

const enter = { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, transition: { duration: 0.5, ease: EASE } };

export default function AgentReplyDemo({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [step, setStep] = useState(reduced ? 3 : 0);

  useEffect(() => {
    if (reduced) return setStep(3);
    if (!inView) return;
    const t = window.setTimeout(() => setStep((s) => (s + 1) % STEPS.length), STEP_MS[step]);
    return () => window.clearTimeout(t);
  }, [step, inView, reduced]);

  // Start again from the first step each time it scrolls back into view.
  useEffect(() => {
    if (!reduced && inView) setStep(0);
  }, [inView, reduced]);

  const customerText = useTyped(CUSTOMER, step === 0, reduced || step > 0);
  const replyText = useTyped(REPLY, step === 2, reduced || step > 2);
  const bubble = "rounded-2xl border border-white/12 bg-white/[0.06] px-3.5 py-3 text-[13.5px] leading-snug text-[#C9CAFF]";

  return (
    <section ref={ref} className="cytron-contours py-16 sm:py-24" aria-labelledby="agent-demo-title" style={{ "--contour-alpha": 0.2, "--contour-x": "70%" } as React.CSSProperties}>
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#A5A6FF]">Example</p>
          <h2 id="agent-demo-title" className="sr-only">An agent replies to a customer message</h2>
          <ol className="space-y-2" aria-label="Steps in the example">
            {STEPS.map((s, i) => {
              const on = i === step;
              const done = i < step || reduced;
              return (
                <li
                  key={s.title}
                  aria-current={on && !reduced ? "step" : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded-xl border px-3 py-2 transition-colors duration-500 ${on && !reduced ? "border-[#A5A6FF]/60 bg-white/10" : "border-white/10 bg-transparent"}`}
                >
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-500 ${done || on ? "border-[#C9CAFF]/60 bg-[#5B5CF6] text-white" : "border-white/20 text-[#C9CAFF]"}`}>
                    {done && !on ? <Check size={16} strokeWidth={2.6} aria-hidden="true" /> : <s.icon size={16} aria-hidden="true" />}
                  </span>
                  <span className="font-[family-name:var(--font-display)] text-[1.4rem] font-bold uppercase leading-none text-white sm:text-[1.6rem]">{s.title}</span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mx-auto w-full max-w-[21.5rem] rounded-[2rem] border border-white/12 bg-[#0e0745]/90 p-4 sm:p-5" data-agent-step={step}>
          <p className="sr-only">
            Example: a customer message comes in. The agent checks the order, address and stock, drafts a reply, and your team approves it before it is sent.
          </p>
          <div aria-hidden="true" className="relative rounded-[2.6rem] border border-white/20 bg-[#0d0640] p-2.5">
            <div className="relative h-[27rem] overflow-hidden rounded-[2.1rem] bg-gradient-to-b from-[#1b0c5c] to-[#120848] px-3.5 pb-4 pt-8">
              <div className="absolute left-1/2 top-2.5 h-4 w-20 -translate-x-1/2 rounded-full bg-black/60" />
              <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Customer message</p>
              <div className="flex flex-col gap-2.5">
                {/* 1. Customer message */}
                <div className={`${bubble} max-w-[88%] self-start`}>
                  <p className="min-h-[2.6rem]">{customerText}</p>
                </div>

                {/* 2. Checks */}
                <AnimatePresence initial={false}>
                  {step >= 1 && (
                    <motion.div key="checks" {...(reduced ? {} : enter)} className="flex flex-wrap gap-2">
                      {CHECKS.map((c, i) => (
                        <motion.span
                          key={c}
                          initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.35, delay: reduced ? 0 : 0.25 + i * 0.35 }}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#C9CAFF]/40 bg-[#C9CAFF]/10 px-2.5 py-1 text-xs font-bold text-[#C9CAFF]"
                        >
                          <Check size={12} strokeWidth={3} />
                          {c}
                        </motion.span>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* 3. Drafted reply */}
                <AnimatePresence initial={false}>
                  {step >= 2 && (
                    <motion.div key="reply" {...(reduced ? {} : enter)} className={`${bubble} max-w-[92%] self-end border-[#C9CAFF]/30`}>
                      <div className="mb-1.5 flex items-center justify-between gap-3">
                        <p className="text-[13px] font-bold text-white">Agent reply</p>
                        <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${step >= 3 ? "bg-emerald-400/20 text-emerald-300" : "bg-[#C9CAFF]/15 text-[#C9CAFF]"}`}>
                          {step >= 3 ? "Approved" : "Draft"}
                        </span>
                      </div>
                      <p className="min-h-[4.2rem]">
                        {replyText}
                        {step === 2 && !reduced && <span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-[#C9CAFF]" />}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* 4. Approval */}
                <AnimatePresence initial={false}>
                  {step >= 3 && (
                    <motion.div key="approve" {...(reduced ? {} : enter)}>
                      <div className="flex h-12 items-center justify-center gap-2 rounded-xl bg-white text-[15px] font-bold text-[#0A0038]">
                        <Check size={18} strokeWidth={2.6} />
                        Approved by your team
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
