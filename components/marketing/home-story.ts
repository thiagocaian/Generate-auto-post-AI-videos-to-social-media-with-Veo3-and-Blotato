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
  /** Optional second paragraph: what Cytron automation does, when the pain needs its own paragraph. */
  how?: string;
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
    /*
     * NDIS chapter — narrative rule (Thiago): improve the staff workflow so
     * support workers can give better care. Lead with less admin and more
     * time for the people they support. NDIS supports people with
     * disability (aged care is a separate scheme). Never frame the people
     * supported as a burden.
     *
     * Pains from Kaila's research (2026-12-03, notes in
     * three-variant-notes/ndis-kaila/), reworded, no quotes:
     *  - coordinators chasing support workers for missing progress notes
     *    (r/NDIS, "NDIS and MyAgedCare admin burnout");
     *  - notes written at home from memory after the shift;
     *  - timesheet, note and invoice must match in an NDIA review
     *    (ndis.gov.au, "What are the record keeping requirements");
     *  - 90-day claiming timeframe from 1 December 2026
     *    (ndis.gov.au/news/11764-new-90-day-claiming-timeframe-starts-1-december-2026);
     *  - ongoing compliance (Practice Standards, audits).
     * What Cytron does follows Kaila's proposed flow only: voice note →
     * draft progress note a person reviews and approves → timesheet line
     * → invoice draft the provider checks; flags for missing notes,
     * mismatches and claims nearing 90 days. No statistics used here.
     */
    pain: "Less admin for support workers. More time and attention for the people they support.",
    line: "Too often the paperwork follows staff home: notes written from memory after the shift, coordinators chasing the missing ones, and a timesheet, note and invoice that don't quite match, all while keeping up with compliance. NDIS claims now need to be lodged within 90 days of the support.",
    how: "With Cytron automation, a support worker records a short voice note after the shift. It becomes a draft progress note that the worker or a coordinator reviews and approves, then a timesheet line and an invoice draft. Missing notes, hours that don't match and claims nearing 90 days are flagged early, and nothing is sent without a person signing off.",
    slug: "ndis",
  },
  {
    step: 6,
    eyebrow: "Cytron automation",
    pain: "It's the same office pain, whatever the business.",
    line: "Six services, one Cytron server. Pick the one closest to yours, or start with a Free Automation Assessment.",
  },
];


/** Trade-focused home story: one sector, three short chapters. */
export const HOME_STORY: StoryCard[] = [
  {
    step: -1,
    eyebrow: "Cytron automation",
    pain: "When the team is on the tools, the phone still rings and the paperwork still builds up.",
    line: "Cytron automation handles the repetitive office work behind a trade business, on our own servers — and holds anything unusual for a person.",
  },
  {
    step: 0,
    eyebrow: "Trade",
    pain: "Every missed call on the tools is a job going to someone else.",
    line: "Cytron automation replies, books, follows up the quote and sends the invoice — so the paperwork isn't waiting when you finish the job.",
    slug: "trade",
  },
  {
    step: 6,
    eyebrow: "Cytron automation",
    pain: "Run the job. Not the paperwork.",
    line: "Missed calls, quote follow-up and invoices are handled by Cytron automation. Start with a Free Automation Assessment.",
  },
];
