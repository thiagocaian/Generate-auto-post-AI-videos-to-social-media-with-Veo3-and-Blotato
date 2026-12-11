"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { PUBLIC_MARKETING_ROUTES, isSiteRoute } from "@/lib/site-routes";

const BackgroundScene = dynamic(() => import("@/components/BackgroundScene"), { ssr: false });

const MARKETING = new Set(PUBLIC_MARKETING_ROUTES);

export default function AppBackground() {
  const pathname = usePathname() || "/";
  // Inner site pages (everything in (site) except the home) draw the home's moving
  // contour backdrop themselves, including its static SVG fallback: no pink layer.
  const p = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  if (MARKETING.has(pathname) && p !== "/" && isSiteRoute(p)) return null;
  if (MARKETING.has(pathname)) {
    return <div className="cytron-page-bg" aria-hidden="true" />;
  }
  return <BackgroundScene fixed opacity={0.25} particleCount={60} />;
}
