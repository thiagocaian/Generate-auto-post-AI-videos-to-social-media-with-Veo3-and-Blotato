import React from "react";
import Image from "next/image";
import { Eyebrow, Heading } from "@/components/site";
import { TRUST, trustFilled, trustHasContent } from "@/lib/trust-config";

/*
 * Who is behind Cytron. Driven entirely by lib/trust-config.ts. While that file is empty this
 * component returns null, so nothing is shown publicly. It never supplies a value of its own.
 */
export default function TrustSection() {
  if (!trustHasContent()) return null;
  const photo = trustFilled(TRUST.founderPhoto) && trustFilled(TRUST.founderPhotoAlt);
  const facts: { label: string; value: React.ReactNode }[] = [];
  if (trustFilled(TRUST.abn)) facts.push({ label: "ABN", value: TRUST.abn });
  if (trustFilled(TRUST.email)) facts.push({ label: "Email", value: <a className="underline underline-offset-4" href={`mailto:${TRUST.email}`}>{TRUST.email}</a> });
  if (trustFilled(TRUST.phone)) {
    const href = TRUST.phoneHref || TRUST.phone.replace(/[^+\d]/g, "");
    facts.push({ label: "Phone", value: <a className="underline underline-offset-4" href={`tel:${href}`}>{TRUST.phone}</a> });
  }
  return (
    <section id="about" aria-labelledby="trust-title" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Eyebrow>Who you&apos;ll deal with</Eyebrow>
        <div id="trust-title"><Heading>A real person on the Gold Coast.</Heading></div>
        <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-start">
          {photo && (
            <Image src={TRUST.founderPhoto} alt={TRUST.founderPhotoAlt} width={160} height={160} className="h-40 w-40 rounded-2xl object-cover" />
          )}
          <div className="max-w-xl">
            {trustFilled(TRUST.founderName) && (
              <p className="text-lg font-semibold text-[#0f1222]">
                {TRUST.founderName}
                {trustFilled(TRUST.founderRole) && <span className="font-normal text-[#4b5067]">, {TRUST.founderRole}</span>}
              </p>
            )}
            {trustFilled(TRUST.founderBio) && <p className="mt-2 text-[16px] leading-relaxed text-[#4b5067]">{TRUST.founderBio}</p>}
            {facts.length > 0 && (
              <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[15px] text-[#0f1222]">
                {facts.map((f) => (
                  <React.Fragment key={f.label}>
                    <dt className="text-[#4b5067]">{f.label}</dt>
                    <dd>{f.value}</dd>
                  </React.Fragment>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
