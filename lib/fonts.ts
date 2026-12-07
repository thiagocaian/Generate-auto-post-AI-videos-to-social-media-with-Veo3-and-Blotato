import { Instrument_Serif } from "next/font/google";

/** Editorial display serif for accent words (home only). Loaded with swap, latin subset. */
export const editorialSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-editorial",
});
