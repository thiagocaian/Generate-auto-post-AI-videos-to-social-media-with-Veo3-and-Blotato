"use client";

import React, { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { HEADER_LINKS, isSiteRoute, headerActiveHref, NAV_LINKS, SERVICE_MENU } from "@/lib/site-routes";
import { TRUST, trustHasFooterDetails } from "@/lib/trust-config";

export const ACCENT = "#3f37a2";
export const LILAC = "#8f88d6";
export const GRADIENT = "#3f37a2"; // solid accent — kept so existing style={{ background: GRADIENT }} stays valid

/** Lavender washes sampled from the reference: flat #f6f5ff that deepens to
 *  periwinkle over a fixed band at the bottom (so it sits behind the hero cards
 *  at every viewport), with soft uneven patches like the reference. */
export const HERO_WASH =
  "radial-gradient(48% 200px at 14% 100%, rgba(176,170,255,0.55), rgba(176,170,255,0)), " +
  "radial-gradient(42% 180px at 86% 100%, rgba(188,182,255,0.45), rgba(188,182,255,0)), " +
  "linear-gradient(180deg, #f6f5ff 0%, #f6f5ff calc(100% - 440px), #efeeff calc(100% - 320px), #e2dfff calc(100% - 170px), #d2ceff calc(100% - 60px), #c9c5ff 100%)";
export const INTRO_WASH =
  "linear-gradient(180deg, #f6f5ff 0%, #f6f5ff calc(100% - 280px), #eeecff calc(100% - 130px), #e4e1ff 100%)";
export const CARD = "rounded-xl border border-[#e7e6f0] bg-white shadow-[0_1px_2px_rgba(15,18,34,0.04),0_10px_28px_-14px_rgba(63,55,162,0.14)]";
export const BTN_PRIMARY =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#5a3fd1] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#4a31b8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f37a2]";
export const BTN_ON_DARK =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1020] transition-colors hover:bg-[#C9CAFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
export const BTN_SECONDARY =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-[#00e0b4] bg-white px-6 py-2.5 text-sm font-bold text-[#1f2030] transition-colors hover:border-[#5a3fd1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f37a2]";

/** Cytron mark: white C ring with a diagonal opening and a periwinkle dot on a
 *  navy rounded tile. Inline SVG traced from the brand PNG so it stays crisp. */
export function CytronLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 1024 1024" aria-hidden="true" focusable="false" className="block shrink-0">
      <rect width="1024" height="1024" rx="224" fill="#0B1020" />
      <path d="M713.1 309.2A280 280 0 1 0 713.1 714.8L611 607.6A132 132 0 1 1 611 416.4Z" fill="#FFFFFF" />
      <circle cx="725.5" cy="511.5" r="60" fill="#8B8CFF" />
    </svg>
  );
}

export const cta = (label: string, href = "/contact", event = "lead_audit_started") => (
  <a href={href} onClick={() => track(event)} className={BTN_PRIMARY}>
    {label}
    <ChevronRight size={16} />
  </a>
);

export function Eyebrow({ children, dark = false, soft = false }: { children: React.ReactNode; dark?: boolean; /** Dark band, logo soft colour (#A5A6FF, lib/brand.ts) instead of the lilac. */ soft?: boolean }) {
  return (
    <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.14em] ${dark ? (soft ? "text-[#A5A6FF]" : "text-[#E0C6F4]") : "text-[#4b5067]"}`}>
      {children}
    </p>
  );
}

export function Heading({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <h2 className={`max-w-3xl text-[28px] font-semibold leading-snug tracking-tight sm:text-[36px] ${dark ? "text-white" : "text-[#0f1222]"}`}>
      {children}
    </h2>
  );
}

export function Accent({ children }: { children: React.ReactNode }) {
  return <span className="text-[#3f37a2]">{children}</span>;
}

/**
 * Header "Services ▾": opens on hover or click, closes on Escape, outside click, leaving it or a route change.
 * The button keeps working without a pointer: Enter/Space toggle it and Tab moves through the links.
 */
function ServicesMenu({ label, on, reduced, pathname }: { label: string; on: boolean; reduced: boolean; pathname: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  // Hover opens it just before the click lands; ignore that click so it does not close the menu again.
  const openedAt = useRef(0);
  const enter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (!open) openedAt.current = Date.now();
    setOpen(true);
  };
  const leave = () => { closeTimer.current = setTimeout(() => setOpen(false), 120); };

  return (
    <div
      ref={wrap}
      className="relative"
      onMouseEnter={enter}
      onMouseLeave={leave}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false); }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => { if (Date.now() - openedAt.current > 400) setOpen((v) => !v); }}
        className={`relative inline-flex min-h-11 items-center gap-1 rounded-md px-3 transition-colors ${
          on ? "font-semibold text-[#0f1222]" : "text-[#4b5067] hover:bg-[#f6f5ff] hover:text-[#0f1222]"
        }`}
      >
        {label}
        <ChevronDown size={15} aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`} />
        {on && <span className="absolute inset-x-3 -bottom-[10px] h-[2px] rounded-full bg-[#3f37a2]" aria-hidden="true" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="services-menu"
            className="absolute left-1/2 top-full z-50 w-[340px] -translate-x-1/2 pt-3"
            initial={reduced ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduced ? 0 : 0.16, ease: "easeOut" }}
          >
            <ul className="rounded-[18px] border-[2.5px] border-[#e6f8f3] bg-white p-2 shadow-[0_24px_48px_-24px_rgba(90,63,209,.35)]">
              {SERVICE_MENU.map((m) => (
                <li key={m.href}>
                  <a href={m.href} onClick={() => setOpen(false)} className="flex flex-col rounded-xl px-3 py-2.5 transition-colors hover:bg-[#f2fdf9] focus-visible:bg-[#f2fdf9]">
                    <span className="text-[15px] font-semibold text-[#1f2030]">{m.label}</span>
                    <span className="text-[13px] text-[#6b7280]">{m.note}</span>
                  </a>
                </li>
              ))}
              <li className="mt-1 border-t border-[#e6f8f3] pt-1">
                <a href="/services" onClick={() => setOpen(false)} className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[14px] font-bold text-[#5a3fd1] hover:bg-[#f2fdf9]">
                  All services <ChevronRight size={15} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SiteNav() {
  const pathname = usePathname() || "/";
  const active = headerActiveHref(pathname);
  const [open, setOpen] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const [menuTop, setMenuTop] = useState(64);
  const reduced = useReducedMotionSafe();
  const ease = { duration: reduced ? 0 : 0.2, ease: "easeOut" as const };
  const onContact = pathname === "/contact";
  // Dec 2026 refresh: the whole public site is light, so the header is light everywhere.
  const dark = false;

  // Close the menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  // Mobile sticky CTA: after the hero on the home page, after 480px elsewhere.
  useEffect(() => {
    setShowBar(false);
    const hero = document.getElementById("hero");
    if (hero) {
      const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting), { threshold: 0 });
      io.observe(hero);
      return () => io.disconnect();
    }
    const onScroll = () => setShowBar(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // The announcement bar sits above the header at the top of the page, so place
  // the menu panel just under the header's real bottom edge, not at a fixed 64px.
  useEffect(() => {
    if (open && headerRef.current) setMenuTop(Math.max(0, Math.round(headerRef.current.getBoundingClientRect().bottom)));
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 border-b backdrop-blur ${
          dark ? "border-white/10 bg-[#0A0038]" : "border-[#e7e6f0] bg-white/95 supports-[backdrop-filter]:bg-white/85"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="/" className="flex min-h-11 items-center gap-2.5" aria-label="CYTRON home">
            <CytronLogo size={34} />
            <span className={`cytron-display flex flex-col text-[15px] font-bold uppercase leading-[0.95] tracking-[0.04em] ${dark ? "text-white" : "text-[#1f2030]"}`}>
              <span>Cytron</span>
              <span className={`text-[11px] tracking-[0.12em] ${dark ? "text-[#7ff3dc]" : "text-[#5a3fd1]"}`}>Cybersecurity</span>
            </span>
          </a>
          <nav className="hidden items-center gap-0.5 text-sm md:flex" aria-label="Primary">
            {HEADER_LINKS.map(({ label, href }) => {
              const on = active === href;
              if (href === "/services") return <ServicesMenu key={href} label={label} on={on} reduced={reduced} pathname={pathname} />;
              return (
                <a
                  key={href}
                  href={href}
                  aria-current={on ? "page" : undefined}
                  className={`relative inline-flex min-h-11 items-center rounded-md px-3 transition-colors ${
                    dark
                      ? on ? "font-semibold text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
                      : on ? "font-semibold text-[#0f1222]" : "text-[#4b5067] hover:bg-[#f6f5ff] hover:text-[#0f1222]"
                  }`}
                >
                  {label}
                  {on && (
                    <motion.span
                      layoutId="nav-active"
                      className={`absolute inset-x-3 -bottom-[10px] h-[2px] rounded-full ${dark ? "bg-[#C9CAFF]" : "bg-[#3f37a2]"}`}
                      transition={{ duration: reduced ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </a>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <a href="/login" className={`hidden min-h-11 items-center rounded-md px-3 text-sm transition-colors lg:inline-flex ${dark ? "text-white/80 hover:text-white" : "text-[#4b5067] hover:text-[#0f1222]"}`}>
              Client login
            </a>
            <a href="/contact" onClick={() => track("lead_audit_started")} className={`hidden min-h-11 sm:inline-flex ${dark ? BTN_ON_DARK : BTN_PRIMARY} !px-4 !py-2.5`}>
              Request a security check
            </a>
            <button
              type="button"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-md border md:hidden ${dark ? "border-white/20 bg-white/10 text-white" : "border-[#e7e6f0] bg-white text-[#1a1d33]"}`}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className="fixed inset-0 z-40 md:hidden"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={ease}
          >
            <button type="button" className="absolute inset-0 bg-slate-900/30" aria-label="Close menu" onClick={() => setOpen(false)} />
            <motion.nav
              aria-label="Mobile"
              style={{ top: menuTop }}
              className="absolute inset-x-0 border-b border-[#e7e6f0] bg-white p-4 shadow-sm"
              initial={reduced ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={ease}
            >
              {HEADER_LINKS.map(({ label, href }) => {
                const on = active === href;
                return (
                  <a
                    key={href}
                    href={href}
                    aria-current={on ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-md px-2 py-4 text-[22px] font-semibold tracking-tight hover:bg-[#f6f5ff] ${on ? "text-[#3f37a2]" : "text-[#0f1222]"}`}
                  >
                    {label}
                    <ChevronRight size={20} className={on ? "text-[#3f37a2]" : "text-slate-400"} />
                  </a>
                );
              }).flatMap((el, i) =>
                HEADER_LINKS[i].href !== "/services"
                  ? [el]
                  : [
                      el,
                      <ul key="service-menu" aria-label="Services" className="mb-2 ml-2 border-l-[3px] border-[#aaf5e6] pl-3">
                        {SERVICE_MENU.map((m) => (
                          <li key={m.href}>
                            <a href={m.href} onClick={() => setOpen(false)} className="flex min-h-11 flex-col justify-center rounded-md px-2 py-1.5 hover:bg-[#f2fdf9]">
                              <span className="text-[16px] font-semibold text-[#1f2030]">{m.label}</span>
                              <span className="text-[13px] text-[#6b7280]">{m.note}</span>
                            </a>
                          </li>
                        ))}
                      </ul>,
                    ],
              )}
              <a href="/login" onClick={() => setOpen(false)} className="flex items-center justify-between rounded-md px-2 py-3 text-[15px] font-medium text-[#4b5067] hover:bg-[#f6f5ff]">
                Client login
                <ChevronRight size={16} className="text-slate-400" />
              </a>
              <a
                href="/contact"
                onClick={() => { track("lead_audit_started"); setOpen(false); }}
                className={`${BTN_PRIMARY} mt-3 w-full py-3`}
              >
                Request a security check
              </a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showBar && !onContact && (
          <motion.div
            className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e7e6f0] bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
            initial={reduced ? false : { y: 64, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduced ? undefined : { y: 64, opacity: 0 }}
            transition={ease}
          >
            <a href="/contact" onClick={() => track("lead_audit_started")} className={`${BTN_PRIMARY} w-full py-3`}>
              Request a security check
              <ChevronRight size={16} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function SiteFooter() {
  const pathname = usePathname() || "/";
  // Dec 2026 refresh: no moving-lines backdrop any more, so the footer always has its own navy fill.
  const innerLines = false;
  const col = "mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#9a9db8]";
  const link = "flex min-h-11 items-center text-sm text-[#c9cbe0] transition-colors hover:text-white";
  return (
    <footer className={`${innerLines ? "" : "bg-[#0A0038] "}pb-24 text-white md:pb-0`}>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5"><CytronLogo size={28} /><span className="font-semibold">CYTRON</span></div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#c9cbe0]">Website security checks in plain English for small businesses and online stores on the Gold Coast. We also automate repetitive work.</p>
          <a href="/contact" className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white hover:underline">Request a security check <ChevronRight size={16} /></a>
        </div>
        <div>
          <p className={col}>Security</p>
          {SERVICE_MENU.map(({ label, href }) => <a key={href} href={href} className={link}>{label}</a>)}
        </div>
        <div>
          <p className={col}>Company</p>
          {[{ label: "Home", href: "/" }, ...NAV_LINKS].map(({ label, href }) => <a key={href} href={href} className={link}>{label}</a>)}
        </div>
        <div>
          <p className={col}>Automation</p>
          {[
            ["E-commerce & fulfilment", "/how-it-works/ecommerce"],
            ["Trade businesses", "/how-it-works/trade"],
            ["Examples", "/use-cases"],
            ["Free automation assessment", "/contact?topic=automation"],
          ].map(([label, href]) => <a key={href} href={href} className={link}>{label}</a>)}
        </div>
        <div>
          <p className={col}>Account</p>
          {[["Client login", "/login"], ["Privacy", "/privacy"], ["Terms", "/terms"]].map(([l, h]) => <a key={h} href={h} className={link}>{l}</a>)}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-6 text-xs text-[#9a9db8]">
          <p>© {new Date().getFullYear()} Cytron · Gold Coast, Queensland, Australia</p>
          {trustHasFooterDetails() && (
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[#c9cbe0]" aria-label="Business details">
              {TRUST.abn && <li>ABN {TRUST.abn}</li>}
              {TRUST.email && <li><a href={`mailto:${TRUST.email}`} className="inline-flex min-h-11 items-center hover:text-white">{TRUST.email}</a></li>}
              {TRUST.phone && <li><a href={`tel:${TRUST.phoneHref ?? TRUST.phone.replace(/[^+\d]/g, "")}`} className="inline-flex min-h-11 items-center hover:text-white">{TRUST.phone}</a></li>}
              {TRUST.founderName && <li>Founder: {TRUST.founderName}</li>}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
