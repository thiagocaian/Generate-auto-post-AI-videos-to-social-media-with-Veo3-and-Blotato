import Image from "next/image";

/*
 * Isometric illustrations (Jan 2027). Premium vectors licensed from Magnific (formerly Freepik),
 * cropped to the artwork, placeholder text and the "24/7" badge removed, and recoloured to the
 * Cytron purple and mint. Files live in public/illustrations. Decorative only: empty alt.
 */
const ART = {
  "data-security": [1250, 1300],
  "data-analysis": [1250, 1300],
  "data-protection": [1383, 1433],
  "secure-payment": [1333, 1500],
  "contact-us": [1366, 1383],
  "e-mail-marketing": [1133, 1383],
  "user-login": [1133, 1466],
} as const;

export type IsoArtName = keyof typeof ART;

export default function IsoArt({
  name,
  className = "",
  priority = false,
  float = true,
}: {
  name: IsoArtName;
  className?: string;
  priority?: boolean;
  /** A slow up-and-down drift; off for visitors who prefer reduced motion. */
  float?: boolean;
}) {
  const [w, h] = ART[name];
  return (
    <Image
      src={`/illustrations/${name}.svg`}
      alt=""
      aria-hidden="true"
      width={w}
      height={h}
      priority={priority}
      unoptimized
      draggable={false}
      className={`h-auto w-full select-none ${float ? "iso-float" : ""} ${className}`}
    />
  );
}
