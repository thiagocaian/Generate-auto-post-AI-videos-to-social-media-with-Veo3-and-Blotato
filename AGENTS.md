# AGENTS.md — Cytron site

Shared rules for every coding agent working in this repository (Claude Code,
Antigravity, DeepSeek Harness, Cursor, Grok…). Read this before changing code.

## Talk to the owner
- Reply to the owner in **Brazilian Portuguese**, in short plain sentences.
- Code, comments, commit messages and site copy stay in **English** (the site
  targets Gold Coast, Australia trade businesses).

## What this is
Cytron's marketing site and internal platform: Next.js 16 (App Router),
React 19, TypeScript, Tailwind CSS, Supabase, Stripe, Resend.
Main offer: security services for small businesses on the Gold Coast.
Since Dec 2026 Cytron is a cybersecurity-only company: business automation
(CRM, leads, invoices, orders) is off the public site, and its old pages
redirect to `/services` (`next.config.mjs`). Security automation, such as a
recurring check with alerts, can come later once it is built and priced.
The live site (cytron.com.au) comes from the branch
`cursor/cytronai-audit-booking-1b52`, not from `main` (`main` is an old
version). Start new work from that branch.

- `app/(site)/` — public marketing pages (home, `services`,
  `website-security`, `pricing`, `contact`…). Their content lives in
  `components/marketing/*-page.tsx`; the home is `home-clean.tsx`.
- `lib/site-routes.ts` — header, footer and public route list.
- Other `app/<route>/` folders are logged-in areas (`dashboard`, `jobs`,
  `invoices`, `admin`, `warehouse`…).
- `app/api/<name>/route.ts` — server API routes.
- `components/` — shared components; `components/ui/` — UI primitives
  (shadcn-style).
- `lib/` — Supabase clients, auth helpers, email, SSRF guard, utils.
- `proxy.ts` — auth gate. Public pages come from `lib/site-routes.ts`; a new
  public page must be listed there or it redirects to `/login`.
- `public/` — static assets.

## Commands
```bash
npm install        # .npmrc sets legacy-peer-deps=true
npm run dev        # http://localhost:3000
npm run build      # must pass before you say you are done
npm run lint
```
`npm run build` needs the env vars below: the Stripe routes create their
client at import time and fail with "Neither apiKey nor config.authenticator
provided" when `STRIPE_SECRET_KEY` is missing. Without `.env.local`, use
`npm run lint` and `npx tsc --noEmit` to check your change and say so.

## Environment
Secrets come only from environment variables (`.env.local`, never committed;
Vercel in production). Names used: `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`,
`NEXT_PUBLIC_SITE_URL`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`,
`RESEND_API_KEY`, `RESEND_FROM_ADDRESS`, `CYTRON_NOTIFY_EMAIL`,
`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `FAL_KEY`, `BLOTATO_API_KEY`,
`AYRSHARE_API_KEY`, `OUTSTAND_API_KEY`, `N8N_*`.

- Never write a key, token or password into a file, commit, log or chat.
- Never print the values of environment variables.
- `SUPABASE_SERVICE_ROLE_KEY` is server-only: never import it into a client
  component or anything under `"use client"`.

## Claims on the site
Security services, in the order of the "Services ▾" menu (30 Dec 2026):
1. **Website Security Check** — passive: public pages and DNS only, no login,
   no attack, nothing changed. Never call this check a penetration test.
2. **Email Protection (Fix)** — SPF, DKIM and DMARC: a yes or no per record,
   the exact DNS change, and a retest after the fix.
3. **Remediation & Retest ("Fix + Retest")** — a priority fix plan, help while
   the client or their developer fixes the gaps, then a before-and-after retest.
4. **Monthly Website Care** — a monthly passive check of email records, exposed
   files, browser protections and software on show, with a short update. Done
   by hand by the owner; no automation exists yet. Never promise 24/7
   monitoring, a SOC or incident response. Terms (owner, 31 Dec 2026): a
   Website Security Check first; month to month, no minimum term; cancel any
   time by email; billing stops at the end of the paid month. Not included:
   fixes, pentest, unlimited support, emergency response.
5. **Penetration Test — by enquiry.** Active testing, only with written
   authorisation and an agreed scope. The site may say: scope agreed in writing
   first, testing only inside it, findings explained with fix priorities. Do
   not list what it covers (OWASP/WSTG, APIs…) or promise unlimited testing.

Prices confirmed by the owner (30 Dec 2026, AUD ex GST; these replace the
earlier $690 / $390 / $180 prices): Website Security Check from $249 one-off;
Email Protection Fix from $349; Fix + Retest from $990; Monthly Website Care
$149/month; Penetration Test by enquiry, from $3,500. Free first call; the final
price is confirmed in writing before work starts.

Also confirmed by the owner (31 Dec 2026): the check report typically takes
3–7 business days after the yes; the site may name "Thiago, Founder" as the
person who runs every check (no photo, no certifications). Public email, legal
name and ABN live in `lib/contact.ts`: do not write "Pty Ltd" or an ABN until
the owner confirms them, and never publish the owner's personal ABN. Contact
CTAs use `/contact?service=<id>` (`lib/contact-services.ts`).

- Never write "100% secure", "hack-proof", "guaranteed protection", or promise
  legal compliance or certifications Cytron does not hold.

- Do not add prices, client numbers, past engagements, response times or
  certifications the owner has not confirmed.
- Keep copy short: one idea per line, plain English.

## Never touch
- Client and personal data: `data/`, `supabase/seeds/`, `cv/`,
  `Brand_DNA_Tracker.xlsx`, `n8n-workflows/`, `scanner/`, and any CSV/XLSX
  export. Do not read, copy, summarise or send them anywhere.
- `.env*` files (except `.env.example`), `.vercel/`, `node_modules/`, `.next*`.
- Production systems: do not run migrations, seed scripts, Stripe live calls,
  or send real emails/SMS. Do not deploy.
- Third-party sites or systems: no scanning or testing of anything Cytron does
  not own or has no written authorisation to test.

## How to work
1. Work on your own branch, never directly on `main`. One task per branch.
2. Keep changes small and focused; match the existing style (Tailwind
   classes, function components, `@/` imports).
3. Before finishing: `npm run build` passes, the change was checked in the
   browser at `localhost:3000` when it is visual, and you list what you could
   not verify.
4. Commit with a short conventional message (`feat:`, `fix:`, `chore:`…).
   Do not push, open a pull request, merge or deploy unless the owner asks.
5. Ask the owner before deleting files, adding a dependency, changing auth or
   `proxy.ts`, touching payments (Stripe) or database schema.

## When several agents share this repo
- Each agent uses its own working copy (git worktree) and branch, so two
  agents never edit the same files at once.
- Another agent reviews the branch (diff, build, tests) before it goes to
  `main`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
