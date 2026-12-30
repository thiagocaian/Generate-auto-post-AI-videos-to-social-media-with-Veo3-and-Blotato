"use client";

import React from "react";
import { MapPin } from "lucide-react";
import AuditForm from "@/components/marketing/audit-form";
import { ACCENT_ON_DARK, DarkBand, MONO_LABEL } from "@/components/marketing/page-kit";
import { TRUST } from "@/lib/trust-config";

const NEXT = [
  { t: "Tell us about the business", d: "Two minutes: your website and what worries you." },
  { t: "We get in touch", d: "A person explains the check and gives a fixed price." },
  { t: "You decide", d: "Nothing starts until you confirm in writing." },
];

const GET = ["What is already protected", "What needs fixing, top first", "How to fix it, in plain English", "What we could not check"];

export default function ContactPage() {
  return (
    <section id="audit">
      <DarkBand>
        <div className="mx-auto grid max-w-6xl gap-14 px-5 pb-24 pt-20 sm:pt-24 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <p className={MONO_LABEL} style={{ color: ACCENT_ON_DARK }}>Contact · Website security</p>
            <h1 className="cytron-display mt-5 max-w-xl text-[clamp(2.3rem,6vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-white">
              Let&apos;s see how well your website is <span style={{ color: ACCENT_ON_DARK }}>protected</span>.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
              Free first call, no obligation. Looking for automation instead? Choose it in the form.
            </p>
            {TRUST.phone && (
              <p className="mt-4 text-[15px] text-white/60">
                Prefer to talk?{" "}
                <a href={`tel:${TRUST.phoneHref || TRUST.phone.replace(/[^+\d]/g, "")}`} className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                  Call {TRUST.phone}
                </a>
              </p>
            )}

            <ol className="mt-12 space-y-0 border-t border-white/10">
              {NEXT.map(({ t, d }, i) => (
                <li key={t} className="flex gap-5 border-b border-white/10 py-5">
                  <span className="font-mono text-[12px] font-semibold" style={{ color: ACCENT_ON_DARK }}>0{i + 1}</span>
                  <div>
                    <p className="text-[16px] font-semibold text-white">{t}</p>
                    <p className="mt-1 text-[14.5px] text-white/60">{d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10">
              <p className={`${MONO_LABEL} text-white/45`}>Your report includes</p>
              <ul className="mt-4 grid gap-x-6 gap-y-2.5 font-mono text-[13px] text-white/80 sm:grid-cols-2">
                {GET.map((g) => <li key={g} className="flex gap-2"><span style={{ color: ACCENT_ON_DARK }} aria-hidden="true">›</span>{g}</li>)}
              </ul>
              <p className="mt-8 flex items-center gap-2 text-[13.5px] text-white/50"><MapPin size={15} aria-hidden="true" /> Gold Coast, Queensland · in person or online</p>
            </div>
          </div>
          <div className="relative lg:sticky lg:top-24">
            <AuditForm />
          </div>
        </div>
      </DarkBand>
    </section>
  );
}
