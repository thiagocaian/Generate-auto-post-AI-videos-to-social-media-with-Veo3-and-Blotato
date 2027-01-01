import AnnouncementBar from "@/components/marketing/announcement-bar";
import { SiteNav } from "@/components/site";
import { TransitionProvider } from "@/components/page-transition";
import InnerContours from "@/components/marketing/inner-contours";

// Shared shell for the public site: header stays put, each page (and the
// footer under it) moves through the 3D transition in template.tsx.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <TransitionProvider>
      {/* Mint frame (Dec 2026, owner's choice): every public page sits on a white rounded card over mint, as in design-lab/flat-test.html. */}
      <div className="bg-[#00e0b4] px-2 py-2 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
      <div className="relative isolate mx-auto flex min-h-[calc(100vh-1rem)] max-w-[1600px] flex-col overflow-clip rounded-[18px] bg-white text-[#0f1222] shadow-[0_30px_60px_-30px_rgba(0,0,0,.35)] sm:min-h-[calc(100vh-4rem)] sm:rounded-[24px]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#0B1020] focus:shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CF6]"
        >
          Skip to main content
        </a>
        {/* z-20: the header, its Services dropdown and the mobile menu must paint above the page (z-10). */}
        <div className="relative z-20">
          <AnnouncementBar />
          <SiteNav />
        </div>
        <InnerContours />
        <div className="relative z-10 flex flex-1 flex-col">{children}</div>
      </div>
      </div>
    </TransitionProvider>
  );
}
