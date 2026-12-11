import { DocumentRequest } from "@/components/resources/DocumentRequest";
import { CATALOGUE_DOC } from "@/lib/documents";

/**
 * Gated catalogue download (owner, 20 Nov 2026), now one case of the shared
 * DocumentRequest dialog: name, email and phone once, then the PDF downloads.
 * A visitor whose details are remembered on this browser downloads straight
 * away (src/lib/visitor.ts).
 *
 * The PDF is public/downloads/lith-on-bess-products-catalogue.pdf, built from
 * the page images in data-sources/Lith-On Catalogue.
 */

export const CATALOGUE_PDF = CATALOGUE_DOC.file;

export function CatalogueDownload({ label = "Download the catalogue", className }: { label?: string; className?: string }) {
  return (
    <DocumentRequest
      doc={CATALOGUE_DOC}
      variant="primary"
      className={className}
      description="Every Lith-On system with its specifications, in one PDF. Tell us who you are and the download starts straight away."
    >
      {label}
    </DocumentRequest>
  );
}
