import { SERVICE_PATHS } from "@/lib/how-it-works-services";

// Public marketing routes. Shared by the nav, the page transitions, the
// background switch and the auth proxy (proxy.ts) so they never drift apart.

export const NAV_LINKS = [
  { label: "Website security", href: "/website-security" },
  { label: "Security services", href: "/services" },
  { label: "How automation works", href: "/how-it-works" },
  { label: "Use cases", href: "/use-cases" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Header / mobile-menu items (Dec 2026 menu): "Services" opens SERVICE_MENU; the other three are plain links.
 * Automation is not in the header; NAV_LINKS stays as the full page list (footer, sitemap, route list).
 */
export const HEADER_LINKS: readonly { label: string; href: string }[] = [
  { label: "Services", href: "/services" },
  { label: "How we work", href: "/services#how" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

/**
 * The "Services" dropdown: only the security services Cytron sells today, in this order. The penetration test is
 * offered by enquiry until the contract and insurance are in place (AGENTS.md, "Claims on the site").
 */
export const SERVICE_MENU: readonly { label: string; href: string; note: string }[] = [
  { label: "Website Security Check", href: "/website-security", note: "See what your site shows the internet" },
  { label: "Email Protection", href: "/services#email", note: "Stop fake invoices in your name" },
  { label: "Remediation & Retest", href: "/services#remediation", note: "Fix the gaps, then check again" },
  { label: "Penetration Test", href: "/services#pentest", note: "Deeper testing, by enquiry" },
];

/** Contact link that opens the form on the automation option (security is the default). */
export const AUTOMATION_CONTACT_HREF = "/contact?topic=automation";

/** Which header item is active. Automation pages light up "Services", where they are linked from. */
export function headerActiveHref(pathname: string): string | null {
  if (/^\/(how-it-works|use-cases|website-security)(\/|$)/.test(pathname)) return "/services";
  const hit = HEADER_LINKS.find((l) => pathname === l.href || pathname.startsWith(l.href + "/"));
  return hit ? hit.href : null;
}

export const INDUSTRY_SLUGS = [] as const;

/** Site pages that are public but not (yet) in the main nav. */
export const EXTRA_SITE_PAGES = [...SERVICE_PATHS] as const;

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
