import AnnouncementBar from "@/components/marketing/announcement-bar";
import { SiteNav } from "@/components/site";
import { TransitionProvider } from "@/components/page-transition";

// Shared shell for the public site: header stays put, each page (and the
// footer under it) moves through the 3D transition in template.tsx.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <TransitionProvider>
      <div className="flex min-h-screen flex-col overflow-x-clip text-[#0f1222]">
        <a
          href="#main"
          className="absolute left-4 top-2 z-[60] -translate-y-20 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-[#0B1020] shadow focus:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5CF6]"
        >
          Skip to main content
        </a>
        <AnnouncementBar />
        <SiteNav />
        {children}
      </div>
    </TransitionProvider>
  );
}
