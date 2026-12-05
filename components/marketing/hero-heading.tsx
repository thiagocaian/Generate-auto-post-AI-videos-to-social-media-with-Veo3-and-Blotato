"use client";

import React from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { CalendarCheck, Clock } from "lucide-react";
import { Accent } from "@/components/site";

function Chip({
  delay,
  reduced,
  className,
  children,
}: {
  delay: number;
  reduced: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.span
      aria-hidden="true"
      initial={reduced ? false : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: reduced ? 0 : delay, duration: reduced ? 0 : 0.35, ease: "easeOut" }}
      className={`inline-flex items-center gap-1.5 text-[11px] font-medium leading-none sm:text-xs ${className ?? ""}`}
    >
      {children}
    </motion.span>
  );
}

export default function HeroHeading() {
  const reduced = useReducedMotionSafe();

  return (
    <h1 className="max-w-xl text-[28px] font-semibold leading-snug tracking-tight text-[#0f1222] sm:text-[40px] lg:text-[44px]">
      <span className="sr-only">Automate the repetitive. Decide what matters.</span>
      <span aria-hidden="true" className="block">
        <span className="block">
          <Accent>Automate</Accent> the repetitive.
        </span>
        <span className="block">Decide what matters.</span>
        <span className="mt-3 flex flex-wrap items-center gap-2 text-[16px] font-semibold leading-none sm:mt-4 sm:text-lg">
          <Chip
            delay={0.28}
            reduced={reduced}
            className="rounded-lg rounded-bl-sm border border-[#e7e6f0] bg-[#f6f5ff] px-2 py-1.5 text-[#2e3248]"
          >
            Sorry we missed you…
          </Chip>
          <Chip
            delay={0.42}
            reduced={reduced}
            className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1.5 text-emerald-800"
          >
            <CalendarCheck size={12} strokeWidth={2.25} />
            Booked ✓
          </Chip>
          <Chip
            delay={0.56}
            reduced={reduced}
            className="rounded-md border border-[#e7e6f0] bg-white px-2 py-1.5 text-[#2e3248]"
          >
            <Clock size={12} strokeWidth={2.25} />
            40s
          </Chip>
        </span>
      </span>
    </h1>
  );
}
