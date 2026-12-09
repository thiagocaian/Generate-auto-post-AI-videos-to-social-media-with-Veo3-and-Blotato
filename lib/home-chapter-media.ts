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
 *
 * LOW-RES COMP PREVIEWS (Magnific option A, 2026-12-09): trade, wholesale,
 * ecommerce, warehouse, ndis and close use the ~626 px public preview
 * thumbnails from Magnific (ids 32846371 trade electrician, 25855882, 27999657, 45327626,
 * 26383133, 289246390). They are NOT licensed and will look soft on large
 * screens. Replace them with the licensed full-resolution downloads once
 * Thiago chooses and approves the photos. Preview deployment only.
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
    src: "/home-chapters/trade-comp-32846371.jpg",
    width: 626,
    height: 417,
    alt: "An electrician in a hard hat checking a tablet next to an open switchboard",
    focus: { desktop: "60% 50%", mobile: "65% 45%" },
    licence: "unlicensed-preview",
  },
  wholesale: {
    src: "/home-chapters/wholesale-comp-25855882.jpg",
    width: 626,
    height: 417,
    alt: "A warehouse worker taking notes on a clipboard between storage racks",
    focus: { desktop: "50% 50%", mobile: "50% 45%" },
    licence: "unlicensed-preview",
  },
  ecommerce: {
    src: "/home-chapters/ecommerce-comp-27999657.jpg",
    width: 626,
    height: 418,
    alt: "A man holding a parcel and typing on a laptop to check a customer order",
    focus: { desktop: "50% 50%", mobile: "50% 45%" },
    licence: "unlicensed-preview",
  },
  warehouse: {
    src: "/home-chapters/warehouse-comp-45327626.jpg",
    width: 626,
    height: 352,
    alt: "A warehouse worker scanning a box with a handheld scanner",
    focus: { desktop: "50% 50%", mobile: "50% 45%" },
    licence: "unlicensed-preview",
  },
  ndis: {
    src: "/home-chapters/ndis-comp-26383133.jpg",
    width: 626,
    height: 416,
    alt: "Two men working together on a laptop, one seated in a wheelchair",
    focus: { desktop: "50% 50%", mobile: "50% 45%" },
    licence: "unlicensed-preview",
  },
  close: {
    src: "/home-chapters/close-comp-289246390.jpg",
    width: 626,
    height: 418,
    alt: "A man and a woman going through paperwork and using a laptop together in their coffee shop",
    focus: { desktop: "50% 50%", mobile: "50% 45%" },
    licence: "unlicensed-preview",
  },
};

export function chapterKey(step: number, slug?: ServiceSlug): ChapterKey {
  if (slug) return slug;
  return step < 0 ? "intro" : "close";
}
