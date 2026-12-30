import { BLOG_POSTS } from "@/data/blog";
import { HOME_PRODUCTS, homeProductPath } from "@/data/home-products";
import { CORPORATE_OFFICE, MANUFACTURING_UNIT, oneLine } from "@/data/offices";
import { PRODUCTS_DATA } from "@/data/products";
import { SITE_URL } from "@/lib/site";
import { TOLL_FREE } from "@/lib/phone";

export const dynamic = "force-static";

const link = (label: string, path: string, note: string) => `- [${label}](${SITE_URL}${path}): ${note}`;

/** /llms.txt: a plain-text summary of the site for AI assistants (llmstxt.org). Facts as on the pages it links to. */
export function GET() {
  const body = [
    "# Lith-On Bharat Energy",
    "",
    "> Lith-On Bharat Energy Private Limited is an Indian manufacturer of battery energy storage systems (BESS) and lithium battery packs, founded in 2022. It serves commercial, industrial and utility sites, and makes batteries and inverters for homes and shops.",
    "",
    `- Manufacturing unit: ${oneLine(MANUFACTURING_UNIT)}. 20,000 sq. ft., 250 MWh annual capacity.`,
    `- Corporate office: ${oneLine(CORPORATE_OFFICE)}`,
    "- Chemistry: lithium iron phosphate (LiFePO4, LFP)",
    "- Grid-to-battery switchover: under 20 ms",
    "- IceBattery®: a 300–400 µm ceramic coating that keeps cabinets cooler in high ambient heat",
    "- Warranty: 10 years on storage systems, 5 years on the home range",
    `- Phone: ${TOLL_FREE} (toll free in India). Email: tech@lith-onbharat.com, info@neocloenergy.com`,
    "",
    "## Business and utility storage",
    link("All storage systems", "/products/battery-energy-storage-systems", "catalogue and comparison table"),
    ...PRODUCTS_DATA.map((p) => link(p.name, `/products/${p.slug}`, `${p.capacity}, ${p.powerRating}. ${p.tagline}`)),
    "",
    "## Homes and shops",
    link("Home and small business range", "/products/home", "lithium batteries, inverters with built-in batteries and hybrid inverters"),
    ...HOME_PRODUCTS.map((p) => link(p.name, homeProductPath(p), `${p.tags.join(", ")}. ${p.tagline}`)),
    "",
    "## Learn",
    link("Technology", "/technology", "how a Lith-On system works: cells, BMS, cutover, cooling"),
    link("Solutions", "/solutions", "diesel replacement, peak shaving, backup, solar shifting, microgrids"),
    link("Industries", "/industries", "campuses, factories, housing societies, hospitals, EV charging, data centres"),
    link("Grid services", "/grid-services", "utility-scale storage"),
    link("FAQs", "/faqs", "battery storage questions and answers"),
    ...BLOG_POSTS.map((p) => link(p.title, `/blog/${p.slug}`, p.description)),
    "",
    "## Case studies",
    link("Invertis University, Bareilly", "/case-studies/invertis-university", "campus storage with rooftop solar"),
    link("500-flat housing society, Gurugram", "/case-studies/residential-society-500", "diesel generator replacement, with costs and payback"),
    link("Highway EV charging hub, Haryana", "/case-studies/ev-charging-hub", "demand-charge removal, with savings and payback"),
    "",
    "## Company and buying",
    link("About", "/about", "company history and sites"),
    link("Manufacturing capabilities", "/capabilities", "the Ghaziabad plant"),
    link("Certifications and standards", "/certifications", "what each standard covers"),
    link("Financing", "/financing", "rent, EMI or purchase"),
    link("Savings calculator", "/calculator", "diesel compared with battery storage"),
    link("Home and small business calculator", "/products/home#finder", "add appliances and hours of backup to find a home system"),
    link("Warranty and support", "/warranty-and-support", "terms and registration"),
    link("Contact", "/contact", "sizing, dealer enquiries and support"),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
