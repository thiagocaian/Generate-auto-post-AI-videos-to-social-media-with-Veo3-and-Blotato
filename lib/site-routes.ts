import { SERVICE_PATHS } from "@/lib/how-it-works-services";

// Public marketing routes. Shared by the nav, the page transitions, the
// background switch and the auth middleware so they never drift apart.

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Use cases", href: "/use-cases" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Header / mobile-menu items: four topics. "Services" jumps to the six service
 * cards on /how-it-works, which link on to /how-it-works/<service>. NAV_LINKS
 * stays as the full page list (footer, sitemap, route list), so /services and
 * /use-cases remain live and linked from the footer.
 */
export const SERVICES_OVERVIEW_HREF = "/how-it-works#services";
export const HEADER_LINKS: readonly { label: string; href: string }[] = [
  { label: "Services", href: SERVICES_OVERVIEW_HREF },
  { label: "How it works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

/** Which header item is active. Service pages (and /services) light up "Services". */
export function headerActiveHref(pathname: string): string | null {
  if (pathname.startsWith("/how-it-works/") || pathname === "/services") return SERVICES_OVERVIEW_HREF;
  const hit = HEADER_LINKS.find((l) => !l.href.includes("#") && (pathname === l.href || pathname.startsWith(l.href + "/")));
  return hit ? hit.href : null;
}

export const INDUSTRY_SLUGS = [] as const;

/** Site pages that are public but not (yet) in the main nav. */
export const EXTRA_SITE_PAGES = ["/ai-agents", ...SERVICE_PATHS] as const;

/** Pages rendered inside app/(site): they share the header, footer and 3D transition. */
export const SITE_ROUTES: string[] = ["/", ...NAV_LINKS.map((l) => l.href), ...INDUSTRY_SLUGS.map((s) => `/${s}`), ...EXTRA_SITE_PAGES];

/** Public, no-login pages (site pages, the legal pages, and the TikTok connection page). */
export const PUBLIC_MARKETING_ROUTES: string[] = [...SITE_ROUTES, "/privacy", "/terms", "/tiktok"];

export function isSiteRoute(pathname: string) {
  const p = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  return SITE_ROUTES.includes(p);
}

/** Which nav item is active for a path. Industry pages live under "Use cases". */
export function activeNavHref(pathname: string): string | null {
  if (INDUSTRY_SLUGS.some((s) => pathname === `/${s}`)) return "/use-cases";
  const hit = NAV_LINKS.find((l) => pathname === l.href || pathname.startsWith(l.href + "/"));
  return hit ? hit.href : null;
}

/** Old single-page anchors (/#services, /#faq …) and where they live now. */
export const LEGACY_HASHES: Record<string, string> = {
  services: "/services",
  agents: "/services#agents",
  numbers: "/use-cases#numbers",
  industries: "/use-cases",
  case: "/use-cases#case",
  week: "/use-cases#week",
  how: "/how-it-works",
  "safe-by-design": "/how-it-works#safe-by-design",
  walkthrough: "/how-it-works",
  "back-office": "/how-it-works",
  "problems-solved": "/how-it-works",
  pricing: "/pricing",
  faq: "/pricing#faq",
  audit: "/contact",
};
