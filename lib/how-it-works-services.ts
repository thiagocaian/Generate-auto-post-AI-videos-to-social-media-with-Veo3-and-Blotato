// Content for the six /how-it-works/<service> pages and the service cards.
// Pure data (no React) so routes, sitemap and the pages share one source.
//
// Wording rule: only tasks, tools and claims already on the public site. No
// numbers, client names, certifications or NDIS registration claims.
//
// Photos live in public/how-it-works/ (licensed Magnific downloads; see lib/home-chapter-media.ts).
// Preview only: Thiago must download the licensed free versions and replace
// the files before any production publish.

export const SERVICE_SLUGS = ["office", "trade", "wholesale", "ecommerce", "warehouse", "ndis"] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export type ServiceDetail = {
  slug: ServiceSlug;
  title: string;
  /** One line on the card: the problem, in plain words. */
  line: string;
  alt: string;
  metaTitle: string;
  metaDescription: string;
  /** H1 is `headline` followed by an accented tail. */
  headline: string;
  headlineAccent: string;
  lead: string;
  /** 1. How it works: trigger -> rules -> actions. */
  flow: { trigger: string; rules: string; action: string };
  /** 2. What we automate. */
  tasks: { t: string; d: string }[];
  /** 3. What improves (qualitative only). */
  improves: string[];
  /** Optional agent card (replaces the photo): tools the agent works in, and what it gets done. */
  agent?: { tools: string[]; done: string[] };
};

export const serviceHref = (slug: ServiceSlug) => `/how-it-works/${slug}`;
export const SERVICE_PATHS: string[] = SERVICE_SLUGS.map(serviceHref);

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: "office",
    title: "Office / admin",
    line: "Calls, messages and invoices pile up.",
    alt: "A small business owner in glasses reading a report beside an open laptop at a table",
    metaTitle: "Office / admin automation | How it works | CYTRON",
    metaDescription: "How The Cytron agent handles repetitive office and admin work: missed calls and messages, bookings, reminders, invoices and lead capture.",
    headline: "Office and admin work that",
    headlineAccent: "runs in the background",
    lead: "The Cytron agent takes the repetitive admin off your team and runs it on our own servers. Anything unusual is held for a person.",
    flow: { trigger: "A call, message, booking or finished job", rules: "Rules you approved, in your tone", action: "Reply, book, remind, invoice, save the lead" },
    tasks: [
      { t: "Missed calls and messages", d: "Every enquiry gets a reply with a link to book." },
      { t: "Bookings and reminders", d: "Times come from your calendar, and reminders go out for you." },
      { t: "Invoices and payments", d: "Raised when the job is done, with a nudge if overdue." },
      { t: "Lead capture", d: "Each lead is saved to your CRM with a follow-up." },
    ],
    improves: ["Less manual admin", "Faster replies", "Fewer dropped follow-ups", "Staff time back for real work"],
  },
  {
    slug: "trade",
    title: "Trade",
    line: "You miss calls while you're on a job.",
    alt: "An electrician in a hard hat checking a tablet next to an open switchboard",
    metaTitle: "Trade business automation | How it works | CYTRON",
    metaDescription: "An AI agent, hosted by Cytron, that answers missed calls, books jobs, follows up quotes and sends invoices for trade businesses. Anything unusual waits for you.",
    headline: "The office work behind a trade business,",
    headlineAccent: "made easier and safer",
    lead: "When the team is on the tools, the phone still rings and the paperwork still builds up. Your Cytron agent, hosted on our servers, handles it across your phone, calendar and accounts, and holds anything unusual for you.",
    flow: { trigger: "A missed call, a sent quote or a finished job", rules: "The agent checks it against the rules you approved", action: "Text back, book the job, follow up the quote, send the invoice" },
    tasks: [
      { t: "Missed calls", d: "A text goes back straight away with a link to book." },
      { t: "Bookings", d: "Job details are captured up front." },
      { t: "Quote follow-up", d: "A friendly follow-up goes out. Discount requests are held for you." },
      { t: "Invoices and payments", d: "Sent when the job is done, with a link to pay." },
    ],
    improves: ["Fewer missed jobs", "Less evening paperwork", "Quotes that get followed up", "More time on the tools"],
    agent: { tools: ["Phone", "SMS", "Google Calendar", "Xero", "HubSpot"], done: ["Missed call texted back", "Job booked in your calendar", "Quote followed up", "Invoice sent, reminders until paid"] },
  },
  {
    slug: "wholesale",
    title: "Wholesale",
    line: "The same order details get typed twice.",
    alt: "A warehouse worker taking notes on a clipboard between storage racks",
    metaTitle: "Wholesale automation | How it works | CYTRON",
    metaDescription: "How The Cytron agent handles repeat wholesale admin: order intake, stock checks, invoices and follow-up, with a person in the loop.",
    headline: "Repeat wholesale admin,",
    headlineAccent: "off your team's desk",
    lead: "Orders, stock and invoices follow the same pattern every day. The Cytron agent handles that pattern on our own servers and holds unclear orders for a person.",
    flow: { trigger: "An order arrives or stock changes", rules: "Rules you approved, checked against your reorder point", action: "Pass clean orders on, flag low stock, raise the invoice" },
    tasks: [
      { t: "Order intake", d: "Each order is read as it arrives. Unclear lines are held." },
      { t: "Stock and inventory", d: "The buyer is alerted before a shelf is empty." },
      { t: "Invoices", d: "Raised when the order is done, synced to your accounts." },
      { t: "Follow-up and documents", d: "Sent in your tone, and requested until they're in." },
    ],
    improves: ["Less re-typing", "Fewer order errors", "Low stock caught early", "Staff time back for real work"],
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    line: "Order problems turn up at the packing bench.",
    alt: "A man holding a parcel and typing on a laptop to check a customer order",
    metaTitle: "E-commerce automation | How it works | CYTRON",
    metaDescription: "An AI agent, hosted by Cytron, that checks online orders, watches stock, updates customers and sends your daily report. Anything unusual waits for a person.",
    headline: "Your online store's repetitive work,",
    headlineAccent: "made easier and safer",
    lead: "Every order brings the same checks, updates and reports. Your Cytron agent, hosted on our servers, does them inside your store and accounts, checks its own work and holds anything unusual for a person.",
    flow: { trigger: "A new order, a stock change or a dispatch", rules: "The agent checks it against the rules you approved", action: "Pass the order on, alert you, update the customer, report" },
    tasks: [
      { t: "Order and address checks", d: "Each order is checked before picking. Unclear ones are held, with the reason." },
      { t: "Stock alerts", d: "You hear about it before a product sells out." },
      { t: "Customer updates", d: "Status updates go out automatically, in your tone." },
      { t: "Daily sales and order reports", d: "A plain-English summary lands in your inbox." },
    ],
    improves: ["Fewer packing-bench surprises", "Fewer where-is-my-order messages", "Less typing orders twice", "Staff time back for real work"],
    agent: { tools: ["Shopify", "WooCommerce", "Starshipit", "Xero", "Gmail"], done: ["Order checked before picking", "Customer updated", "Low stock flagged", "Daily report sent"] },
  },
  {
    slug: "warehouse",
    title: "Warehouse / fulfilment",
    line: "Paperwork is still being done after the shift starts.",
    alt: "A warehouse worker scanning a box with a handheld scanner",
    metaTitle: "Warehouse and fulfilment automation | How it works | CYTRON",
    metaDescription: "How The Cytron agent handles warehouse and fulfilment admin: stock checks, order intake, dispatch paperwork and status updates.",
    headline: "Warehouse and fulfilment admin,",
    headlineAccent: "ready before the shift",
    lead: "The office sees what's low before the floor runs out, and the paperwork is ready before the shift. The Cytron agent handles it on our own servers.",
    flow: { trigger: "An order arrives or a dispatch run is planned", rules: "Rules you approved, checked against your reorder point", action: "Pass clean orders to pick, prepare labels, send updates" },
    tasks: [
      { t: "Stock and inventory", d: "One list for the office and the floor, with a buyer alert." },
      { t: "Order intake", d: "Bad addresses and unclear lines are held before picking." },
      { t: "Dispatch paperwork", d: "Labels and notes are prepared for the run." },
      { t: "Exceptions", d: "Held for a person, with the context attached." },
    ],
    improves: ["Paperwork ready before the shift", "One list for office and floor", "Exceptions found early", "Staff time back for real work"],
  },
  {
    slug: "ndis",
    title: "NDIS",
    line: "Admin eats into time with participants.",
    alt: "Two men working together on a laptop, one seated in a wheelchair",
    metaTitle: "Admin automation for NDIS providers | How it works | CYTRON",
    metaDescription: "How the Cytron agent can take care of repetitive admin for NDIS providers: bookings, rostering reminders and invoices, with a person in the loop.",
    headline: "Repetitive admin for NDIS providers,",
    headlineAccent: "taken care of in the background",
    lead: "The Cytron agent can handle the repetitive admin around your supports, such as bookings, rostering reminders and invoices. It looks after admin, not care, and anything unusual is held for a person.",
    flow: { trigger: "An enquiry, a booking change or a finished service", rules: "Rules you approved, in your tone", action: "Reply, book, send reminders, raise the invoice" },
    tasks: [
      { t: "Enquiries and messages", d: "Each one gets a reply with a link to book." },
      { t: "Bookings", d: "Times come from your calendar." },
      { t: "Rostering reminders", d: "Sent for you. Unconfirmed ones are flagged." },
      { t: "Invoices", d: "Raised when the service is done." },
    ],
    improves: ["Less after-hours admin", "Fewer missed messages", "Fewer last-minute gaps", "More time with participants"],
  },
];

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return SERVICE_DETAILS.find((s) => s.slug === slug);
}
