"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { TerminalFrame } from "@/components/marketing/page-kit";

/* Example check shown in dark intros. Labelled "Example", never a real client result. */

type Result = "PASS" | "WARN" | "FAIL";
const SCAN: [string, Result][] = [
  ["secure connection", "PASS"],
  ["browser protections", "WARN"],
  ["exposed files", "PASS"],
  ["cookies & forms", "WARN"],
  ["email in your name", "FAIL"],
  ["privacy & third parties", "PASS"],
];
const RESULT_CLS: Record<Result, string> = {
  PASS: "text-emerald-400",
  WARN: "text-amber-300",
  FAIL: "text-rose-400",
};

export function ScanTerminal({ label = "Example check" }: { label?: string }) {
  const reduced = useReducedMotionSafe();
  const total = SCAN.length + 1;
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduced) return;
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setStep(n);
      if (n >= total) window.clearInterval(id);
    }, 420);
    return () => window.clearInterval(id);
  }, [reduced, total]);
  const shown = reduced ? total : step;

  return (
    <TerminalFrame label={label} className="max-w-md">
      <div className="space-y-2 p-5 font-mono text-[13px] leading-relaxed text-white/80" aria-label="Example security check result">
        <p className="text-white/50">$ check <span className="text-white">yourbusiness.com.au</span></p>
        {SCAN.map(([name, res], i) => (
          <p key={name} className={`flex justify-between gap-4 transition-opacity duration-300 ${i < shown ? "opacity-100" : "opacity-0"}`}>
            <span>{name}</span>
            <span className={`font-semibold ${RESULT_CLS[res]}`}>{res}</span>
          </p>
        ))}
        <p className={`border-t border-white/10 pt-3 text-[#b9b5ff] transition-opacity duration-300 ${shown >= total ? "opacity-100" : "opacity-0"}`}>
          → 1 to fix now · 2 to fix soon · report ready
        </p>
      </div>
    </TerminalFrame>
  );
}
