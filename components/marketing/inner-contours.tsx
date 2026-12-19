"use client";

import React, { useRef } from "react";
import ContourBackdrop from "@/components/marketing/contour-backdrop";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { LOGO_SOFT } from "@/lib/brand";
import { isSiteRoute } from "@/lib/site-routes";
import { usePathname } from "next/navigation";

/*
 * Inner pages: one fixed, full-viewport backdrop with the home's moving
 * contour lines (ContourBackdrop: same shader, same alpha 0.28, same slow
 * drift and scroll parallax, same fallbacks: still frame for reduced motion,
 * static SVG for no WebGL / Save-Data / 2 cores or fewer, 30 fps and pause
 * in hidden tabs on phones). Page content scrolls over it.
 * One WebGL context per page: inner pages do not mount the home's backdrop.
 */
const LIGHT_SITE = true;

export default function InnerContours() {
  const reduced = useReducedMotionSafe();
  const page = useRef<HTMLDivElement>(null);
  const pathname = usePathname() || "/";
  // Dec 2026 refresh: the public site is light everywhere, so the dark backdrop is off.
  if (LIGHT_SITE || pathname === "/" || !isSiteRoute(pathname)) return null;
  return (
    <>
    {/* Solid logo-navy under the canvas: covers the first paint, and lets the
        contrast checks see the real background behind the transparent sections. */}
    <style>{"html,body{background-color:#0A0038 !important}"}</style>
    <div ref={page} className="cytron-inner-backdrop pointer-events-none fixed inset-0 z-0 bg-[#0A0038]" aria-hidden="true" data-inner-backdrop>
      <ContourBackdrop tone="#0A0038" line={LOGO_SOFT} reduced={reduced} scrollRef={page} />
    </div>
    </>
  );
}
