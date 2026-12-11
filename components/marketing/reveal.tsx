"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";

/*
 * Gentle fade and rise-in for inner-page blocks (short, 12px, no overshoot).
 *
 * Content is visible from the first paint (server render, no JS, slow JS).
 * Only after mount, and only for blocks that sit below the fold, does the
 * block step back to hidden and wait for the IntersectionObserver to bring it
 * in. Blocks already on screen or above it are never hidden. Reduced motion:
 * nothing is ever hidden or moved.
 */
type Phase = "visible" | "waiting" | "shown";

export function Reveal({
  as: Tag = "div",
  delay = 0,
  className = "",
  children,
  ...rest
}: {
  as?: React.ElementType;
  /** Seconds. Use small steps (0.05 to 0.1) to stagger siblings. */
  delay?: number;
  className?: string;
  children: React.ReactNode
} & Omit<React.HTMLAttributes<HTMLElement>, "className" | "children">) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotionSafe();
  const [phase, setPhase] = useState<Phase>("visible");

  useEffect(() => {
    const el = ref.current;
    // Reduced motion can be detected after the first effect run (the hook stays
    // false through hydration): always put the block back in the visible state.
    if (reduced) {
      setPhase("visible");
      return;
    }
    if (!el || typeof IntersectionObserver === "undefined") return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92) return; // already in view or above: leave it alone
    setPhase("waiting");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPhase("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const hidden = phase === "waiting" && !reduced;
  return (
    <Tag
      ref={ref}
      {...rest}
      className={className}
      style={{
        opacity: hidden ? 0 : 1,
        transform: hidden ? "translate3d(0, 12px, 0)" : "none",
        transition: phase === "shown" && !reduced ? `opacity 0.5s ease-out ${delay}s, transform 0.5s ease-out ${delay}s` : "none",
      }}
    >
      {children}
    </Tag>
  );
}
