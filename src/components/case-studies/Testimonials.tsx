import Link from "next/link";
import { SectionIntro } from "@/components/system/SectionIntro";
import { TESTIMONIALS } from "@/data/testimonials";

/**
 * Customer quotes, each credited with the system installed and the site, so
 * the quote reads as evidence rather than praise. Editorial list with rules,
 * no cards. Renders nothing until approved quotes exist in src/data/testimonials.ts.
 */
export function Testimonials({ className = "section" }: { className?: string }) {
  if (TESTIMONIALS.length === 0) {
    return null;
  }
  return (
    <section aria-labelledby="testimonials-title" className={className}>
      <div className="container-site">
        <SectionIntro title={<span id="testimonials-title">From our customers</span>} split className="mb-8 lg:mb-12" />
        <ul className="border-b border-line">
          {TESTIMONIALS.map((t) => (
            <li key={`${t.name}-${t.organisation}`} className="border-t border-line py-10 lg:py-12">
              <figure className="grid gap-6 lg:grid-cols-12 lg:gap-6">
                <blockquote className="lg:col-span-8">
                  <p className="text-heading-2 font-[300] text-balance text-ink">“{t.quote}”</p>
                </blockquote>
                <figcaption className="text-small lg:col-span-4 lg:col-start-9 lg:pt-2">
                  <p className="font-[500] text-ink">{t.name}</p>
                  <p className="text-ink-2">
                    {t.role}, {t.organisation}
                  </p>
                  <dl className="mt-4 grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-1 border-t border-line pt-4">
                    <dt className="text-ink-3">System</dt>
                    <dd className="tabular text-ink">{t.system}</dd>
                    <dt className="text-ink-3">Site</dt>
                    <dd className="text-ink">{t.site}</dd>
                  </dl>
                  {t.href && (
                    <Link href={t.href} className="mt-4 inline-flex min-h-11 items-center font-[500] text-lithon-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue">
                      Read the case study<span className="sr-only">: {t.organisation}</span>
                    </Link>
                  )}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
