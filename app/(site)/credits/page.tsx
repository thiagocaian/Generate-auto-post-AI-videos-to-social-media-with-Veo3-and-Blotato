import type { Metadata } from "next";
import { PageIntro } from "@/components/marketing/page-kit";

export const metadata: Metadata = {
  title: "Image credits — CYTRON",
  description: "Credits for the free-licence images used on the Cytron website.",
  alternates: { canonical: "/credits" },
  robots: { index: false, follow: true },
};

/** Free-licence Freepik / Magnific images used on the site. Each free licence asks for this attribution. */
const CREDITS = [
  {
    what: "Grainy dark blue-pink gradient (home hero background texture)",
    author: "soepratman",
    href: "https://www.freepik.com/free-vector/abstract-dark-blue-pink-gradient-texture-grainy_417452990.htm",
  },
  {
    what: "3D abstract network plexus (home hero background texture)",
    author: "kjpargeter",
    href: "https://www.freepik.com/free-photo/3d-abstract-network-communications-background-with-plexus-design_31423560.htm",
  },
  {
    what: "Purple prism 3D shape (blurred accent in the home hero)",
    author: "rawpixel.com",
    href: "https://www.freepik.com/free-vector/purple-prism-background-shiny-3d-rendered-shape-vector_20776163.htm",
  },
];

export default function CreditsPage() {
  return (
    <main className="flex-1">
      <PageIntro eyebrow="Credits" title="Image credits" lead="Some background textures on this site are free-licence images. Thanks to their authors." />
      <section className="bg-white py-16">
        <ul className="mx-auto max-w-3xl space-y-4 px-5">
          {CREDITS.map((c) => (
            <li key={c.href} className="rounded-2xl border border-[#e7e6f0] p-5">
              <p className="text-[15px] font-semibold text-[#0f1222]">{c.what}</p>
              <p className="mt-1 text-sm text-[#4b5067]">
                Image by{" "}
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="font-medium text-[#5b2bd6] underline underline-offset-4">
                  {c.author} on Freepik
                </a>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
