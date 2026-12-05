// Image slots for /ai-agents. Thiago's warehouse photos live in public/ai-agents/
// as pre-cropped AVIF + WebP. To swap a slot, drop new files at the same names
// (or change srcAvif/srcWebp). Feature frames are 16:9 (1920×1080). The hero
// frame ends at ≈1.45:1 (2580×1780, 2× the 1290×890 desktop window).
//
// 07-team-packing.jpg on disk is 5824×3264 (≈16:9), not the 1024×574 preview
// size, so the time slot is exported at 1920×1080 without upscaling. The
// man-with-clock photo is still to come; 07 stays in this slot until then.

export type MediaSlot = {
  id: string;
  label: string;
  aspect: { w: number; h: number };
  exportPx: { w: number; h: number };
  srcAvif?: string;
  srcWebp?: string;
  alt: string;
  objectPosition?: string;
};

export const AI_AGENTS_MEDIA = {
  hero: {
    id: "hero",
    label: "Hero: repetitive office tasks",
    aspect: { w: 1290, h: 890 },
    exportPx: { w: 2580, h: 1780 },
    srcAvif: "/ai-agents/hero.avif",
    srcWebp: "/ai-agents/hero.webp",
    alt: "A man in a warehouse office on the phone, checking papers at his desk",
    objectPosition: "58% 40%",
  },
  checks: {
    id: "checks",
    label: "Feature 1: order, address, weight and stock checks",
    aspect: { w: 16, h: 9 },
    exportPx: { w: 1920, h: 1080 },
    srcAvif: "/ai-agents/checks.avif",
    srcWebp: "/ai-agents/checks.webp",
    alt: "A man with a clipboard checking boxes on warehouse shelves",
    objectPosition: "70% 38%",
  },
  allDay: {
    id: "allDay",
    label: "Feature 2: checks 24 hours a day",
    aspect: { w: 16, h: 9 },
    exportPx: { w: 1920, h: 1080 },
    srcAvif: "/ai-agents/all-day.avif",
    srcWebp: "/ai-agents/all-day.webp",
    alt: "A warehouse worker scanning a box on a shelf, with colleagues further down the aisle",
    objectPosition: "68% 40%",
  },
  control: {
    id: "control",
    label: "Feature 3: the team stays in control",
    aspect: { w: 16, h: 9 },
    exportPx: { w: 1920, h: 1080 },
    srcAvif: "/ai-agents/control.avif",
    srcWebp: "/ai-agents/control.webp",
    alt: "Two managers in a warehouse reviewing information on a tablet",
    objectPosition: "50% 48%",
  },
  time: {
    id: "time",
    label: "Feature 4: time to organise products",
    aspect: { w: 16, h: 9 },
    exportPx: { w: 1920, h: 1080 },
    srcAvif: "/ai-agents/time.avif",
    srcWebp: "/ai-agents/time.webp",
    alt: "A warehouse team in green aprons packing boxes at the shelves",
    objectPosition: "42% 42%",
  },
  agents: {
    id: "agents",
    label: "Feature 5: paperwork before a shipment goes to Starshipit",
    aspect: { w: 16, h: 9 },
    exportPx: { w: 1920, h: 1080 },
    srcAvif: "/ai-agents/agents.avif",
    srcWebp: "/ai-agents/agents.webp",
    alt: "Hands loading paper into a printer, the kind of paperwork done before a shipment is sent",
    objectPosition: "40% 55%",
  },
} satisfies Record<string, MediaSlot>;

export type AiAgentsSlotId = keyof typeof AI_AGENTS_MEDIA;
