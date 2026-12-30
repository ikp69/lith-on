import { ClosingCTA } from "@/components/system/ClosingCTA";
import { TOLL_FREE, TOLL_FREE_HREF } from "@/lib/phone";

/**
 * HOME-08 Closing (audit §5). One statement, the single red primary action and
 * the other routes as a row of text links (no cards before the footer).
 * Statement reveals line by line (M2). Light, per design.md §11.
 */
export function HomeClosing() {
  return (
    <ClosingCTA
      variant="statement"
      ground="wash-blue"
      title={["Size your system", "with our Noida engineers"]}
      lead="Share your diesel run hours or maximum demand. Our application team will recommend a capacity and estimate the payback."
      primary={{ label: "Request technical sizing", href: "/contact?type=assessment" }}
      links={[
        { label: "Compare storage systems", href: "/products/battery-energy-storage-systems", description: "Specifications for each product family" },
        { label: "Become a distributor", href: "/contact?type=distributor", description: "Partner enquiries" },
        { label: `Call ${TOLL_FREE}`, href: TOLL_FREE_HREF, description: "Toll free" },
      ]}
    />
  );
}
