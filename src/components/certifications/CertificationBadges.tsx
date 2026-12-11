import { ShieldCheck } from "lucide-react";
import { CERTIFICATE_GROUPS } from "@/data/certificates";

/**
 * /certifications badges (owner, 8 Dec 2026): each certification as a text
 * badge, grouped. No standards-body logos (ISO and IEC do not permit their
 * logos to mark certification) and no certificate images or downloads.
 */
export function CertificationBadges() {
  return (
    <div className="space-y-12 lg:space-y-14">
      {CERTIFICATE_GROUPS.map((g) => (
        <div key={g.id}>
          <h3 id={`certs-${g.id}`} className="text-label text-ink-3">
            {g.title}
          </h3>
          <ul aria-labelledby={`certs-${g.id}`} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {g.items.map((c) => (
              <li key={c.slug} className="flex gap-4 rounded-media border border-line bg-canvas p-5 lg:p-6">
                <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-lithon-blue" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="tabular text-heading-3 text-ink">{c.title}</p>
                  <p className="mt-1 text-body text-ink-2">{c.subtitle}</p>
                  <p className="mt-2 text-small text-ink-3">{g.id === "registrations" ? "Issued by" : "Certified by"} {c.issuer}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
