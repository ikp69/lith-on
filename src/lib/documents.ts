import { PRODUCTS_DATA } from "@/data/products";

/**
 * Every document a visitor can ask for through the DocumentRequest dialog: the
 * product catalogue, each product's listed documents, and a datasheet entry
 * for products that don't list one. The API accepts only these labels, so the
 * lead email always names a real document.
 */

export interface DocumentRef {
  /** Stable id, e.g. "ci-261-datasheet" (the `?doc=` value on /contact). */
  id: string;
  /** Shown in the dialog, e.g. "Lith-On C&I 261 kWh Technical Datasheet". */
  title: string;
  /** Unique, product-qualified name used in the lead email and validated by the API. */
  label: string;
  /** Real PDF under public/, when one exists. */
  file?: string;
  size?: string;
  /** Name the browser saves the file as. */
  fileName?: string;
  /** Product slug, for product documents. */
  product?: string;
  type?: string;
}

export const CATALOGUE_DOC: DocumentRef = {
  id: "catalogue",
  title: "Lith-On BESS product catalogue",
  label: "Lith-On BESS product catalogue",
  file: "/downloads/lith-on-bess-products-catalogue.pdf",
  size: "7.6 MB",
  fileName: "Lith-On-BESS-Products-Catalogue.pdf",
};

const DOC_PARAM = /[?&]doc=([^&]+)/;

const idFrom = (url: string, fallback: string) => {
  const m = DOC_PARAM.exec(url);
  return m ? decodeURIComponent(m[1]) : fallback;
};

const fileNameFor = (file: string) => file.split("/").at(-1);

export const PRODUCT_DOCUMENTS: DocumentRef[] = PRODUCTS_DATA.flatMap((p) => {
  const listed = p.documents.map((d) => ({
    id: idFrom(d.downloadUrl, `${p.slug}-${d.type}`),
    title: d.title,
    label: `${p.name}: ${d.title}`,
    file: d.file,
    size: d.size,
    fileName: d.file ? fileNameFor(d.file) : undefined,
    product: p.slug,
    type: d.type,
  }));
  if (p.documents.some((d) => d.type === "datasheet")) {
    return listed;
  }
  return [{ id: `${p.slug}-datasheet`, title: `${p.name} datasheet`, label: `${p.name}: Datasheet`, product: p.slug, type: "datasheet" }, ...listed];
});

export const ALL_DOCUMENTS: DocumentRef[] = [CATALOGUE_DOC, ...PRODUCT_DOCUMENTS];

export const documentById = (id: string) => ALL_DOCUMENTS.find((d) => d.id === id);
export const documentByLabel = (label: string) => ALL_DOCUMENTS.find((d) => d.label === label);

/** The datasheet for a product slug (listed, or the generated request entry). Every product has one. */
export const datasheetFor = (slug: string) => PRODUCT_DOCUMENTS.find((d) => d.product === slug && d.type === "datasheet");
