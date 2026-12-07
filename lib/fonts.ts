import { Barlow_Condensed } from "next/font/google";

/**
 * Home display face: Barlow Condensed (SIL Open Font License 1.1, Google
 * Fonts; self-hosted by next/font at build time, no request to Google at
 * runtime). Strong condensed grotesk for the big headlines only; body copy
 * stays in the site's Inter (also OFL 1.1).
 */
export const displayFont = Barlow_Condensed({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});
