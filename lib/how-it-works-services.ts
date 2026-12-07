// Content for the six /how-it-works/<service> pages and the "Who it's for" cards.
// Pure data (no React) so routes, sitemap and the page itself share one source.
//
// Wording rule: only tasks, tools and claims already on the public site
// (services, use cases, how it works). No numbers, client names, certifications
// or NDIS registration claims. Tools are only the ones the site already names.
//
// UNLICENSED Magnific / Freepik preview stills live in public/how-it-works/.
// Preview only: Thiago must download the licensed free versions and replace
// the files before any production publish.

export const SERVICE_SLUGS = ["office", "trade", "wholesale", "ecommerce", "warehouse", "ndis"] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export type ServiceTask = { t: string; before: string; how: string };
export type ServiceStep = { id: string; kicker: string; label: string; detail: string };

export type ServiceDetail = {
  slug: ServiceSlug;
  title: string;
  /** Problem-led card: the pain in one line, plus one sentence. */
  problem: { pain: string; detail: string };
  /** Short line on the "Who it's for" card. */
  cardCopy: string;
  alt: string;
  /** Page <title> / description. */
  metaTitle: string;
  metaDescription: string;
  /** H1 is `headline` followed by an accented tail. */
  headline: string;
  headlineAccent: string;
  lead: string;
  /** Tools the site already names for this kind of work. */
  tools: string;
  /** Part 1: how the architecture works for this sector. */
  flow: { triggers: string[]; rules: string[]; actions: string[]; held: string[] };
  /** Part 2: how it solves the sector's repetitive tasks, task by task. */
  tasks: ServiceTask[];
  /** How Cytron works with this kind of business. */
  steps: ServiceStep[];
  /** Part 3: how it improves the business (qualitative only). */
  improves: { t: string; d: string }[];
};

export const serviceHref = (slug: ServiceSlug) => `/how-it-works/${slug}`;
export const SERVICE_PATHS: string[] = SERVICE_SLUGS.map(serviceHref);

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: "office",
    title: "Office / admin",
    problem: { pain: "Calls, messages and invoices pile up.", detail: "Cytron automation replies, books, reminds and invoices in the background, and holds anything unusual for a person." },
    cardCopy: "Missed calls and messages, bookings, reminders, invoices and lead capture — the repetitive office work, with anything unusual held for a person.",
    alt: "Two people reviewing documents together at an office desk",
    metaTitle: "Office / admin automation | How it works | CYTRON",
    metaDescription: "How Cytron automation handles repetitive office and admin work: missed calls and messages, bookings, reminders, invoices and lead capture, running on Cytron's own servers.",
    headline: "Office and admin work that",
    headlineAccent: "runs in the background",
    lead: "Cytron automation takes the repetitive admin off your team: enquiries, bookings, reminders, invoices and new leads. It runs in the background on our own servers, and anything unusual is held for a person.",
    tools: "Calendar · Email · SMS · Xero · MYOB · HubSpot",
    flow: {
      triggers: ["A missed call, web form, SMS or email arrives", "A booking is made or changes", "A job or order is marked done"],
      rules: ["Rules you approved decide what happens next", "Dates, prices and amounts come from rules, not guesses", "Messages are written in your tone"],
      actions: ["Reply with a link to book", "Update the calendar and send reminders", "Raise the invoice and save the lead"],
      held: ["A missing detail", "An unhappy customer", "Anything outside the rules"],
    },
    tasks: [
      { t: "Missed calls and messages", before: "Calls and messages pile up while the team is busy or after hours.", how: "Every enquiry gets a reply in your tone, with a link to book, including after hours and weekends." },
      { t: "Bookings", before: "Booking by phone tag and re-typing details into the diary.", how: "Customers pick a time from your live availability, and the details land in your calendar already filled in." },
      { t: "Reminders", before: "Someone ringing round the day before to confirm.", how: "Reminders go out automatically, customers confirm or reschedule by reply, and unconfirmed ones are flagged to you in the morning." },
      { t: "Invoices and payments", before: "Invoices raised at the end of the week, overdue ones chased by hand.", how: "The invoice is raised when the job is done, synced to your accounts, with friendly reminders for overdue ones." },
      { t: "Lead capture", before: "Leads living in someone's inbox.", how: "Name, need and source are saved to your CRM, duplicates are checked and a follow-up is scheduled." },
    ],
    steps: [
      { id: "assess", kicker: "Week 1", label: "Assess", detail: "We sit with your team, in person on the Coast or online, and map the admin tasks that take the most time. You get the top three worth automating first." },
      { id: "design", kicker: "Week 1–2", label: "Design", detail: "We write down how your best person handles enquiries, bookings and invoices, so Cytron automation follows the same rules. You approve every rule and every message." },
      { id: "build", kicker: "Week 2–4", label: "Build", detail: "We connect the workflow to the tools you already use, then run a read-only shadow test next to your team before anything goes live." },
      { id: "run", kicker: "Ongoing", label: "Run", detail: "Switched on one step at a time. We monitor it, report in plain English and adjust the rules as needed." },
    ],
    improves: [
      { t: "Less manual admin", d: "The same messages, bookings and invoices stop being typed out by hand." },
      { t: "Faster replies", d: "Enquiries are answered straight away, so fewer customers go elsewhere while you're busy." },
      { t: "Fewer dropped balls", d: "Follow-ups, reminders and invoices happen every time, not only when someone remembers." },
      { t: "Time back for your team", d: "Your people spend their day on the work only a person can do." },
    ],
  },
  {
    slug: "trade",
    title: "Trade",
    problem: { pain: "You miss calls while you're on a job.", detail: "Callers get a text back with a link to book, and quotes and invoices follow up without you." },
    cardCopy: "The office work behind a trade business: missed calls, bookings, follow-up and invoices, connected to the tools you already use.",
    alt: "Two people at a warehouse desk, one on the phone, looking over a laptop",
    metaTitle: "Trade business automation | How it works | CYTRON",
    metaDescription: "How Cytron automation handles the repetitive office work behind a trade business: missed calls, bookings, quote follow-up and invoices, running on Cytron's own servers.",
    headline: "The office work behind a trade business,",
    headlineAccent: "handled in the background",
    lead: "When the team is on the tools, the phone still rings and the paperwork still builds up. Cytron automation handles the repetitive office side on our own servers and holds anything unusual for a person.",
    tools: "Calendar · SMS · Email · Xero · MYOB · HubSpot",
    flow: {
      triggers: ["A missed call or message comes in while you're on a job", "A quote is sent", "A job is marked done"],
      rules: ["Rules you approved decide the reply and the follow-up", "Prices and amounts come from rules, not guesses", "Messages are written in your tone"],
      actions: ["Text back with a link to book", "Send a friendly quote follow-up", "Raise the invoice and send a pay-by-link"],
      held: ["A discount request", "An unclear job description", "Anything outside the rules"],
    },
    tasks: [
      { t: "Missed calls and messages", before: "Calls missed while you're on a job, and the customer rings the next business.", how: "A text goes back straight away with a link to book, in your tone." },
      { t: "Bookings and job details", before: "Back-and-forth to find a time, then re-typing details into the job.", how: "Customers pick a time that works for your team, and the job details are captured up front." },
      { t: "Quote follow-up", before: "Quotes sent and then forgotten until someone remembers.", how: "A friendly follow-up goes out on schedule, and a discount request is held for you instead of being answered on a guess." },
      { t: "Invoices and payments", before: "Invoices raised in the evening or at the end of the week.", how: "The invoice goes out when the job is marked done, synced to your accounts, with a link to pay and a polite nudge if it's overdue." },
      { t: "Lead capture", before: "New enquiries scattered across texts, emails and notes.", how: "Each lead is saved to your CRM with the need and source, with a follow-up task created." },
    ],
    steps: [
      { id: "assess", kicker: "Week 1", label: "Assess", detail: "We sit with you and whoever runs your office, in person on the Coast or online, and map the calls, quotes and paperwork that take the most time. You get the top three worth automating first." },
      { id: "design", kicker: "Week 1–2", label: "Design", detail: "We write down how you handle a missed call, a quote and an invoice, so Cytron automation does it the same way. You approve every rule and every message." },
      { id: "build", kicker: "Week 2–4", label: "Build", detail: "We connect the workflow to your phone, calendar and accounts tools, then run a read-only shadow test next to your team before anything goes live." },
      { id: "run", kicker: "Ongoing", label: "Run", detail: "Switched on one step at a time. We monitor it, report in plain English and adjust the rules as needed." },
    ],
    improves: [
      { t: "Fewer missed jobs", d: "Callers get a reply and a way to book even when nobody can pick up." },
      { t: "Less evening paperwork", d: "Invoices, reminders and follow-ups don't wait for the end of the day." },
      { t: "Quotes that get followed up", d: "Every quote gets a polite follow-up, without someone having to remember." },
      { t: "Time back on the tools", d: "Less time catching up on admin, more time on the work you're paid for." },
    ],
  },
  {
    slug: "wholesale",
    title: "Wholesale",
    problem: { pain: "The same order details get typed twice.", detail: "Orders are read as they arrive, stock is checked, and unclear lines are held for a person." },
    cardCopy: "Repeat admin around stock, orders and invoices, so the team isn't re-typing the same details.",
    alt: "A person taking a carton from a rack in a wholesale warehouse",
    metaTitle: "Wholesale automation | How it works | CYTRON",
    metaDescription: "How Cytron automation handles repeat wholesale admin: order intake, stock checks, invoices and follow-up, running on Cytron's own servers with a person in the loop.",
    headline: "Repeat wholesale admin,",
    headlineAccent: "off your team's desk",
    lead: "Orders, stock levels, invoices and documents follow the same pattern every day. Cytron automation handles that pattern in the background on our own servers, and holds unclear orders for a person.",
    tools: "Shopify · Email · HubSpot · Xero · MYOB · Spreadsheets",
    flow: {
      triggers: ["An order arrives by email or from your store", "Stock levels change", "An order is completed"],
      rules: ["Rules you approved decide what's clear and what isn't", "Levels are checked against your reorder point", "Messages are written in your tone"],
      actions: ["Pass a clean order on to pick", "Flag low lines to the buyer", "Raise the invoice and request missing documents"],
      held: ["An unclear order line", "A possible duplicate", "Anything outside the rules"],
    },
    tasks: [
      { t: "Order intake", before: "Orders keyed in by hand, with accounts and the store in different inboxes.", how: "Each order is read as it arrives. Clear orders pass straight through; unclear lines are held, with the reason written down." },
      { t: "Stock and inventory", before: "Stock counted in a spreadsheet and reordered after a product sells out.", how: "Levels are checked against the reorder point, and the buyer is alerted before the shelf is empty." },
      { t: "Invoices", before: "Invoices raised at the end of the week.", how: "The invoice is raised when the order is done, synced to your accounts." },
      { t: "Follow-up and documents", before: "Follow-up left to whoever remembers, and documents requested one email at a time.", how: "Follow-up goes out in your tone, and documents are requested until they're in." },
      { t: "Enquiries", before: "Trade enquiries waiting in a shared inbox.", how: "Each enquiry gets a reply, and the details are saved to your CRM." },
    ],
    steps: [
      { id: "assess", kicker: "Week 1", label: "Assess", detail: "We sit with your office and warehouse team, in person on the Coast or online, and map where orders, stock and invoices take the most time. You get the top three worth automating first." },
      { id: "design", kicker: "Week 1–2", label: "Design", detail: "We write down how your best person checks an order and decides what to reorder, so Cytron automation follows the same rules. You approve every rule and every message." },
      { id: "build", kicker: "Week 2–4", label: "Build", detail: "We connect the workflow to the tools you already use, then run a read-only shadow test next to your team before anything goes live." },
      { id: "run", kicker: "Ongoing", label: "Run", detail: "Switched on one step at a time. We monitor it, report in plain English and adjust the rules as needed." },
    ],
    improves: [
      { t: "Less re-typing", d: "Order and invoice details are entered once, not copied between systems." },
      { t: "Fewer order errors", d: "Unclear lines and duplicates are caught before picking starts." },
      { t: "Stock surprises caught early", d: "The buyer hears about low lines before the shelf is empty." },
      { t: "Time back for your team", d: "The office handles exceptions and customers, not the same admin every day." },
    ],
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    problem: { pain: "Order problems turn up at the packing bench.", detail: "Orders are checked before picking, and customers get status updates without asking." },
    cardCopy: "Order admin, invoices and dispatch paperwork, with unusual cases held for a person.",
    alt: "Two people in a packing area discussing a tablet next to cartons",
    metaTitle: "E-commerce automation | How it works | CYTRON",
    metaDescription: "How Cytron automation handles e-commerce admin: order intake, stock checks, dispatch paperwork and customer status updates, running on Cytron's own servers.",
    headline: "Online order admin that",
    headlineAccent: "keeps up without you",
    lead: "Online orders bring the same admin every day: checking orders, keeping stock right, sending paperwork and answering where-is-my-order messages. Cytron automation handles it in the background on our own servers.",
    tools: "Shopify · Shipping · Email · Xero · Spreadsheets",
    flow: {
      triggers: ["A new online order arrives", "Stock levels change", "An order is dispatched"],
      rules: ["Rules you approved decide which orders are clear", "Levels are checked against your reorder point", "Messages are written in your tone"],
      actions: ["Pass a clean order to pick", "Prepare the labels and paperwork", "Send the customer a status update"],
      held: ["A bad or unclear address", "A possible duplicate order", "Anything outside the rules"],
    },
    tasks: [
      { t: "Order intake", before: "Orders keyed in by hand, and problems found at the packing bench.", how: "Each order is read as it arrives, and unclear ones are held with the reason written down before anyone starts picking." },
      { t: "Stock and inventory", before: "Stock found out when a product sells out.", how: "Levels are checked against the reorder point, with an alert before the shelf is empty." },
      { t: "Dispatch paperwork", before: "Labels and paperwork made one by one.", how: "Labels and paperwork are prepared for the run, ready before the shift." },
      { t: "Customer status updates", before: "Customers asking where their order is.", how: "Status updates are sent without a chase, in your tone." },
      { t: "Invoices and payments", before: "Invoice admin handled after the fact.", how: "Invoices are raised when the order is done, synced to your accounts." },
    ],
    steps: [
      { id: "assess", kicker: "Week 1", label: "Assess", detail: "We sit with your team, in person on the Coast or online, and map where order, stock and dispatch admin take the most time. You get the top three worth automating first." },
      { id: "design", kicker: "Week 1–2", label: "Design", detail: "We write down how your best person checks an order and handles an exception, so Cytron automation follows the same rules. You approve every rule and every message." },
      { id: "build", kicker: "Week 2–4", label: "Build", detail: "We connect the workflow to the tools you already use, then run a read-only shadow test next to your team before anything goes live." },
      { id: "run", kicker: "Ongoing", label: "Run", detail: "Switched on one step at a time. We monitor it, report in plain English and adjust the rules as needed." },
    ],
    improves: [
      { t: "Fewer packing-bench surprises", d: "Bad addresses and duplicates are caught before an order is picked." },
      { t: "Fewer where-is-my-order messages", d: "Customers are told the status without having to ask." },
      { t: "Less manual paperwork", d: "Labels, notes and invoices are prepared for you." },
      { t: "Time back for your team", d: "More time for customers and growing the shop, less for copying details." },
    ],
  },
  {
    slug: "warehouse",
    title: "Warehouse / fulfilment",
    problem: { pain: "Paperwork is still being done after the shift starts.", detail: "Labels and dispatch paperwork are ready before the shift, with exceptions held for a person." },
    cardCopy: "Stock checks, order paperwork and dispatch admin, running in the background on our servers.",
    alt: "A warehouse worker scanning a carton, with a colleague checking stock",
    metaTitle: "Warehouse and fulfilment automation | How it works | CYTRON",
    metaDescription: "How Cytron automation handles warehouse and fulfilment admin: stock checks, order intake, dispatch paperwork and status updates, running on Cytron's own servers.",
    headline: "Warehouse and fulfilment admin,",
    headlineAccent: "ready before the shift",
    lead: "The office sees what's low before the floor runs out, and the paperwork is ready before the shift, not after it. Cytron automation handles it in the background on our own servers.",
    tools: "Shopify · Shipping · Email · Spreadsheets",
    flow: {
      triggers: ["An order arrives", "Stock levels change", "A dispatch run is planned"],
      rules: ["Rules you approved decide what's ready to pick", "Levels are checked against your reorder point", "Messages are written in your tone"],
      actions: ["Pass a clean order to pick", "Prepare labels and dispatch paperwork", "Send status updates without a chase"],
      held: ["An unclear order line", "A recount that doesn't match", "Anything outside the rules"],
    },
    tasks: [
      { t: "Stock and inventory", before: "The office and the floor working from different lists.", how: "Levels are checked against the reorder point, with a buyer alert before the shelf is empty, and one list for the office and the warehouse." },
      { t: "Order intake", before: "Bad addresses found at the bench.", how: "Each order is read as it arrives, and unclear lines are held, with the reason written down, before picking starts." },
      { t: "Dispatch paperwork", before: "Labels made one by one, dispatch notes living in someone's head.", how: "Labels and paperwork are prepared for the run." },
      { t: "Status updates", before: "Customers and the office chasing where an order is.", how: "Status updates are sent without a chase." },
      { t: "Exceptions", before: "Problems found late, after the shift.", how: "Exceptions are held for a person, with the context attached." },
    ],
    steps: [
      { id: "assess", kicker: "Week 1", label: "Assess", detail: "We sit with your warehouse and office team, in person on the Coast or online, and map the stock, order and dispatch admin that takes the most time. You get the top three worth automating first." },
      { id: "design", kicker: "Week 1–2", label: "Design", detail: "We write down how your best person decides what's ready to pick and what's an exception, so Cytron automation follows the same rules. You approve every rule and every message." },
      { id: "build", kicker: "Week 2–4", label: "Build", detail: "We connect the workflow to the tools you already use, then run a read-only shadow test next to your team before anything goes live." },
      { id: "run", kicker: "Ongoing", label: "Run", detail: "Switched on one step at a time. We monitor it, report in plain English and adjust the rules as needed." },
    ],
    improves: [
      { t: "Paperwork ready before the shift", d: "The team starts the day picking and packing, not preparing documents." },
      { t: "One list for office and floor", d: "Fewer disagreements between what the office thinks is in stock and what is." },
      { t: "Exceptions found early", d: "Unclear orders are flagged before they reach the bench." },
      { t: "Time back for your team", d: "Less chasing and re-typing, more time on the floor." },
    ],
  },
  {
    slug: "ndis",
    title: "NDIS",
    problem: { pain: "Admin eats into time with participants.", detail: "Bookings, rostering reminders and invoices are taken care of in the background." },
    cardCopy: "For NDIS providers, Cytron automation can take care of repetitive admin such as bookings, rostering reminders and invoices. Anything unusual is held for a person.",
    alt: "A support worker sitting with a person at a kitchen table",
    metaTitle: "Admin automation for NDIS providers | How it works | CYTRON",
    metaDescription: "How Cytron automation can take care of repetitive admin for NDIS providers: bookings, rostering reminders, invoices and enquiries, with a person in the loop.",
    headline: "Repetitive admin for NDIS providers,",
    headlineAccent: "taken care of in the background",
    lead: "Cytron automation can handle the repetitive admin around your supports: bookings, rostering reminders, invoices and enquiries. It runs in the background on our own servers, and anything unusual is held for a person. It looks after admin, not care.",
    tools: "Calendar · Email · SMS · Xero · MYOB",
    flow: {
      triggers: ["An enquiry or message arrives", "A booking is made or changes", "A shift or service is marked done"],
      rules: ["Rules you approved decide what happens next", "Dates and amounts come from rules, not guesses", "Messages are written in your tone"],
      actions: ["Reply and offer a time to book", "Send rostering and booking reminders", "Raise the invoice"],
      held: ["A missing detail", "A change that needs a decision", "Anything outside the rules"],
    },
    tasks: [
      { t: "Enquiries and messages", before: "Messages waiting while the team is out with participants.", how: "Each enquiry gets a reply in your tone, with a link to book." },
      { t: "Bookings", before: "Phone tag to find a time that suits everyone.", how: "Times come from live availability, and the details land in your calendar already filled in." },
      { t: "Rostering reminders", before: "Reminders sent by hand and last-minute changes missed.", how: "Reminders go out automatically, people confirm or reschedule by reply, and unconfirmed ones are flagged to you." },
      { t: "Invoices", before: "Invoices raised in batches, and re-typed from notes.", how: "The invoice is raised when the service is done, synced to your accounts." },
      { t: "Documents", before: "Documents requested one email at a time.", how: "Documents are requested until they're in, and missing items are flagged for a person." },
    ],
    steps: [
      { id: "assess", kicker: "Week 1", label: "Assess", detail: "We sit with your admin team, in person on the Coast or online, and map the repetitive tasks that take the most time. You get the top three worth automating first." },
      { id: "design", kicker: "Week 1–2", label: "Design", detail: "We write down how your best person handles bookings, reminders and invoices, so Cytron automation follows the same rules. You approve every rule and every message." },
      { id: "build", kicker: "Week 2–4", label: "Build", detail: "We connect the workflow to the tools you already use, then run a read-only shadow test next to your team before anything goes live." },
      { id: "run", kicker: "Ongoing", label: "Run", detail: "Switched on one step at a time. We monitor it, report in plain English and adjust the rules as needed." },
    ],
    improves: [
      { t: "Less admin after hours", d: "Bookings, reminders and invoices don't wait for someone to find time." },
      { t: "Fewer missed messages", d: "Enquiries are answered, and anything that needs a person is flagged." },
      { t: "Fewer last-minute gaps", d: "Reminders and confirmations go out every time." },
      { t: "Time back for support work", d: "Your people spend more of their day with participants and less at a keyboard." },
    ],
  },
];

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return SERVICE_DETAILS.find((s) => s.slug === slug);
}
