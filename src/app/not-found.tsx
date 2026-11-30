import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/system/Button";
import { VoltyPose } from "@/components/volty/VoltyPose";

export const metadata: Metadata = {
  title: "Page not found | Lith-On Bharat Energy",
  description: "The page you were looking for is not on the Lith-On site. Try the products, the FAQs or contact our team.",
  robots: { index: false },
};

const LINKS = [
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "FAQs", href: "/faqs" },
  { label: "Resources and datasheets", href: "/resources" },
];

/** 404. VOLTY shrugs (design.md §18); the page offers the main routes back in. */
export default function NotFound() {
  return (
    <section className="bg-canvas">
      <div className="container-site grid items-end gap-10 py-20 lg:grid-cols-12 lg:gap-6 lg:py-28">
        <div className="lg:col-span-7">
          <p className="tabular text-small font-[500] text-lithon-blue">Error 404</p>
          <h1 className="mt-4 text-display-l text-ink">
            <span className="block">This page</span>
            <span className="block">isn&apos;t here</span>
          </h1>
          <p className="mt-6 text-lead text-ink-2 measure text-pretty">
            It may have moved, or the link may be mistyped. VOLTY couldn&apos;t find it either. These will get you back on track.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href="/" arrow>
              Back to the homepage
            </Button>
            <Button href="/contact" variant="tertiary">
              Contact the team
            </Button>
          </div>
          <nav aria-label="Popular pages" className="mt-12 border-t border-line pt-6">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-body text-ink-2 underline-offset-4 hover:text-lithon-blue hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <VoltyPose pose="shrug" displayHeight={360} priority className="h-56 sm:h-72 lg:h-[360px]" />
        </div>
      </div>
    </section>
  );
}
