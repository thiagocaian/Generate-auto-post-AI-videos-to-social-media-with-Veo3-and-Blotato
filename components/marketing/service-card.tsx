import { ChevronRight } from "lucide-react";
import { BTN_SECONDARY } from "@/components/site";
import ServicePhoto from "@/components/marketing/service-photo";
import { SERVICE_DETAILS, serviceHref } from "@/lib/how-it-works-services";

/*
 * Shared "who it's for" cards: one per service, each with a button to its
 * /how-it-works/<service> page. Used on /how-it-works and on the home page.
 * Photos are UNLICENSED Magnific / Freepik preview stills: see service-photo.tsx.
 * No scroll-reveal here on purpose, so photos are visible on first paint.
 */
export default function ServiceCardGrid() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICE_DETAILS.map((s) => (
        <li key={s.slug} className="flex flex-col overflow-hidden rounded-[22px] border border-[#e7e6f0] bg-white">
          <ServicePhoto slug={s.slug} alt={s.alt} />
          <div className="flex flex-1 flex-col px-5 pb-6 pt-5">
            <h3 className="text-lg font-semibold text-[#0f1222]"><span className="whitespace-nowrap">{s.title}</span></h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[#4b5067]">{s.cardCopy}</p>
            <a href={serviceHref(s.slug)} aria-label={`See how Cytron automation works for ${s.title}`} className={`${BTN_SECONDARY} mt-5 self-start`}>
              See how it works
              <ChevronRight size={16} aria-hidden="true" />
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
