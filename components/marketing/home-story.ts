import type { ServiceSlug } from "@/lib/how-it-works-services";

/*
 * Home story copy: one chapter per step. Pain first, then what Cytron
 * automation does. Grounded in lib/how-it-works-services.ts; no invented
 * numbers, clients or guarantees. Australian English.
 */

export type StoryCard = {
  step: number;
  eyebrow: string;
  pain: string;
  line: string;
  slug?: ServiceSlug;
};

/** Pain-led cards, grounded in lib/how-it-works-services.ts (line, tasks, flow, improves). */
export const STORY: StoryCard[] = [
  {
    step: -1,
    eyebrow: "Cytron automation",
    pain: "Repetitive office work keeps stealing the day.",
    line: "Cytron automation runs that work in the background, on our own servers — a separate, isolated workflow for each business.",
  },
  {
    step: 0,
    eyebrow: "Office / admin",
    pain: "Calls, messages and invoices pile up faster than anyone can clear them.",
    line: "Cytron automation replies, books, reminds, invoices and saves the lead, and holds anything unusual for a person.",
    slug: "office",
  },
  {
    step: 1,
    eyebrow: "Trade",
    pain: "Every missed call on the tools is a job going to someone else.",
    line: "Cytron automation texts back, follows up the quote and sends the invoice — so the paperwork isn't waiting when you finish the job.",
    slug: "trade",
  },
  {
    step: 2,
    eyebrow: "Wholesale",
    pain: "The same order details get typed in twice — and that's how mistakes get through.",
    line: "Cytron automation takes the order in, flags low stock and raises the invoice, and holds unclear lines for a person.",
    slug: "wholesale",
  },
  {
    step: 3,
    eyebrow: "E-commerce",
    pain: "Order problems shouldn't first turn up at the packing bench.",
    line: "Cytron automation checks the order, prepares the paperwork and updates the customer before packing starts.",
    slug: "ecommerce",
  },
  {
    step: 4,
    eyebrow: "Warehouse / fulfilment",
    pain: "The shift has started, and the paperwork still isn't ready.",
    line: "Cytron automation passes clean orders to pick, prepares the labels and sends the updates before the run.",
    slug: "warehouse",
  },
  {
    step: 5,
    eyebrow: "NDIS",
    pain: "Admin eats into the time that should be with participants.",
    line: "Cytron automation takes care of the repetitive admin — enquiries, bookings, reminders and invoices — not the care. Anything unusual is held for a person.",
    slug: "ndis",
  },
  {
    step: 6,
    eyebrow: "Cytron automation",
    pain: "It's the same office pain, whatever the business.",
    line: "Six services, one Cytron server. Pick the one closest to yours, or start with a free assessment.",
  },
];

