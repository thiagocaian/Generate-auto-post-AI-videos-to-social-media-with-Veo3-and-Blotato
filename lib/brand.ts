/*
 * Cytron logo colours, taken from the repo's own brand files (not guessed):
 *   public/brand/cytron-logo-white.png, cytron-icon-white.png (pixel sample)
 *       #FFFFFF  outer frame / wordmark
 *       #C9CAFF  inner "tunnel" frame (also stroke in public/brand/cytron-tunnel-white.svg)
 *   public/brand/cytron-tunnel-white.svg   glow flood #A5A6FF
 *   public/icon.svg + CytronLogo in components/site.tsx
 *       #0B1020  tile (navy ink)    #FFFFFF  C ring    #8B8CFF  dot
 *   public/brand/preview.html (brand sheet)
 *       --ink #0B1020, --accent #5B5CF6, --soft #A5A6FF
 *
 * Home type uses: white for headlines, LOGO_PERIWINKLE for highlights and
 * chapter names, LOGO_SOFT for small caps and numbers, LOGO_INK on white CTAs.
 * Contrast on the home backgrounds (#0A0038 … #200F52): white 16.8–19.6,
 * #C9CAFF 10.7–12.5, #A5A6FF 7.6–8.9 (all above WCAG AA 4.5, and AAA 7).
 * #0B1020 on white is 18.9. (#5B5CF6 is only 3.4–4.0 on these backgrounds,
 * so it is not used for text; white on #5B5CF6 is 4.9.)
 */
export const LOGO_WHITE = "#FFFFFF";
export const LOGO_PERIWINKLE = "#C9CAFF";
export const LOGO_SOFT = "#A5A6FF";
export const LOGO_DOT = "#8B8CFF";
export const LOGO_INK = "#0B1020";
export const BRAND_ACCENT = "#5B5CF6";
