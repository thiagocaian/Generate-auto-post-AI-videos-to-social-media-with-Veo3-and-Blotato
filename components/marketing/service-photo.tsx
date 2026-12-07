import Image from "next/image";

/*
 * UNLICENSED Magnific / Freepik preview stills, for preview deployments only.
 * Do not publish to production until Thiago has downloaded the licensed free
 * versions from Magnific (Freepik) and replaced the files in public/how-it-works/.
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
      width={626}
      height={417}
      sizes={sizes}
      className={className}
      priority={priority}
      loading={priority ? undefined : "lazy"}
    />
  );
}
