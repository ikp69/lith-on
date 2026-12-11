/**
 * Certifications shown as text badges on /certifications (owner, 8 Dec 2026:
 * badges only, no certificate images or downloads, no expiry dates; no ISO,
 * IEC or other standards-body logos). Source PDFs stay private in
 * data-sources/Lith-On Certifications/.
 *
 * Every certificate is issued to Neoclo Energy Private Limited, a Lith-On
 * group company, for the Ghaziabad manufacturing unit (owner, 8 Dec 2026).
 * Titles follow each certificate's own wording.
 */

export interface Certificate {
  slug: string;
  title: string;
  /** Second line under the title. */
  subtitle: string;
  issuer: string;
}

export interface CertificateGroup {
  id: string;
  title: string;
  items: Certificate[];
}

const ICI = "ICI UK (International Certification & Inspection UK Ltd)";
const UKCERT = "UK Cert Limited";

export const CERTIFICATE_HOLDER = "Neoclo Energy Private Limited";

export const CERTIFICATE_GROUPS: CertificateGroup[] = [
  {
    id: "management",
    title: "Management systems",
    items: [
      { slug: "iso-9001-2015", title: "ISO 9001:2015", subtitle: "Quality management systems", issuer: ICI },
      { slug: "iso-14001-2015", title: "ISO 14001:2015", subtitle: "Environmental management systems", issuer: ICI },
    ],
  },
  {
    id: "iec",
    title: "IEC standards",
    items: [
      { slug: "iec-61508-1-2010", title: "IEC 61508-1:2010", subtitle: "Functional safety of safety-related systems", issuer: ICI },
      { slug: "iec-62619-2022", title: "IEC 62619:2022", subtitle: "Safety of industrial lithium batteries", issuer: ICI },
      { slug: "iec-62620-2014", title: "IEC 62620:2014", subtitle: "Performance of industrial lithium batteries", issuer: ICI },
      { slug: "iec-62485-2-2010", title: "IEC 62485-2:2010", subtitle: "Safety of stationary batteries and installations", issuer: ICI },
      { slug: "iec-62933-1-2018", title: "IEC 62933-1:2018", subtitle: "Electrical energy storage systems: vocabulary", issuer: ICI },
      { slug: "iec-61850-dnp3", title: "IEC 61850 vs DNP3", subtitle: "Grid communication protocols: a comparative analysis", issuer: ICI },
    ],
  },
  {
    id: "rohs",
    title: "RoHS compliance",
    items: [
      { slug: "rohs-12-8v-96v", title: "RoHS: 12.8 V to 96 V", subtitle: "Lithium-ion batteries", issuer: UKCERT },
      { slug: "rohs-102-4v-192v", title: "RoHS: 102.4 V to 192 V", subtitle: "Lithium-ion batteries", issuer: UKCERT },
      { slug: "rohs-240v-480v", title: "RoHS: 240 V to 480 V", subtitle: "Lithium-ion batteries", issuer: UKCERT },
      { slug: "rohs-526v-768v", title: "RoHS: 526 V to 768 V", subtitle: "Lithium-ion batteries", issuer: UKCERT },
      { slug: "rohs-816v-1024v", title: "RoHS: 816 V to 1024 V", subtitle: "Lithium-ion batteries", issuer: UKCERT },
    ],
  },
  {
    id: "registrations",
    title: "Registrations",
    items: [
      { slug: "dgft-importer-exporter-code", title: "Importer-Exporter Code", subtitle: "Directorate General of Foreign Trade, Government of India", issuer: "DGFT, Government of India" },
    ],
  },
];
