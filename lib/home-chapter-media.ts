/*
 * Home scroll story — one image slot per chapter.
 *
 * TO SWAP IN A REAL CLIENT PHOTO (no code changes):
 *   1. Put the file in /public/home-chapters/ (webp or avif, at least
 *      1600 px wide, landscape 3:2 works best).
 *   2. Change that chapter's `src`, `width`, `height` and `alt` below.
 *   3. Optional: set `focus` so the crop keeps the subject — it is a CSS
 *      object-position, e.g. "50% 30%" (x y). `desktop` is used for the
 *      3:2 frame at ≥1024 px, `mobile` for the wide 21:9 strip on phones.
 *   4. Set `licence` to "client" (or "licensed") once you hold the rights.
 * Set a chapter to `null` to show no image.
 *
 * Alt text: describe what is in the photo in plain words (no names unless
 * the client agreed), Australian English.
 *
 * CURRENT PLACEHOLDERS: the service stills from /how-it-works are
 * UNLICENSED Magnific / Freepik preview files (see
 * public/how-it-works/UNLICENSED.txt). Preview only — replace them before
 * any production publish.
 */

import type { ServiceSlug } from "@/lib/how-it-works-services";

export type ChapterKey = "intro" | ServiceSlug | "close";

export type ChapterMedia = {
  src: string;
  width: number;
  height: number;
  alt: string;
  focus?: { desktop?: string; mobile?: string };
  licence: "client" | "licensed" | "unlicensed-preview";
};

export const CHAPTER_MEDIA: Record<ChapterKey, ChapterMedia | null> = {
  intro: null,
  office: {
    src: "/how-it-works/office.webp",
    width: 626,
    height: 417,
    alt: "Two people reviewing documents together at an office desk",
    focus: { desktop: "50% 50%", mobile: "50% 40%" },
    licence: "unlicensed-preview",
  },
  trade: {
    src: "/how-it-works/trade.webp",
    width: 626,
    height: 417,
    alt: "Two people at a warehouse desk, one on the phone, looking over a laptop",
    focus: { desktop: "50% 50%", mobile: "50% 40%" },
    licence: "unlicensed-preview",
  },
  wholesale: {
    src: "/how-it-works/wholesale.webp",
    width: 626,
    height: 417,
    alt: "A person taking a carton from a rack in a wholesale warehouse",
    focus: { desktop: "50% 50%", mobile: "50% 35%" },
    licence: "unlicensed-preview",
  },
  ecommerce: {
    src: "/how-it-works/ecommerce.webp",
    width: 626,
    height: 417,
    alt: "Two people in a packing area discussing a tablet next to cartons",
    focus: { desktop: "50% 50%", mobile: "50% 40%" },
    licence: "unlicensed-preview",
  },
  warehouse: {
    src: "/how-it-works/warehouse.webp",
    width: 626,
    height: 417,
    alt: "A warehouse worker scanning a carton, with a colleague checking stock",
    focus: { desktop: "50% 50%", mobile: "50% 40%" },
    licence: "unlicensed-preview",
  },
  ndis: {
    src: "/how-it-works/ndis.webp",
    width: 626,
    height: 417,
    alt: "A support worker sitting with a person at a kitchen table",
    focus: { desktop: "50% 50%", mobile: "50% 45%" },
    licence: "unlicensed-preview",
  },
  close: null,
};

export function chapterKey(step: number, slug?: ServiceSlug): ChapterKey {
  if (slug) return slug;
  return step < 0 ? "intro" : "close";
}
