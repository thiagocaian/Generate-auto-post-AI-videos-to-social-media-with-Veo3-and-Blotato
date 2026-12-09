import Image from "next/image";

/*
 * Photos in public/how-it-works/ are 1600 px exports of licensed Magnific
 * downloads (ids 25777121 office, 32846371 trade, 25855882 wholesale,
 * 27999657 ecommerce, 45327626 warehouse, 26383133 ndis).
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
