import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { MOTION_BOOT_SCRIPT } from "@/components/motion/motion-env";
import { Header } from "@/components/layout/Header";
import { NavigationFeedback } from "@/components/layout/NavigationFeedback";
import { Footer } from "@/components/layout/Footer";
import { VoltyCompanion } from "@/components/volty/VoltyCompanion";
import { CORPORATE_OFFICE, MANUFACTURING_UNIT, REGISTERED_OFFICE } from "@/data/offices";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORGANIZATION_ID, SITE_NAME, WEBSITE_ID, ogImageFor } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { SUPPORT_PHONE_SCHEMA, TOLL_FREE_SCHEMA } from "@/lib/phone";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: "Battery energy storage systems and lithium batteries, made in Ghaziabad.",
  applicationName: SITE_NAME,
  authors: [{ name: "Lith-On Bharat Energy Private Limited" }],
  /* Titles, descriptions, canonicals and share cards are set per page with pageMetadata (src/lib/seo.ts). */
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        alternateName: "Lith-On",
        url: SITE_URL,
        inLanguage: "en-IN",
        publisher: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        legalName: "Lith-On Bharat Energy Private Limited",
        alternateName: "Lith-On",
        description: "Indian manufacturer of battery energy storage systems and lithium battery packs for commercial, industrial, utility and home use.",
        foundingDate: "2022",
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo/icon-512.png`, width: 512, height: 512 },
        image: `${SITE_URL}${ogImageFor("/")}`,
        email: "tech@lith-onbharat.com",
        telephone: TOLL_FREE_SCHEMA,
        knowsAbout: ["Battery energy storage systems", "Lithium iron phosphate batteries", "Battery management systems", "Diesel generator replacement", "Peak shaving", "Microgrids"],
        /* No sameAs: the only confirmed profile is a sister company's page (see src/data/demo-content.ts). */
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: TOLL_FREE_SCHEMA,
            contactType: "technical support",
            contactOption: "TollFree",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            telephone: SUPPORT_PHONE_SCHEMA,
            contactType: "customer support",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
        ],
        // Addresses: src/data/offices.ts (owner, 8 Dec 2026).
        address: {
          "@type": "PostalAddress",
          streetAddress: REGISTERED_OFFICE.street,
          addressLocality: REGISTERED_OFFICE.locality,
          addressRegion: "Uttar Pradesh",
          postalCode: REGISTERED_OFFICE.postalCode,
          addressCountry: "IN",
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#corporate-office`,
        name: "Lith-On Bharat Energy Corporate Office",
        description: "Corporate office of Lith-On Bharat Energy Private Limited, manufacturer of battery energy storage systems and lithium battery packs.",
        url: `${SITE_URL}/contact`,
        parentOrganization: { "@id": ORGANIZATION_ID },
        image: `${SITE_URL}${ogImageFor("/contact")}`,
        telephone: TOLL_FREE_SCHEMA,
        email: "tech@lith-onbharat.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: CORPORATE_OFFICE.street,
          addressLocality: CORPORATE_OFFICE.locality,
          addressRegion: "Uttar Pradesh",
          postalCode: CORPORATE_OFFICE.postalCode,
          addressCountry: "IN",
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#plant`,
        name: "Lith-On Manufacturing Unit",
        description: "20,000 sq. ft. BESS manufacturing and pack assembly facility with 250 MWh annual production capacity.",
        url: `${SITE_URL}/capabilities`,
        parentOrganization: { "@id": ORGANIZATION_ID },
        image: `${SITE_URL}${ogImageFor("/capabilities")}`,
        telephone: TOLL_FREE_SCHEMA,
        email: "tech@lith-onbharat.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: MANUFACTURING_UNIT.street,
          addressLocality: MANUFACTURING_UNIT.locality,
          addressRegion: "Uttar Pradesh",
          postalCode: MANUFACTURING_UNIT.postalCode,
          addressCountry: "IN",
        },
      },
    ],
  };

  return (
    <html lang="en-IN" suppressHydrationWarning data-scroll-behavior="smooth" className={`${manrope.variable} font-sans scroll-smooth overflow-x-clip`}>
      <body className="min-h-screen bg-canvas-offwhite text-gray-900 antialiased selection:bg-lithon-red-ink selection:text-white flex flex-col justify-between overflow-x-clip">
        {/* Enables entrance motion before first paint unless reduced motion is preferred */}
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT_SCRIPT }} />
        <SmoothScroll />
        <JsonLd data={jsonLd} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-small focus:font-[600] focus:text-lithon-blue focus:shadow-lg focus:outline-2 focus:outline-lithon-blue"
        >
          Skip to content
        </a>
        <NavigationFeedback />
        <Header />
        <main id="main" className="flex-1 scroll-mt-24">
          {children}
        </main>
        <Footer />
        <VoltyCompanion />
      </body>
    </html>
  );
}

