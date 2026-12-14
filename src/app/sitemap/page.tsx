import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/system/PageHero";
import { BLOG_POSTS } from "@/data/blog";
import { HOME_NAV, HOME_RANGE_HREF } from "@/data/navigation";
import { PRODUCTS_DATA, type ProductDetail } from "@/data/products";

export const metadata: Metadata = {
  title: "Sitemap | Lith-On Bharat Energy",
  description: "Every page on the Lith-On Bharat Energy website, grouped by products, solutions, case studies, technology, resources and company.",
  alternates: { canonical: "/sitemap" },
};

/**
 * /sitemap: the human-readable index of the site, grouped by topic. Product
 * and article lists come from src/data so they stay current; the case studies
 * are listed here by hand, so keep them in step with
 * src/app/case-studies/[slug]/page.tsx (as src/app/sitemap.ts does).
 * /design-system is left out on purpose (not indexed, see robots.ts).
 */

interface SiteLink {
  label: string;
  href: string;
}

interface LinkList {
  title?: string;
  links: SiteLink[];
}

interface Group {
  id: string;
  title: string;
  description: string;
  lists: LinkList[];
}

const CATEGORY_ORDER: ProductDetail["category"][] = ["Modular", "Commercial", "Industrial", "Utility"];

const CASE_STUDIES: SiteLink[] = [
  { label: "Invertis University campus microgrid", href: "/case-studies/invertis-university" },
  { label: "500-flat housing society", href: "/case-studies/residential-society-500" },
  { label: "Highway EV fast-charging hub", href: "/case-studies/ev-charging-hub" },
];

const productLists: LinkList[] = CATEGORY_ORDER.map((category) => ({
  title: `${category} systems`,
  links: PRODUCTS_DATA.filter((p) => p.category === category).map((p) => ({ label: p.name, href: `/products/${p.slug}` })),
})).filter((list) => list.links.length > 0);

const GROUPS: Group[] = [
  {
    id: "products",
    title: "Products",
    description: "Business battery storage, from compact cabinets to 10 MWh containers, and the home and small business range.",
    lists: [
      {
        title: "Overview",
        links: [
          { label: "All products", href: "/products" },
          { label: "Battery energy storage systems", href: "/products/battery-energy-storage-systems" },
          { label: "Home & small business", href: HOME_RANGE_HREF },
        ],
      },
      ...productLists,
      {
        title: "For homes & shops",
        links: HOME_NAV.map((h) => ({ label: h.label, href: h.href })),
      },
    ],
  },
  {
    id: "solutions",
    title: "Solutions and industries",
    description: "What storage does for a facility, the sectors we serve, and how a project is delivered and paid for.",
    lists: [
      {
        links: [
          { label: "Solutions", href: "/solutions" },
          { label: "Industries", href: "/industries" },
          { label: "Grid services", href: "/grid-services" },
          { label: "Services and commissioning", href: "/services" },
          { label: "Financing", href: "/financing" },
        ],
      },
    ],
  },
  {
    id: "case-studies",
    title: "Case studies",
    description: "Installed Lith-On systems and the results they deliver.",
    lists: [{ links: [{ label: "All case studies", href: "/case-studies" }, ...CASE_STUDIES] }],
  },
  {
    id: "technology",
    title: "Technology and quality",
    description: "How the systems are engineered, certified and supported after installation.",
    lists: [
      {
        links: [
          { label: "Technology", href: "/technology" },
          { label: "Certifications", href: "/certifications" },
          { label: "Warranty and support", href: "/warranty-and-support" },
        ],
      },
    ],
  },
  {
    id: "resources",
    title: "Resources and insights",
    description: "Datasheets, tools, answers to common questions and articles.",
    lists: [
      {
        title: "Tools and documents",
        links: [
          { label: "Datasheets and downloads", href: "/resources" },
          { label: "Savings calculator", href: "/calculator" },
          { label: "FAQs", href: "/faqs" },
        ],
      },
      {
        title: "Insights",
        links: [{ label: "All articles", href: "/blog" }, ...BLOG_POSTS.map((p) => ({ label: p.title, href: `/blog/${p.slug}` }))],
      },
    ],
  },
  {
    id: "company",
    title: "Company",
    description: "Who we are, where we build, and how to work with us.",
    lists: [
      {
        title: "About Lith-On",
        links: [
          { label: "About", href: "/about" },
          { label: "Leadership", href: "/leadership" },
          { label: "Manufacturing", href: "/capabilities" },
          { label: "Why Lith-On", href: "/why-lith-on" },
          { label: "Sustainability", href: "/sustainability" },
        ],
      },
      {
        title: "Work with us",
        links: [
          { label: "Contact", href: "/contact" },
          { label: "Distributors", href: "/distributor" },
          { label: "Careers", href: "/careers" },
        ],
      },
    ],
  },
  {
    id: "legal",
    title: "Legal",
    description: "Policies that apply to this website.",
    lists: [
      {
        links: [
          { label: "Privacy policy", href: "/privacy-policy" },
          { label: "Terms and conditions", href: "/terms-and-conditions" },
        ],
      },
    ],
  },
];

const focusCls = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue";

export default function SitemapPage() {
  return (
    <div className="bg-canvas">
      <PageHero
        variant="utility"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Sitemap" }]}
        title={["Sitemap"]}
        lead="Every page on the site, grouped by what you are looking for."
      />

      <div className="section-tight">
        <div className="container-site">
          <nav aria-label="Sitemap sections" className="border-line border-y py-3">
            <ul className="flex flex-wrap gap-x-6">
              {GROUPS.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className={`inline-flex min-h-11 items-center text-small text-ink-2 transition-colors hover:text-lithon-blue ${focusCls}`}>
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {GROUPS.map((g) => (
            <section
              key={g.id}
              id={g.id}
              aria-labelledby={`${g.id}-title`}
              className="grid scroll-mt-28 gap-6 border-line border-b py-10 lg:grid-cols-12 lg:gap-6 lg:py-14"
            >
              <div className="lg:col-span-4">
                <h2 id={`${g.id}-title`} className="text-heading-2 text-ink">
                  {g.title}
                </h2>
                <p className="mt-3 max-w-[38ch] text-body text-ink-2">{g.description}</p>
              </div>

              <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
                {g.lists.map((list) => (
                  <div key={list.title ?? g.id} className={list.links.length > 6 ? "sm:col-span-2 lg:col-span-3" : undefined}>
                    {list.title ? <h3 className="text-small font-[500] text-ink-3">{list.title}</h3> : null}
                    <ul className={`${list.title ? "mt-2 " : ""}${list.links.length > 6 ? "sm:columns-2 sm:gap-x-6" : ""}`}>
                      {list.links.map((l) => (
                        <li key={l.href} className="break-inside-avoid">
                          <Link href={l.href} className={`inline-flex min-h-8 items-center py-1 text-body leading-snug text-ink transition-colors hover:text-lithon-blue ${focusCls}`}>
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
