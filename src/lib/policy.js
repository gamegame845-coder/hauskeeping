import { matchesPolicyRegion } from "../data/geography.js";

export const eventDate = (policy, basis = "announced") => policy[basis];
export function filterPolicies(policies, { query = "", year = "all", category = "전체", region = "전체", savedOnly = false, saved = [], sort = "desc", basis = "announced" } = {}) {
  const terms = query.toLocaleLowerCase("ko").trim().split(/\s+/).filter(Boolean);
  return policies.filter((p) => {
    const date = eventDate(p, basis);
    const haystack = [p.title, p.summary, p.category, p.scope, p.audience, p.announced, p.effective, ...p.changes.flatMap((c) => [c.label, c.before, c.after])].join(" ").toLocaleLowerCase("ko");
    return (year === "all" || date?.slice(0, 4) === year)
      && (category === "전체" || p.category === category)
      && matchesPolicyRegion(p, region)
      && (!savedOnly || saved.includes(p.id)) && terms.every((term) => haystack.includes(term));
  }).sort((a, b) => {
    const ad = eventDate(a, basis), bd = eventDate(b, basis);
    if (!ad || !bd) return ad ? -1 : bd ? 1 : a.id.localeCompare(b.id);
    return (sort === "asc" ? 1 : -1) * ad.localeCompare(bd) || a.id.localeCompare(b.id);
  });
}
export function yearCounts(policies, basis = "announced") {
  return policies.reduce((counts, p) => {
    const year = eventDate(p, basis)?.slice(0, 4);
    if (year) counts[year] = (counts[year] || 0) + 1;
    return counts;
  }, {});
}
export function toCsv(policies) {
  const cell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
  return "\uFEFF" + [["정책명", "분류", "발표·기록일", "시행일", "시행 설명", "자료 성격", "범위", "변경 전후", "유의사항", "공식 출처", "자료 확인일"], ...policies.map((p) => [p.title, p.category, p.announced, p.effective, p.effectiveNote, p.stage, p.scope, p.changes.map((c) => `${c.label}: ${c.before} → ${c.after}`).join(" / "), p.caution, p.sources.map((s) => s.url).join(" | "), p.reviewedAt])].map((row) => row.map(cell).join(",")).join("\r\n");
}
