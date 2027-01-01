// Public marketing routes. Shared by the nav, the page transitions, the
// background switch and the auth proxy (proxy.ts) so they never drift apart.

export const NAV_LINKS = [
  { label: "Website security", href: "/website-security" },
  { label: "Security services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Header / mobile-menu items (Dec 2026 menu): "Services" opens SERVICE_MENU; the other three are plain links.
 * Cytron is cybersecurity only (Dec 2026): the old automation pages redirect to /services (next.config.mjs).
 */
export const HEADER_LINKS: readonly { label: string; href: string }[] = [
  { label: "Services", href: "/services" },
  { label: "How we work", href: "/services#how" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

/**
 * The "Services" dropdown: only the security services Cytron sells today, in this order. Monthly Website Care is
 * the recurring plan; the penetration test is by enquiry (AGENTS.md, "Claims on the site").
 */
export const SERVICE_MENU: readonly { label: string; href: string; note: string }[] = [
  { label: "Website Security Check", href: "/website-security", note: "See what your site shows the internet" },
  { label: "Email Protection", href: "/services#email", note: "Stop fake invoices in your name" },
  { label: "Remediation & Retest", href: "/services#remediation", note: "Fix the gaps, then check again" },
  { label: "Monthly Website Care", href: "/services#care", note: "A check every month, $149" },
  { label: "Penetration Test", href: "/services#pentest", note: "Deeper testing, by enquiry" },
];

/** Which header item is active. The security check page lives under "Services". */
export function headerActiveHref(pathname: string): string | null {
  if (/^\/website-security(\/|$)/.test(pathname)) return "/services";
  const hit = HEADER_LINKS.find((l) => pathname === l.href || pathname.startsWith(l.href + "/"));
  return hit ? hit.href : null;
}

export const INDUSTRY_SLUGS = [] as const;

/** Site pages that are public but not (yet) in the main nav. */
export const EXTRA_SITE_PAGES: string[] = [];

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
  agents: "/services",
  numbers: "/services",
  industries: "/services",
  case: "/services",
  week: "/services",
  how: "/services#how",
  "safe-by-design": "/services#how",
  walkthrough: "/services#how",
  "back-office": "/services",
  "problems-solved": "/services",
  pricing: "/pricing",
  faq: "/pricing#faq",
  audit: "/contact",
};
