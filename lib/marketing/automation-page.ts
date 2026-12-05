// Content and image slots for /automation.
//
// To swap in a real image: drop the file in public/automation/ and set `src`
// on the matching slot below (e.g. src: "/automation/hero.webp"). Keep the
// listed size/aspect so nothing shifts. A slot with src: null renders a
// clearly labelled navy/lavender placeholder frame.

export type ImageSlot = {
  /** Stable name, also printed on the placeholder. */
  name: string;
  /** Recommended export size in px. */
  width: number;
  height: number;
  /** Path under public/, or null for the placeholder. */
  src: string | null;
  /** Alt text for the real image. */
  alt: string;
};

export const IMAGE_SLOTS = {
  hero: { name: "hero-visual", width: 1600, height: 1000, src: null, alt: "Cytron automation dashboard" },
  feature1: { name: "feature-1-background", width: 1200, height: 900, src: null, alt: "Workflows running on Cytron servers" },
  feature2: { name: "feature-2-enquiries", width: 1200, height: 900, src: null, alt: "A missed call answered with a booking link" },
  feature3: { name: "feature-3-bookings", width: 1200, height: 900, src: null, alt: "A booking and its reminder" },
  feature4: { name: "feature-4-invoices", width: 1200, height: 900, src: null, alt: "An invoice raised and paid by link" },
  feature5: { name: "feature-5-review", width: 1200, height: 900, src: null, alt: "An exception held for human review" },
  cta: { name: "final-cta", width: 1600, height: 900, src: null, alt: "Cytron automation at work" },
} satisfies Record<string, ImageSlot>;

export type SlotKey = keyof typeof IMAGE_SLOTS;

export const HERO = {
  eyebrow: "Cytron automation",
  title: "Repetitive office tasks, running in the background.",
  lead: "Cytron specialises in automating repetitive office tasks for trade, wholesale, e-commerce and warehouse operations, on our own servers, with anything unusual handed to a person.",
  primary: { label: "Free Automation Assessment", href: "/contact" },
  secondary: { label: "See how it works", href: "/how-it-works" },
  note: "No obligation. We come back with a clear plan.",
  chips: [
    { label: "Booking confirmed", tone: "ok" as const },
    { label: "Held for a person", tone: "hold" as const },
  ],
};

export const FEATURES: { id: string; k: string; title: string; body: string; slot: SlotKey }[] = [
  {
    id: "background",
    k: "01",
    title: "It runs on its own, on our servers.",
    body: "This isn't a chatbot. Cytron runs background automation on our own servers, around the clock. If something stalls or a connection drops, it's restarted or flagged before you notice.",
    slot: "feature1",
  },
  {
    id: "enquiries",
    k: "02",
    title: "Every enquiry gets an answer.",
    body: "Every missed call, web form, SMS and social message gets a reply in under a minute, in your tone, with a link to book. After hours and weekends included.",
    slot: "feature2",
  },
  {
    id: "bookings",
    k: "03",
    title: "Bookings and reminders without phone tag.",
    body: "Customers pick a time that actually works for your team, and it lands in your calendar or job software. A reminder the day before, a one-tap confirm and an easy way to reschedule.",
    slot: "feature3",
  },
  {
    id: "invoices",
    k: "04",
    title: "Invoices out the moment the job is done.",
    body: "The invoice goes out when a job is marked done, synced to your accounts, with a link to pay by card. Overdue ones get a polite nudge, and every lead lands in your CRM.",
    slot: "feature4",
  },
  {
    id: "review",
    k: "05",
    title: "It tells you when something needs you.",
    body: "Anything outside the rules, like a big discount, an unhappy customer or a missing detail, is held for a person with the full context and the reason. You get a plain-English report on your schedule.",
    slot: "feature5",
  },
];

export const EXPECT = {
  title: "Everything else you'd expect",
  lead: "The things automation you can trust with real customers should get right, handled for you.",
  cards: [
    { icon: "eye", title: "Read-only first", body: "Every automation starts by watching, not acting. You see its decisions before it makes any." },
    { icon: "list", title: "Full logs and audit trail", body: "Every decision is recorded, so you can see what ran and why." },
    { icon: "lock", title: "Isolated by client", body: "Each client runs in an isolated environment on our own servers, with only the access it needs." },
    { icon: "undo", title: "One click back to manual", body: "Every step can be switched off and handed back to your team at any time." },
  ] as const,
};

export const COMPARE = {
  title: "Cytron automation or doing it by hand",
  lead: "Same team, same tools. The difference is who does the retyping.",
  cytron: {
    title: "Cytron automation",
    tagline: "You want the repetitive work off your plate",
    body: "Workflows connected to the tools you already use, checked every day and tuned every month.",
    points: [
      "Leads land in the CRM automatically, with no typing errors",
      "Every missed call gets a reply in under a minute, in your tone",
      "Documents become data automatically, with validation",
      "Reconciled in real time, with mismatches flagged straight away",
    ],
  },
  manual: {
    title: "Doing it by hand",
    tagline: "The way most offices still run",
    body: "Your best people spend their day on the same steps, again and again.",
    points: [
      "Leads typed in by hand, with hours of delay",
      "Calls and messages wait until someone is free",
      "Retyping documents and transcription errors",
      "Manual reconciliation and errors at month-end close",
    ],
  },
  footer: "Your workflows, your data, your accounts. No black box and no lock-in.",
  link: { label: "See how it works", href: "/how-it-works" },
};

export const FINAL_CTA = {
  eyebrow: "Free Automation Assessment",
  title: "One call and you'll know what to automate first.",
  body: "Tell us which task eats your team's day. We'll come back with a clear plan, no obligation.",
  primary: { label: "Free Automation Assessment", href: "/contact" },
  secondary: { label: "See pricing", href: "/pricing" },
};

export const FAQ = {
  title: "Answers to your top questions",
  items: [
    { q: "What is Cytron automation?", a: "Background automation for repetitive office tasks, running on Cytron's own servers. It answers enquiries, handles bookings and reminders, raises invoices and keeps your CRM up to date, and hands anything unusual to a person." },
    { q: "Do I need to change the software I use?", a: "No. We connect to what you already use: your store, warehouse system, accounting, email and chat." },
    { q: "How long until it runs?", a: "A first workflow usually goes from assessment to shadow test in a few weeks, depending on access to your systems." },
    { q: "Will my customers know it's automated?", a: "Messages are written in your tone and approved by you. When a conversation needs a real person, it's handed over with the full history so nobody repeats themselves." },
    { q: "What if the automation gets something wrong?", a: "It is built to stop rather than guess. Anything outside the rules is held for a person, and every decision is logged." },
    { q: "Is it only for one type of business?", a: "No. We work with trade and wholesale, e-commerce, and warehouse and fulfilment operations. If a task follows the same steps every time, it can usually run on its own." },
    { q: "Is there a lock-in contract?", a: "Your workflows, your data, your accounts. No black box and no lock-in." },
    { q: "What does the assessment cost?", a: "The assessment is free. Plans and setup fees are listed on the pricing page." },
  ],
};
