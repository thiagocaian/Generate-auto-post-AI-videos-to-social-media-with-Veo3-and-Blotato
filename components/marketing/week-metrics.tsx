"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";

const METRICS = [
  { target: 6, suffix: "", label: "Weekend enquiries handled" },
  { target: 4, suffix: "", label: "Jobs already booked" },
  { target: 40, suffix: "s", label: "Missed-call text back" },
  { target: 3, suffix: "", label: "Review requests sent" },
];

function CountUp({
  target,
  suffix,
  start,
  reduced,
}: {
  target: number;
  suffix: string;
  start: boolean;
  reduced: boolean;
}) {
  const [n, setN] = useState(reduced ? target : 0);
  useEffect(() => {
    if (!start) return;
    if (reduced) {
      setN(target);
      return;
    }
    let raf = 0;
    const duration = 1200;
    let t0 = 0;
    const tick = (t: number) => {
      if (!t0) t0 = t;
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, reduced]);
  return (
    <>
      {n}
      {suffix}
    </>
  );
}

export default function WeekMetrics() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotionSafe();

  return (
    <section
      ref={ref}
      aria-labelledby="week-metrics-heading"
      className="border-b border-white/10 bg-[#0A0038]"
    >
      <div className="mx-auto max-w-6xl px-5 py-10 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2
            id="week-metrics-heading"
            className="text-[15px] font-semibold tracking-tight text-white sm:text-base"
          >
            A typical week for an Australian trade business
          </h2>
          <p className="rounded-full border border-[#C9CAFF]/40 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white">Illustrative example</p>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: reduced ? 0 : i * 0.07, duration: 0.35, ease: "easeOut" }}
            >
              <dt className="text-xs font-medium leading-snug text-[#D9D4F0]">{m.label}</dt>
              <dd className="mt-1 text-3xl font-semibold tabular-nums tracking-tight text-white sm:text-4xl">
                <CountUp target={m.target} suffix={m.suffix} start={inView} reduced={reduced} />
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
