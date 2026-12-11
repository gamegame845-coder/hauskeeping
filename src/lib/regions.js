import { REGIONS } from "../data/geography.js";
const termsOf = (query) => query.trim().toLocaleLowerCase("ko").split(/\s+/).filter(Boolean);
const regionText = (region) => region ? [region.name, region.fullName, ...region.aliases].join(" ") : "";
const resourceText = (item) => [item.title, item.summary, item.scope, item.target, item.agency].join(" ");
const matchesText = (terms, text) => terms.every((term) => text.toLocaleLowerCase("ko").includes(term));

export function filterResources(resources, { type = "전체", query = "", regionId } = {}) {
  const terms = termsOf(query);
  return resources.filter((item) => (type === "전체" || item.type === type) &&
    matchesText(terms, `${regionText(REGIONS.find((r) => r.id === (item.region === "national" ? regionId : item.region)))} ${resourceText(item)}`));
}

export function findRegions(query, resources = []) {
  const terms = termsOf(query);
  return REGIONS.filter((region) => {
    const area = regionText(region);
    return matchesText(terms, area) || resources.some((item) => (item.region === region.id || item.region === "national") && matchesText(terms, `${area} ${resourceText(item)}`));
  });
}

export function resourcePeriod(resource, today) {
  if (!resource.period) return {
    label: resource.periodNote || (resource.region === "national" || resource.type === "상담·공고" ? null : "모집 일정은 공고 확인"),
    state: "unknown",
  };
  const { start, end } = resource.period;
  const state = today < start ? "upcoming" : today > end ? "closed" : "scheduled";
  const prefix = { upcoming: "공고상 모집 예정", closed: "접수 기간 지남", scheduled: "공고상 모집 기간" }[state];
  return { label: `${prefix} · ${start.replaceAll("-", ".")} – ${end.replaceAll("-", ".")}`, state };
}

export const resourcesOfType = (resources, type) => type === "전체" ? resources : resources.filter((item) => item.type === type);
