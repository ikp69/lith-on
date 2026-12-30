/**
 * What VOLTY says on each page. One short line plus up to three actions.
 *
 * Copy rules (AGENTS.md): no specifications, prices, warranty terms or claims
 * beyond the approved sources. Lines point visitors to what the page or the
 * team can actually do. Order matters: the first matching prefix wins.
 */

import { HOME_PRODUCT_GROUPS, HOME_RANGE_HREF } from "@/data/navigation";
import { TOLL_FREE, TOLL_FREE_HREF } from "@/lib/phone";

export type VoltyAction = {
  label: string;
  href: string;
  /** Opens outside the site (mailto:, tel:, wa.me). Rendered as a plain anchor. */
  external?: boolean;
};

export type VoltyTip = {
  /** Stable id, used to show each tip once per browser session. */
  id: string;
  message: string;
  actions: VoltyAction[];
};

const SIZING: VoltyAction = { label: "Request technical sizing", href: "/contact" };
const PRODUCTS: VoltyAction = { label: "See the product range", href: "/products" };
const DATASHEETS: VoltyAction = { label: "Browse datasheets", href: "/resources" };
const CALCULATOR: VoltyAction = { label: "Try the sizing calculator", href: "/calculator" };
const CASES: VoltyAction = { label: "See deployments", href: "/case-studies" };

/** /products/home and the home product pages: no sizing form or datasheets there (design.md §2a). */
const HOME_RANGE_TIP: VoltyTip = {
  id: "home-range",
  message: "Not sure what will run your home or shop? Add your appliances and I will point you to a system.",
  actions: [
    { label: "Open the home calculator", href: "/products/home#finder" },
    { label: `Call ${TOLL_FREE}`, href: TOLL_FREE_HREF, external: true },
  ],
};
const HOME_PATHS = new Set([HOME_RANGE_HREF, ...HOME_PRODUCT_GROUPS.flatMap((g) => g.links.map((l) => l.href))]);

type Rule = { prefix: string; tip: VoltyTip };

const RULES: Rule[] = [
  {
    prefix: "/careers",
    tip: {
      id: "careers",
      message:
        "Heads up: Lith-On never asks for money at any stage of recruitment. Genuine emails come only from @lith-onbharat.com, @lith-on.com or @neocloenergy.com.",
      actions: [{ label: "Report a suspicious message", href: "mailto:tech@lith-onbharat.com", external: true }],
    },
  },
  {
    prefix: "/products/battery-energy-storage-systems",
    tip: {
      id: "products",
      message: "Comparing systems? Share your load and backup hours with our engineers and they will recommend a model.",
      actions: [SIZING, CALCULATOR, DATASHEETS],
    },
  },
  {
    prefix: "/products/",
    tip: {
      id: "product-detail",
      message: "Want the datasheet for this system, or a quote sized to your site?",
      actions: [SIZING, DATASHEETS],
    },
  },
  {
    prefix: "/products",
    tip: {
      id: "products",
      message: "Comparing systems? Share your load and backup hours with our engineers and they will recommend a model.",
      actions: [SIZING, CALCULATOR, DATASHEETS],
    },
  },
  {
    prefix: "/calculator",
    tip: {
      id: "calculator",
      message: "Start with rough numbers here, then send them to our engineers for a proper sizing.",
      actions: [SIZING],
    },
  },
  {
    prefix: "/contact",
    tip: {
      id: "contact",
      message: "You're in the right place. The more you share about your load and site, the faster our engineers can size a system.",
      actions: [CALCULATOR],
    },
  },
  {
    prefix: "/technology",
    tip: {
      id: "technology",
      message: "Curious how IceBattery® manages heat inside the pack? This page walks through it.",
      actions: [PRODUCTS, SIZING],
    },
  },
  {
    prefix: "/case-studies",
    tip: {
      id: "case-studies",
      message: "These are Lith-On deployments. Want something similar for your site?",
      actions: [SIZING, PRODUCTS],
    },
  },
  {
    prefix: "/warranty-and-support",
    tip: {
      id: "support",
      message: `Need help with an installed system? Our technical support line is ${TOLL_FREE}.`,
      actions: [{ label: "Call technical support", href: TOLL_FREE_HREF, external: true }, SIZING],
    },
  },
  {
    prefix: "/distributor",
    tip: {
      id: "distributor",
      message: "Interested in partnering with Lith-On? Send your details through the form on this page.",
      actions: [PRODUCTS],
    },
  },
  {
    prefix: "/resources",
    tip: {
      id: "resources",
      message: "Looking for a datasheet? Everything we publish is in this library.",
      actions: [SIZING],
    },
  },
  {
    prefix: "/faqs",
    tip: {
      id: "faqs",
      message: "Can't find your answer here? Ask our engineers directly.",
      actions: [{ label: "Contact the team", href: "/contact" }],
    },
  },
  {
    prefix: "/certifications",
    tip: {
      id: "certifications",
      message: "Need compliance documents for a tender? Contact our team.",
      actions: [{ label: "Contact the team", href: "/contact" }],
    },
  },
  {
    prefix: "/capabilities",
    tip: {
      id: "capabilities",
      message: "Every system on this site is built at our 20,000 sq. ft. plant in Ghaziabad.",
      actions: [PRODUCTS, SIZING],
    },
  },
];

/**
 * Homepage on phones: a short question for both audiences,
 * shown once the "Which are you?" doors have scrolled past.
 */
export const HOME_CHOICE_TIP: VoltyTip = {
  id: "home-choice",
  message: "Business or home? I'll point you the right way.",
  actions: [
    { label: "For business", href: "/products/battery-energy-storage-systems" },
    { label: "For my home", href: "/products/home" },
  ],
};

const HOME_TIP: VoltyTip = {
  id: "home",
  message: "Hi, I'm VOLTY, Lith-On's energy guide. Planning storage for a plant, campus or solar project? Start with a sizing request.",
  actions: [SIZING, PRODUCTS, CALCULATOR],
};

const DEFAULT_TIP: VoltyTip = {
  id: "default",
  message: "Every site is different. Tell our engineers about yours and they will size a system for it.",
  actions: [SIZING, CASES],
};

export function tipForPath(pathname: string): VoltyTip {
  if (pathname === "/") {
    return HOME_TIP;
  }
  if (HOME_PATHS.has(pathname)) {
    return HOME_RANGE_TIP;
  }
  return RULES.find((rule) => pathname.startsWith(rule.prefix))?.tip ?? DEFAULT_TIP;
}
