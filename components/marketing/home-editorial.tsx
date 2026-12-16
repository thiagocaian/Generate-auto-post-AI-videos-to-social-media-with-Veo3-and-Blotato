"use client";

import React from "react";
import { motion } from "framer-motion";

/*
 * Editorial staging of the home headline. Trade-focused, set on three lines
 * in the condensed display face (lib/fonts, CSS variable --font-display, set
 * on the home sections), accent words in lilac.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

export const DISPLAY = "font-[family-name:var(--font-display)] uppercase";

export const STAGED_TITLE_CLASS =
  "mx-auto max-w-5xl font-[family-name:var(--font-display)] text-[2.9rem] font-extrabold uppercase leading-[0.92] tracking-[-0.01em] text-white sm:text-7xl lg:text-[5.2rem] xl:text-[5.6rem] 2xl:text-[6.6rem]";

function Line({ children, i, reduced }: { children: React.ReactNode; i: number; reduced: boolean }) {
  return (
    <span className="block lg:whitespace-nowrap">
      <motion.span
        className="block"
        initial={reduced ? false : { opacity: 0, y: "0.35em" }}
        animate={{ opacity: 1, y: "0em" }}
        transition={reduced ? { duration: 0 } : { duration: 1, delay: 0.08 + i * 0.09, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function StagedTitle({ reduced }: { reduced: boolean }) {
  const accent = "text-[#C9CAFF]";
  return (
    <>
      <Line i={0} reduced={reduced}>The office work behind</Line>
      <Line i={1} reduced={reduced}>
        a <span className={accent}>trade</span> business,
      </Line>
      <Line i={2} reduced={reduced}>
        handled <span className={accent}>in the background</span>.
      </Line>
    </>
  );
}
