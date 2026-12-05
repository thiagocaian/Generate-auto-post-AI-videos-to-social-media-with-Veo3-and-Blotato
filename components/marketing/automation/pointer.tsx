"use client";

// Mouse-reactive helpers for /automation. All effects are 2D translates or
// CSS custom properties: no 3D, no glow. They switch off on touch / coarse
// pointers and when the visitor prefers reduced motion.

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";

/** True only for a real hovering mouse/trackpad with motion allowed. */
export function usePointerEffects() {
  const reduced = useReducedMotion() === true;
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFine(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return fine && !reduced;
}

const SPRING = { stiffness: 120, damping: 20, mass: 0.6 };

/**
 * Normalised pointer position (-1..1) over an element, smoothed with a spring.
 * Returns to centre when the pointer leaves.
 */
export function usePointerField(ref: React.RefObject<HTMLElement>, enabled: boolean) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, SPRING);
  const sy = useSpring(y, SPRING);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) {
      x.set(0);
      y.set(0);
      return;
    }
    let frame = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        x.set(Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)));
        y.set(Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)));
      });
    };
    const leave = () => {
      x.set(0);
      y.set(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [ref, enabled, x, y]);
  return { x: sx, y: sy };
}

/** A layer that drifts with the pointer. depth in px at the field edge (negative = opposite way). */
export function ParallaxLayer({
  field,
  depth,
  className,
  children,
  ...rest
}: {
  field: { x: MotionValue<number>; y: MotionValue<number> };
  depth: number;
  className?: string;
  children?: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  const tx = useTransform(field.x, (v) => v * depth);
  const ty = useTransform(field.y, (v) => v * depth * 0.6);
  return (
    <motion.div style={{ x: tx, y: ty }} className={className} {...(rest as object)}>
      {children}
    </motion.div>
  );
}

/** Link that leans toward the cursor (max `strength` px) and settles back on leave. */
export function MagneticLink({
  href,
  className,
  children,
  strength = 8,
  enabled,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  strength?: number;
  enabled: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });
  const onMove = (e: React.PointerEvent) => {
    if (!enabled || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * strength);
    y.set(((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * strength * 0.6);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.a
      ref={ref}
      href={href}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onBlur={reset}
      style={enabled ? { x: sx, y: sy } : undefined}
      data-magnetic={enabled ? "on" : "off"}
      className={className}
    >
      {children}
    </motion.a>
  );
}

/**
 * Card whose 1px border lights up in lavender where the cursor is
 * (CSS vars --mx/--my drive a masked radial border, see .cy-spot in globals.css).
 */
export function SpotlightCard({
  className = "",
  children,
  enabled,
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  enabled: boolean;
  as?: "div" | "li" | "article";
}) {
  const ref = useRef<HTMLElement>(null);
  const onMove = (e: React.PointerEvent) => {
    if (!enabled || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const Comp = Tag as React.ElementType;
  return (
    <Comp ref={ref} onPointerMove={onMove} data-spot={enabled ? "on" : "off"} className={`cy-spot ${className}`}>
      {children}
    </Comp>
  );
}
