"use client";

import React, { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";

/*
 * Process steps that light up one after another as the list scrolls into view.
 * The text is always fully visible and at full contrast; only the number badge,
 * the card edge and a connecting line change. Lit steps stay lit.
 * Reduced motion (and before hydration finishes): all steps shown lit, no animation.
 */
export type SequenceStep = { n: string; t: string; d: string };

export default function StepSequence({ steps, label }: { steps: SequenceStep[]; label: string }) {
  const reduced = useReducedMotionSafe();
  const ref = useRef<HTMLOListElement>(null);
  const [lit, setLit] = useState(0);
  const [progress, setProgress] = useState(0);
  // The list starts lighting when its top reaches 85% of the viewport and has
  // finished when its top reaches 45%, so the sequence plays over a short scroll.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.45"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const p = Math.min(1, Math.max(0, v));
    setProgress((old) => Math.max(old, p));
    setLit((old) => Math.max(old, Math.min(steps.length, Math.ceil(p * steps.length - 0.001))));
  });
  const all = reduced;
  const count = all ? steps.length : lit;
  const fill = all ? 1 : progress;

  return (
    <div className="relative mt-10">
      {/* connecting line through the four badges (wide screens only) */}
      <div aria-hidden="true" className="pointer-events-none absolute left-[39px] right-[39px] top-[39px] hidden h-px bg-[#e7e6f0] lg:block">
        <div
          className="h-full w-full origin-left bg-[#5B5CF6]"
          style={{ transform: `scale(${fill}, 1)`, transition: "none" }}
        />
      </div>
      <ol ref={ref} aria-label={label} className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => {
          const on = i < count;
          return (
            <li
              key={step.n}
              data-lit={on ? "true" : "false"}
              className={`rounded-xl border p-6 transition-[border-color,background-color,box-shadow] duration-500 ${
                on ? "border-[#8B8CFF] bg-[#F4F4FF] shadow-[0_8px_24px_-14px_rgba(91,92,246,0.45)]" : "border-[#e7e6f0] bg-white shadow-sm"
              }`}
            >
              <span
                className={`flex h-[30px] min-w-[30px] items-center justify-center self-start rounded-full px-2 text-[13px] font-semibold transition-colors duration-500 ${
                  on ? "w-[30px] bg-[#5B5CF6] text-white" : "w-[30px] border border-[#cfcde4] bg-white text-[#3f37a2]"
                }`}
              >
                {step.n}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-[#0f1222]">{step.t}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#4b5067]">{step.d}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
