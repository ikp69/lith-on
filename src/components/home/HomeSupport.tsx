import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/system/Button";
import { whatsappLink } from "@/data/home-products";
import { TOLL_FREE, TOLL_FREE_HREF } from "@/lib/phone";

/**
 * HOME-07b Support band. Inspired by microtek.in's "Unmatched Customer
 * Support" block (Chat with us / Call us / View services), kept to one quiet
 * row: what happens after commissioning, then the two direct routes.
 * Facts only from /warranty-and-support (LITHON_DATA_VAULT.md): 10-year
 * warranty, 24/7 remote diagnostics, spares from Ghaziabad, support hours.
 */

const FACTS: { k: string; v: string; phone?: string }[] = [
  {
    k: "10-year",
    v: "Manufacturer warranty on every system",
    // Mobile preview: the home range carries 5 years (design.md §2a; wording from /distributor).
    phone: "Manufacturer warranty on storage systems. The home range carries a 5-year standard warranty.",
  },
  { k: "24/7", v: "Emergency remote diagnostics" },
  { k: "Ghaziabad", v: "Spare modules, BMS boards and contactors ship from our plant" },
];

const WHATSAPP = whatsappLink("Hello Lith-On, I need help with an installed Lith-On system.");

export function HomeSupport() {
  return (
    <section aria-labelledby="home-support-title" className="section-tight bg-canvas">
      <div className="container-site grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-6">
        <div className="lg:col-span-4">
          <h2 id="home-support-title" className="text-heading-1 text-ink">
            Support after commissioning
          </h2>
          <p className="mt-3 text-body text-ink-2">Standard support Monday to Saturday, 9:00 am to 7:00 pm IST, from our Noida engineering team.</p>
        </div>

        <dl className="grid gap-x-6 sm:grid-cols-3 lg:col-span-5">
          {FACTS.map((f) => (
            <div key={f.k} className="border-t border-line py-4">
              <dt className="tabular text-heading-3 text-ink">{f.k}</dt>
              <dd className="mt-1 text-small text-ink-2">
                {f.phone ? (
                  <>
                    <span className="lg:hidden">{f.phone}</span>
                    <span className="hidden lg:inline">{f.v}</span>
                  </>
                ) : (
                  f.v
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col items-start gap-3 lg:col-span-3 lg:items-end">
          <Button href={WHATSAPP} external variant="secondary">
            <MessageCircle className="mr-2 inline h-4 w-4 align-[-2px] text-lithon-blue" aria-hidden="true" />
            Chat on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
          <Button href={TOLL_FREE_HREF} variant="secondary">
            <Phone className="mr-2 inline h-4 w-4 align-[-2px] text-lithon-blue" aria-hidden="true" />
            <span className="tabular">Call {TOLL_FREE}</span>
          </Button>
          <Button href="/warranty-and-support" variant="tertiary">
            Warranty and support
          </Button>
        </div>
      </div>
    </section>
  );
}
