import { ChevronRight } from "lucide-react";
import { BTN_SECONDARY } from "@/components/site";
import ServicePhoto from "@/components/marketing/service-photo";
import { SERVICE_DETAILS, serviceHref, type ServiceSlug } from "@/lib/how-it-works-services";

/*
 * Six equal boxes, 3x2 on desktop, 2 on tablet, 1 on mobile. Each box: photo,
 * name, one line, button to its page. Used on /how-it-works and the home page.
 * Photos: licensed Magnific downloads, see service-photo.tsx.
 * No scroll-reveal on purpose, so photos are visible on first paint.
 */
export default function ServiceCardGrid({ showPhotos = true, slugs }: { showPhotos?: boolean; slugs?: readonly ServiceSlug[] }) {
  const services = slugs ? SERVICE_DETAILS.filter((s) => slugs.includes(s.slug)) : SERVICE_DETAILS;
  return (
    <ul className={`grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 ${services.length === 2 ? "" : "lg:grid-cols-3"}`}>
      {services.map((s) => (
        <li key={s.slug} className="flex flex-col overflow-hidden rounded-[22px] border border-[#E5E7EB] bg-white">
          {showPhotos && <ServicePhoto slug={s.slug} alt={s.alt} className="block aspect-[3/2] w-full object-cover" />}
          <div className="flex flex-1 flex-col px-5 pb-6 pt-5">
            <h3 className="text-lg font-semibold text-[#111827]"><span className="whitespace-nowrap">{s.title}</span></h3>
            <p className="mt-1.5 flex-1 text-[15px] leading-relaxed text-[#4B5563]">{s.line}</p>
            <a href={serviceHref(s.slug)} aria-label={`See how it works: ${s.title}`} className={`${BTN_SECONDARY} mt-5 min-h-11 self-start`}>
              See how it works
              <ChevronRight size={16} aria-hidden="true" />
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
