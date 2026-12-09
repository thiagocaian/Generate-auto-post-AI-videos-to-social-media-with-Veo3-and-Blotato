import Image from "next/image";

/*
 * Photos in public/how-it-works/: trade, wholesale, ecommerce, warehouse and
 * ndis are 1600 px exports of licensed Magnific downloads (ids 32846371,
 * 25855882, 27999657, 45327626, 26383133). office is still an UNLICENSED
 * Magnific / Freepik preview still (see public/how-it-works/UNLICENSED.txt):
 * preview only, replace it before any production publish.
 *
 * Photos stay in document flow at opacity 1. No whileInView fade, so they are
 * visible on first paint without depending on an IntersectionObserver (same
 * lesson as /ai-agents on iOS). Companion AVIF files sit next to the WebP files.
 */
export default function ServicePhoto({
  slug,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw",
  className = "block h-auto w-full object-cover",
}: {
  slug: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <Image
      src={`/how-it-works/${slug}.webp`}
      alt={alt}
      width={1600}
      height={1067}
      sizes={sizes}
      className={className}
      quality={72}
      priority={priority}
      loading={priority ? undefined : "lazy"}
    />
  );
}
