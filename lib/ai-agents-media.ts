// Image slots for the /ai-agents page. Thiago's images are not in yet, so every
// slot renders a navy/lavender placeholder frame. To swap one in: drop the file
// in public/ai-agents/ and set `src` (e.g. "/ai-agents/hero.webp"). The frame
// keeps the aspect ratio below, so export at the listed size (2x the largest
// size the frame is shown at) to stay sharp.

export type MediaSlot = {
  id: string;
  /** Short label shown on the placeholder so the slot is easy to identify. */
  label: string;
  /** CSS aspect ratio, width / height. */
  aspect: { w: number; h: number };
  /** Recommended export size in pixels. */
  exportPx: { w: number; h: number };
  /** Public path once the real image exists. Leave undefined for a placeholder. */
  src?: string;
  alt: string;
};

export const AI_AGENTS_MEDIA = {
  hero: {
    id: "hero",
    label: "Hero: agents at work",
    aspect: { w: 16, h: 10 },
    exportPx: { w: 2304, h: 1440 },
    alt: "Cytron AI agents checking orders for a business",
  },
  checks: {
    id: "checks",
    label: "Feature 1: order, address, weight and stock checks",
    aspect: { w: 4, h: 3 },
    exportPx: { w: 1376, h: 1032 },
    alt: "Orders, addresses, weights and stock being checked before they go to Starshipit",
  },
  allDay: {
    id: "allDay",
    label: "Feature 2: checks 24 hours a day",
    aspect: { w: 4, h: 3 },
    exportPx: { w: 1376, h: 1032 },
    alt: "Agents running checks around the clock",
  },
  control: {
    id: "control",
    label: "Feature 3: alerts and approvals",
    aspect: { w: 4, h: 3 },
    exportPx: { w: 1376, h: 1032 },
    alt: "A team member getting an alert and approving an order",
  },
  time: {
    id: "time",
    label: "Feature 4: time back for the team",
    aspect: { w: 4, h: 3 },
    exportPx: { w: 1376, h: 1032 },
    alt: "The team organising products and improving the operation",
  },
  agents: {
    id: "agents",
    label: "Feature 5: up to 10 agents and a lead agent",
    aspect: { w: 4, h: 3 },
    exportPx: { w: 1376, h: 1032 },
    alt: "Up to 10 agents coordinated by one lead agent",
  },
  closing: {
    id: "closing",
    label: "Closing: Cytron on your team",
    aspect: { w: 21, h: 9 },
    exportPx: { w: 2304, h: 988 },
    alt: "Cytron working alongside a business team",
  },
} satisfies Record<string, MediaSlot>;

export type AiAgentsSlotId = keyof typeof AI_AGENTS_MEDIA;
