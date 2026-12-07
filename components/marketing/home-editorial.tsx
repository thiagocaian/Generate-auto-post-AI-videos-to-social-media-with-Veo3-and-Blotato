"use client";

import React from "react";
import { motion } from "framer-motion";

/*
 * Editorial staging of the home headline. Same words as HERO.title, set on
 * four lines with two accent words in the display serif. The serif comes
 * from lib/fonts (CSS variable --font-editorial, set on the home hero).
 */

const EASE = [0.22, 1, 0.36, 1] as const;

export const SERIF = "font-[family-name:var(--font-editorial)] font-normal italic tracking-[-0.01em]";

export const STAGED_TITLE_CLASS =
  "mx-auto max-w-5xl text-[2.35rem] font-extrabold leading-[1.0] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl xl:text-[5.4rem] 2xl:text-[6.4rem]";

function Line({ children, i, reduced }: { children: React.ReactNode; i: number; reduced: boolean }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block"
        initial={reduced ? false : { y: "105%" }}
        animate={{ y: "0%" }}
        transition={reduced ? { duration: 0 } : { duration: 1, delay: 0.08 + i * 0.09, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function StagedTitle({ reduced }: { reduced: boolean }) {
  const accent = `${SERIF} text-[1.06em] text-[#E4B0EA]`;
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
