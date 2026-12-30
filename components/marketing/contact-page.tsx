"use client";

import React from "react";
import { MapPin } from "lucide-react";
import AuditForm from "@/components/marketing/audit-form";
import { FlatBand, KICKER, MONO_LABEL } from "@/components/marketing/page-kit";
import { SofaContact } from "@/components/marketing/flat-illustrations";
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
      <FlatBand>
        <div className="mx-auto grid max-w-6xl gap-14 px-5 pb-24 pt-20 sm:pt-24 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <p className={MONO_LABEL} style={{ color: KICKER }}>Contact · Website security</p>
            <h1 className="cytron-display mt-5 max-w-xl text-[clamp(2.3rem,6vw,3.6rem)] font-bold uppercase leading-[1] text-[#5a3fd1]">
              Let&apos;s see how well your website is <span className="text-[#00a884]">protected</span>.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#4b5563]">
              Free first call, no obligation. Looking for automation instead? Choose it in the form.
            </p>
            {TRUST.phone && (
              <p className="mt-4 text-[15px] text-[#6b7280]">
                Prefer to talk?{" "}
                <a href={`tel:${TRUST.phoneHref || TRUST.phone.replace(/[^+\d]/g, "")}`} className="inline-flex min-h-11 items-center font-bold text-[#1f2030] underline decoration-[#00e0b4] decoration-2 underline-offset-4 hover:decoration-[#5a3fd1]">
                  Call {TRUST.phone}
                </a>
              </p>
            )}

            <ol className="mt-12 space-y-0 border-t-[3px] border-[#aaf5e6]">
              {NEXT.map(({ t, d }, i) => (
                <li key={t} className="flex gap-5 border-b border-[#e6f8f3] py-5">
                  <span className="cytron-display text-[24px] font-bold leading-none text-[#00b893]">0{i + 1}</span>
                  <div>
                    <p className="text-[16px] font-bold text-[#1f2030]">{t}</p>
                    <p className="mt-1 text-[14.5px] text-[#6b7280]">{d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10">
              <p className={`${MONO_LABEL} text-[#007a62]`}>Your report includes</p>
              <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-[14px] font-medium text-[#374151] sm:grid-cols-2">
                {GET.map((g) => <li key={g} className="flex gap-2"><span className="text-[#00b893]" aria-hidden="true">✓</span>{g}</li>)}
              </ul>
              <p className="mt-8 flex items-center gap-2 text-[13.5px] text-[#6b7280]"><MapPin size={15} aria-hidden="true" /> Gold Coast, Queensland · in person or online</p>
              <SofaContact className="mt-6 hidden max-w-[300px] lg:block" />
            </div>
          </div>
          <div className="relative lg:sticky lg:top-24">
            <AuditForm />
          </div>
        </div>
      </FlatBand>
    </section>
  );
}
