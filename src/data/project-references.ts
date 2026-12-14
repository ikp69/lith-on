/**
 * Installed and commissioned Lith-On storage sites, from
 * data-sources/LITH-ON Project Reference List.docx (received Dec 2026).
 * Every site's scope is design, supply, installation and commissioning, and
 * every site's status is installed and commissioned.
 *
 * Energy is nominal (voltage × ampere-hours). The reference list gives the
 * Invertis system only as "1.04 MW BESS", with no energy figure, so it is
 * left out of the kWh total. The owner chose 1.04 MW for Invertis across the
 * site on 14 Dec 2026 (docs/OWNER_REVIEW.md R20).
 */

export interface ProjectReference {
  id: string;
  client: string;
  site: string;
  place: string;
  state: string;
  sector: string;
  /** System capacity as the reference list states it. */
  capacity: string;
  /** Nominal energy in kWh; null where the list gives none. */
  kwh: number | null;
}

export const PROJECT_REFERENCES: ProjectReference[] = [
  { id: "jio-bp-shahjahanpur", client: "Jio-bp", site: "Jio-bp petrol pump", place: "Shahjahanpur", state: "Uttar Pradesh", sector: "Fuel retail", capacity: "256 V / 150 Ah", kwh: 38.4 },
  { id: "ntpc-bhinga", client: "NTPC", site: "Government District Hospital, Bhinga", place: "Bhinga", state: "Uttar Pradesh", sector: "Healthcare", capacity: "240 V / 600 Ah", kwh: 144 },
  { id: "ntpc-ikauna", client: "NTPC", site: "Government Hospital, Ikauna", place: "Ikauna", state: "Uttar Pradesh", sector: "Healthcare", capacity: "240 V / 300 Ah", kwh: 72 },
  { id: "ntpc-mallipur", client: "NTPC", site: "Government Hospital, Mallipur", place: "Mallipur", state: "Uttar Pradesh", sector: "Healthcare", capacity: "240 V / 300 Ah", kwh: 72 },
  { id: "ntpc-sirsiya", client: "NTPC", site: "Government Hospital, Sirsiya", place: "Sirsiya", state: "Uttar Pradesh", sector: "Healthcare", capacity: "240 V / 300 Ah", kwh: 72 },
  { id: "army-kg-top", client: "Indian Army", site: "KG Top", place: "Jammu", state: "Jammu & Kashmir", sector: "Defence", capacity: "256 V / 800 Ah", kwh: 204.8 },
  { id: "army-manjeet-post", client: "Indian Army", site: "Manjeet Post", place: "Jammu", state: "Jammu & Kashmir", sector: "Defence", capacity: "256 V / 800 Ah", kwh: 204.8 },
  { id: "rspl-laxmi-devi", client: "RSPL", site: "Laxmi Devi Hospital", place: "Kanpur", state: "Uttar Pradesh", sector: "Healthcare", capacity: "512 V / 100 Ah", kwh: 51.2 },
  { id: "nhai-haldwani", client: "NHAI", site: "NHAI site, Haldwani", place: "Haldwani", state: "Uttarakhand", sector: "Highways", capacity: "25.6 V / 100 Ah", kwh: 2.56 },
  { id: "railways-varanasi", client: "Indian Railways", site: "Indian Railways site, Varanasi", place: "Varanasi", state: "Uttar Pradesh", sector: "Railways", capacity: "25.6 V / 100 Ah", kwh: 2.56 },
  { id: "invertis-bareilly", client: "Invertis University", site: "Invertis University campus", place: "Bareilly", state: "Uttar Pradesh", sector: "Education", capacity: "1.04 MW BESS", kwh: null },
];

const byId = new Map(PROJECT_REFERENCES.map((r) => [r.id, r]));

export const getReference = (id: string): ProjectReference => {
  const r = byId.get(id);
  if (!r) {
    throw new Error(`Unknown project reference: ${id}`);
  }
  return r;
};

/** Sum of nominal energy across the battery-bank sites (864.32 kWh in the source). */
export const REFERENCE_TOTAL_KWH = Math.round(PROJECT_REFERENCES.reduce((sum, r) => sum + (r.kwh ?? 0), 0) * 100) / 100;

export const REFERENCE_CLIENT_COUNT = new Set(PROJECT_REFERENCES.map((r) => r.client)).size;

export const formatKwh = (kwh: number) => `${kwh.toLocaleString("en-IN", { maximumFractionDigits: 2 })} kWh`;
