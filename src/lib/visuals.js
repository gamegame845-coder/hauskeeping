import { filterPolicies, yearCounts } from "./policy.js";

export const MAP_REGIONS = ["서울", "경기·인천", "비수도권"];
export function mapRegion(id) {
  return id === "seoul" ? "서울" : ["gyeonggi", "incheon"].includes(id) ? "경기·인천" : "비수도권";
}
export function policySeries(policies, series) {
  return policies.filter((p) => p.series === series).sort((a, b) => a.announced.localeCompare(b.announced) || a.id.localeCompare(b.id));
}
export function archiveOverview(policies, filters, saved = []) {
  const basis = filters.basis || "announced";
  const records = filterPolicies(policies, { ...filters, year: "all", saved });
  return {
    counts: yearCounts(records, basis),
    unknown: records.filter((p) => !p[basis]).length,
    regions: Object.fromEntries(["전체", ...MAP_REGIONS].map((region) => [region, filterPolicies(policies, { ...filters, region, saved }).length])),
  };
}
