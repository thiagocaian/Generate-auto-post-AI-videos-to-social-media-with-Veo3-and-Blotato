import AnnouncementBar from "@/components/marketing/announcement-bar";
import { SiteNav } from "@/components/site";
import { TransitionProvider } from "@/components/page-transition";
import InnerContours from "@/components/marketing/inner-contours";

// Shared shell for the public site: header stays put, each page (and the
// footer under it) moves through the 3D transition in template.tsx.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <TransitionProvider>
      <div className="relative isolate flex min-h-screen flex-col overflow-x-clip text-[#0f1222]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#0B1020] focus:shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CF6]"
        >
          Skip to main content
        </a>
        <div className="relative z-10">
          <AnnouncementBar />
          <SiteNav />
        </div>
        <InnerContours />
        <div className="relative z-10 flex flex-1 flex-col">{children}</div>
      </div>
    </TransitionProvider>
  );
}
