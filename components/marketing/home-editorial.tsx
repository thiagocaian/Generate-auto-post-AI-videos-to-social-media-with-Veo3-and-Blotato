"use client";

import React from "react";
import { motion } from "framer-motion";

/*
 * Editorial staging of the home headline. Same words as HERO.title, set on
 * four lines in the condensed display face (lib/fonts, CSS variable
 * --font-display, set on the home sections), two accent words in lilac.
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
      <Line i={0} reduced={reduced}>Ever thought about having </Line>
      <Line i={1} reduced={reduced}>
        <span className={accent}>more time</span> for your business,{" "}
      </Line>
      <Line i={2} reduced={reduced}>
        and <span className={accent}>fewer</span> repetitive tasks{" "}
      </Line>
      <Line i={3} reduced={reduced}>in the way?</Line>
    </>
  );
}
