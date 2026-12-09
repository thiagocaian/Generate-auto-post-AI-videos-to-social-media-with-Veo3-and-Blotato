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
 * LICENSED MAGNIFIC PHOTOS (downloaded 2026-12-09 after Thiago approved):
 * trade, wholesale, ecommerce, warehouse and ndis use 1600 px WebP exports
 * made from the licensed full-resolution Magnific downloads (ids 32846371,
 * 25855882, 27999657, 45327626, 26383133; 40 credits each). Licence details:
 * /workspace/magnific-licensed/LICENSES.md (not shipped).
 *
 * Closing chapter: licensed Magnific premium download 289246390 (150 credits,
 * approved by Thiago on 2026-12-09), 1600 px WebP export.
 *
 * STILL UNLICENSED (preview only, replace before any production publish):
 * office uses the /how-it-works office still (see public/how-it-works/UNLICENSED.txt).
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
    src: "/home-chapters/trade-32846371.webp",
    width: 1600,
    height: 1066,
    alt: "An electrician in a hard hat checking a tablet next to an open switchboard",
    focus: { desktop: "60% 50%", mobile: "65% 45%" },
    licence: "licensed",
  },
  wholesale: {
    src: "/home-chapters/wholesale-25855882.webp",
    width: 1600,
    height: 1067,
    alt: "A warehouse worker taking notes on a clipboard between storage racks",
    focus: { desktop: "50% 50%", mobile: "50% 45%" },
    licence: "licensed",
  },
  ecommerce: {
    src: "/home-chapters/ecommerce-27999657.webp",
    width: 1600,
    height: 1067,
    alt: "A man holding a parcel and typing on a laptop to check a customer order",
    focus: { desktop: "50% 50%", mobile: "50% 45%" },
    licence: "licensed",
  },
  warehouse: {
    src: "/home-chapters/warehouse-45327626.webp",
    width: 1600,
    height: 900,
    alt: "A warehouse worker scanning a box with a handheld scanner",
    focus: { desktop: "50% 50%", mobile: "50% 45%" },
    licence: "licensed",
  },
  ndis: {
    src: "/home-chapters/ndis-26383133.webp",
    width: 1600,
    height: 1064,
    alt: "Two men working together on a laptop, one seated in a wheelchair",
    focus: { desktop: "50% 50%", mobile: "50% 45%" },
    licence: "licensed",
  },
  close: {
    src: "/home-chapters/close-289246390.webp",
    width: 1600,
    height: 1068,
    alt: "A man and a woman going through paperwork and using a laptop together in their coffee shop",
    focus: { desktop: "50% 50%", mobile: "50% 45%" },
    licence: "licensed",
  },
};

export function chapterKey(step: number, slug?: ServiceSlug): ChapterKey {
  if (slug) return slug;
  return step < 0 ? "intro" : "close";
}
