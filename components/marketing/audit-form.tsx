"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion-safe";
import { LiquidGlass } from "@/components/marketing/glass";
import { track } from "@vercel/analytics";
import { ArrowRight, Check } from "lucide-react";
import { AUDIT_CONSENT_TEXT } from "@/lib/inbound/consent";

const inputClass = "w-full rounded-lg border border-[#e7e6f0] bg-white px-3.5 py-2.5 text-sm text-[#0f1222] outline-none transition placeholder:text-[#5b6078] focus:border-[#3f37a2] focus:ring-2 focus:ring-[#3f37a2]/15";
const labelClass = "mb-1.5 block text-xs font-semibold text-[#2e3248]";
const errorClass = "mt-1.5 text-xs font-medium text-red-700";

type Topic = "security" | "automation";
type FieldKey = "name" | "businessName" | "email" | "phone" | "website" | "responseProcess";
type ErrorKey = FieldKey | "consent";
type FormState = {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  website: string;
  responseProcess: string;
  consent: boolean;
  honeypot: string;
};

const FIELD_IDS: Record<ErrorKey, string> = {
  name: "audit-name",
  businessName: "audit-business",
  email: "audit-email",
  phone: "audit-phone",
  website: "audit-website",
  responseProcess: "audit-task",
  consent: "audit-consent",
};

const COPY = {
  security: {
    title: "Website security check",
    question: "What would you like us to look at? *",
    placeholder: "e.g. we take orders online and want to know if customer data is protected...",
    missing: "Tell us what you would like us to look at.",
    submit: "Request a security check",
    done: "We received your website security request. A person at Cytron will review it and contact you.",
    next: "Next step: we get in touch about your website. Nothing is checked until you confirm in writing.",
  },
  automation: {
    title: "Free Automation Assessment",
    question: "Which task takes the most time? *",
    placeholder: "e.g. reconciling invoices at month-end, or typing new enquiries into the CRM...",
    missing: "Tell us which task takes the most time.",
    submit: "Request a Free Automation Assessment",
    done: "We received your Free Automation Assessment request. A person at Cytron will review it and contact you about the task you described.",
    next: "Next step: we review the task and get in touch to arrange the assessment. Nothing is booked yet.",
  },
} as const;

/** "acme.com.au" -> "https://acme.com.au"; empty string when it is not a web address. */
export function normalizeWebsite(value: string): string {
  const v = value.trim();
  if (!v) return "";
  try {
    const url = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
    return /^[^\s.]+(\.[^\s.]+)+$/.test(url.hostname) && !url.username ? url.href : "";
  } catch {
    return "";
  }
}

function validate(form: FormState, topic: Topic): Partial<Record<ErrorKey, string>> {
  const next: Partial<Record<ErrorKey, string>> = {};
  if (!form.name.trim()) next.name = "Enter your name.";
  if (!form.businessName.trim()) next.businessName = "Enter your business name.";
  if (!form.email.trim()) next.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
  if (form.phone.trim() && !/^[0-9+()\-\s]{6,24}$/.test(form.phone.trim())) next.phone = "Enter a valid phone number.";
  if (topic === "security" && !normalizeWebsite(form.website)) next.website = "Enter your website address, like acme.com.au.";
  if (!form.responseProcess.trim()) next.responseProcess = COPY[topic].missing;
  if (!form.consent) next.consent = "Please agree before we send this request.";
  return next;
}

export default function AuditForm({ preview = false }: { preview?: boolean }) {
  const reduced = useReducedMotionSafe();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [topic, setTopic] = useState<Topic>("security");
  const copy = COPY[topic];
  const [form, setForm] = useState<FormState>({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    website: "",
    responseProcess: "",
    consent: false,
    honeypot: "",
  });
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, string>>>({});
  const [error, setError] = useState("");

  const set = (field: FieldKey | "honeypot") =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      if (field !== "honeypot") {
        setErrors((prev) => {
          if (!prev[field]) return prev;
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
    };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("topic") === "automation") setTopic("automation");
    const fromHero = params.get("email");
    if (fromHero) setForm((prev) => (prev.email ? prev : { ...prev, email: fromHero.slice(0, 200) }));
    // Home hero form (home-clean.tsx) leaves website + email in sessionStorage, never in the URL.
    try {
      const raw = sessionStorage.getItem("cytron-hero-prefill");
      if (raw) {
        sessionStorage.removeItem("cytron-hero-prefill");
        const v = JSON.parse(raw) as { website?: unknown; email?: unknown };
        const website = typeof v.website === "string" ? v.website.slice(0, 200) : "";
        const email = typeof v.email === "string" ? v.email.slice(0, 200) : "";
        setForm((prev) => ({ ...prev, website: prev.website || website, email: prev.email || email }));
      }
    } catch {
      /* storage blocked or bad JSON: start empty */
    }
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(form, topic);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setError("");
      const first = (Object.keys(FIELD_IDS) as ErrorKey[]).find((k) => nextErrors[k]);
      if (first) requestAnimationFrame(() => document.getElementById(FIELD_IDS[first])?.focus());
      return;
    }
    setErrors({});
    setError("");
    if (preview) {
      setStatus("success");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/lead-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          businessName: form.businessName,
          email: form.email,
          phone: form.phone || undefined,
          website: topic === "security" ? normalizeWebsite(form.website) : undefined,
          // The label tells the team (and the internal draft) which service was asked for.
          responseProcess: `[${copy.title}] ${form.responseProcess.trim()}`,
          consent: true,
          honeypot: form.honeypot,
        }),
      });
      if (res.ok) {
        track("lead_audit_submitted");
        setStatus("success");
      } else {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setError(data?.error || "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  const trans = reduced ? { duration: 0 } : { duration: 0.28, ease: "easeOut" as const };

  const invalid = (field: FieldKey) => (errors[field] ? true : undefined);
  const describedBy = (field: FieldKey) => (errors[field] ? `${FIELD_IDS[field]}-error` : undefined);

  return (
    <LiquidGlass reduced={reduced} maxTilt={0} panelClassName="p-6 sm:p-8" sheenDelay="2s">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div key="done" role="status" aria-live="polite" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} className="py-10 text-center">
            <motion.div
              className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-emerald-700 text-white"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={reduced ? { duration: 0 } : { duration: 0.25 }}
            >
              <Check size={30} strokeWidth={3} />
            </motion.div>
            <h3 data-testid="audit-success" className="mb-2 text-2xl font-semibold text-[#0f1222]">Request received</h3>
            <p className="mx-auto max-w-sm text-sm leading-relaxed text-[#2e3248]">
              {copy.done}
            </p>
            <p className="mx-auto mt-3 max-w-sm text-xs leading-relaxed text-[#4b5067]">
              {copy.next}
            </p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={trans} className="relative space-y-5" noValidate aria-busy={status === "loading"}>
            <fieldset>
              <legend className={labelClass}>What do you need?</legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {([["security", "Website security check"], ["automation", "Automation"]] as const).map(([value, label]) => (
                  <label key={value} className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 text-sm font-semibold text-[#0f1222] transition-colors ${topic === value ? "border-[#3f37a2] bg-[#f6f5ff]" : "border-[#e7e6f0] bg-white hover:bg-[#f6f5ff]"}`}>
                    <input type="radio" name="topic" value={value} checked={topic === value} onChange={() => { setTopic(value); setErrors({}); }} className="accent-[#3f37a2]" />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="audit-name">Your name *</label>
                <input id="audit-name" name="name" autoComplete="name" className={inputClass} placeholder="Jane Smith" value={form.name} onChange={set("name")} required aria-invalid={invalid("name")} aria-describedby={describedBy("name")} />
                {errors.name && <p id="audit-name-error" className={errorClass}>{errors.name}</p>}
              </div>
              <div>
                <label className={labelClass} htmlFor="audit-business">Business name *</label>
                <input id="audit-business" name="organization" autoComplete="organization" className={inputClass} placeholder="Acme Pty Ltd" value={form.businessName} onChange={set("businessName")} required aria-invalid={invalid("businessName")} aria-describedby={describedBy("businessName")} />
                {errors.businessName && <p id="audit-business-error" className={errorClass}>{errors.businessName}</p>}
              </div>
              <div>
                <label className={labelClass} htmlFor="audit-email">Email *</label>
                <input id="audit-email" name="email" type="email" autoComplete="email" className={inputClass} placeholder="jane@acme.com.au" value={form.email} onChange={set("email")} required aria-invalid={invalid("email")} aria-describedby={describedBy("email")} />
                {errors.email && <p id="audit-email-error" className={errorClass}>{errors.email}</p>}
              </div>
              <div>
                <label className={labelClass} htmlFor="audit-phone">Phone (optional)</label>
                <input id="audit-phone" name="tel" type="tel" autoComplete="tel" className={inputClass} placeholder="0400 000 000" value={form.phone} onChange={set("phone")} aria-invalid={invalid("phone")} aria-describedby={describedBy("phone")} />
                {errors.phone && <p id="audit-phone-error" className={errorClass}>{errors.phone}</p>}
              </div>
            </div>
            {topic === "security" && (
              <div>
                <label className={labelClass} htmlFor="audit-website">Website address *</label>
                <input id="audit-website" name="url" type="text" inputMode="url" autoCapitalize="none" autoComplete="url" maxLength={300} className={inputClass} placeholder="acme.com.au" value={form.website} onChange={set("website")} required aria-invalid={invalid("website")} aria-describedby={describedBy("website")} />
                {errors.website && <p id="audit-website-error" className={errorClass}>{errors.website}</p>}
              </div>
            )}
            <div>
              <label className={labelClass} htmlFor="audit-task">{copy.question}</label>
              <textarea id="audit-task" name="responseProcess" className={inputClass + " resize-none"} rows={4} maxLength={900} placeholder={copy.placeholder} value={form.responseProcess} onChange={set("responseProcess")} required aria-invalid={invalid("responseProcess")} aria-describedby={describedBy("responseProcess")} />
              {errors.responseProcess && <p id="audit-task-error" className={errorClass}>{errors.responseProcess}</p>}
            </div>
            <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="audit-honeypot">Company website</label>
              <input id="audit-honeypot" data-testid="audit-honeypot" name="honeypot" tabIndex={-1} autoComplete="off" value={form.honeypot} onChange={set("honeypot")} />
            </div>
            <div>
              <label className="flex items-start gap-3 text-sm leading-relaxed text-[#2e3248]">
                <input
                  id="audit-consent"
                  data-testid="audit-consent"
                  type="checkbox"
                  className="mt-1"
                  checked={form.consent}
                  onChange={(event) => {
                    const checked = event.target.checked;
                    setForm((prev) => ({ ...prev, consent: checked }));
                    setErrors((prev) => {
                      if (!prev.consent) return prev;
                      const next = { ...prev };
                      delete next.consent;
                      return next;
                    });
                  }}
                  required
                  aria-invalid={errors.consent ? true : undefined}
                  aria-describedby={errors.consent ? "audit-consent-error" : undefined}
                />
                <span>
                  {AUDIT_CONSENT_TEXT}{" "}
                  <a href="/privacy" className="font-semibold text-[#3f37a2] underline">Privacy policy</a>
                </span>
              </label>
              {errors.consent && <p id="audit-consent-error" className={errorClass}>{errors.consent}</p>}
            </div>
            {error && <p role="alert" aria-live="polite" className="text-sm font-medium text-red-700">{error}</p>}
            <p role="status" aria-live="polite" className="sr-only">{status === "loading" ? "Sending your request..." : ""}</p>
            <button type="submit" disabled={status === "loading"} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#5a3fd1] py-3 text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#4a31b8] disabled:opacity-60">
              {status === "loading" ? "Sending..." : <>{copy.submit} <ArrowRight size={17} /></>}
            </button>
            {preview && <p className="text-center text-xs text-[#4b5067]">Sketch only — this form does not send a request.</p>}
          </motion.form>
        )}
      </AnimatePresence>
    </LiquidGlass>
  );
}
