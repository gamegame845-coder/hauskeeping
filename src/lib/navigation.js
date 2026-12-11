import { regionById, regionByName } from "../data/geography.js";
import { CATEGORIES, POLICIES } from "../data/policies.js";
import { RESOURCE_TYPES } from "../data/regions.js";
const BROAD_REGIONS = ["경기·인천", "비수도권"];
export const BASE_FILTERS = { query: "", year: "all", category: "전체", region: "전체", savedOnly: false, sort: "desc", basis: "announced" };
const choose = (value, allowed, fallback) => allowed.includes(value) ? value : fallback;
const queryText = (value) => (value || "").slice(0, 120);

export function readRoute(search) {
  const params = new URLSearchParams(search);
  const view = ["archive", "plan", "region"].includes(params.get("view")) ? params.get("view") : "archive";
  const region = regionById(params.get("region")) || regionByName(params.get("region"));
  const archiveRegion = region?.name || (BROAD_REGIONS.includes(params.get("region")) ? params.get("region") : "전체");
  const years = [...new Set(POLICIES.flatMap((p) => [p.announced, p.effective].filter(Boolean).map((date) => date.slice(0, 4))))];
  return { view, regionId: region?.id || "seoul", archiveRegion,
    policy: POLICIES.some((p) => p.id === params.get("policy")) ? params.get("policy") : "2026-fast-supply",
    filters: view === "archive" ? { ...BASE_FILTERS, region: archiveRegion, query: queryText(params.get("q")), year: choose(params.get("year"), years, "all"), category: choose(params.get("category"), CATEGORIES, "전체"), savedOnly: params.get("saved") === "1", sort: choose(params.get("sort"), ["asc", "desc"], "desc"), basis: choose(params.get("basis"), ["announced", "effective"], "announced") } : { ...BASE_FILTERS },
    regionalType: view === "region" ? choose(params.get("type"), RESOURCE_TYPES, "전체") : "전체", regionalQuery: view === "region" ? queryText(params.get("q")) : "",
  };
}

// Only public navigation/search state belongs in links. Never serialize a financial plan.
export function serializeRoute({ view, filters = BASE_FILTERS, policy, regionalState = {} }) {
  const params = new URLSearchParams(routeSearch(view, view === "archive" ? filters.region : regionalState.regionId, view === "archive"));
  if (view === "archive") {
    for (const [key, value, fallback] of [["q", queryText(filters.query), ""], ["year", filters.year, "all"], ["category", filters.category, "전체"], ["sort", filters.sort, "desc"], ["basis", filters.basis, "announced"]]) {
      if (value && value !== fallback) params.set(key, value);
    }
    if (filters.savedOnly) params.set("saved", "1");
    if (policy && policy !== "2026-fast-supply" && POLICIES.some((p) => p.id === policy)) params.set("policy", policy);
  } else if (view === "region") {
    if (regionalState.type && regionalState.type !== "전체") params.set("type", regionalState.type);
    if (regionalState.query) params.set("q", queryText(regionalState.query));
  }
  return params.size ? `?${params}` : "";
}

export function routeSearch(view, regionId, includeArchiveRegion = false) {
  const params = new URLSearchParams();
  if (view !== "archive") params.set("view", view);
  const region = regionById(regionId) || regionByName(regionId);
  if ((view === "region" || includeArchiveRegion) && region) params.set("region", region.id);
  else if (includeArchiveRegion && BROAD_REGIONS.includes(regionId)) params.set("region", regionId);
  return params.size ? `?${params}` : "";
}
