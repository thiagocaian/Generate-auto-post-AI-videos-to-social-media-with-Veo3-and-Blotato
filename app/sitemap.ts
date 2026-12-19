import type { MetadataRoute } from "next";
import { INDUSTRIES } from "@/lib/industries";
import { NAV_LINKS } from "@/lib/site-routes";
import { SERVICE_PATHS } from "@/lib/how-it-works-services";

const BASE = "https://cytron.com.au";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, changeFrequency: "monthly", priority: 1 },
    ...NAV_LINKS.map((l) => ({ url: `${BASE}${l.href}`, changeFrequency: "monthly" as const, priority: 0.9 })),
    // Only the two industries Cytron focuses on; the older niche pages stay reachable but are not promoted.
    ...SERVICE_PATHS.filter((p) => p.endsWith("/ecommerce") || p.endsWith("/trade")).map((p) => ({ url: `${BASE}${p}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...INDUSTRIES.map((i) => ({ url: `${BASE}/${i.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${BASE}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
