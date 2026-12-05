import Image from "next/image";
import type { ImageSlot } from "@/lib/marketing/automation-page";

/**
 * Real image when the slot has a src; otherwise a labelled navy/lavender
 * placeholder at the slot's aspect ratio, so swapping the image never shifts layout.
 */
export function SlotImage({ slot, className = "", priority = false, sizes = "(min-width: 1024px) 50vw, 100vw" }: { slot: ImageSlot; className?: string; priority?: boolean; sizes?: string }) {
  const ratio = `${slot.width} / ${slot.height}`;
  if (slot.src) {
    return (
      <div className={`relative overflow-hidden rounded-xl ${className}`} style={{ aspectRatio: ratio }}>
        <Image src={slot.src} alt={slot.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${slot.name}`}
      data-slot={slot.name}
      className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-[#E0C6F4]/40 bg-[#0A0038] ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <div className="absolute inset-3 rounded-lg border border-dashed border-[#E0C6F4]/45 bg-[#1a0f5c]/40" aria-hidden="true" />
      <div className="relative px-4 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E0C6F4]">Image slot</p>
        <p className="mt-1 text-sm font-semibold text-white sm:text-base">{slot.name}</p>
        <p className="mt-1 text-xs text-[#D9D4F0]">
          {slot.width} × {slot.height}
        </p>
      </div>
    </div>
  );
}
