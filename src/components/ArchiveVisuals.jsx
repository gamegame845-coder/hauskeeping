import { useEffect, useRef } from "react";
import { RegionMap } from "./RegionMap";
import { archiveOverview, policySeries } from "../lib/visuals";
import { POLICIES } from "../data/policies";

export function ArchiveOverview({ filters, saved, onChange }) {
  const { counts, regions, unknown } = archiveOverview(POLICIES, filters, saved);
  const years = Array.from({ length: 10 }, (_, i) => String(2017 + i));
  const maximum = Math.max(1, ...Object.values(counts));
  return <section className="archive-overview" aria-label="지역·연도별 정책 선택">
    <RegionMap value={filters.region} onChange={(value) => onChange("region", value)} counts={regions} compact />
    <div className="year-distribution">
      <div className="visual-heading"><div><h2>연도별 정책</h2><span>{filters.basis === "effective" ? "시행일" : "발표·기록일"} 기준</span></div>
        <button aria-pressed={filters.year === "all"} onClick={() => onChange("year", "all")}>모든 연도</button></div>
      <div className="year-chart" aria-label="연도별 정책 수와 연도 선택">
        {years.map((year) => <button key={year} aria-label={`${year}년 ${counts[year] || 0}건 보기`} aria-pressed={filters.year === year}
          className={filters.year === year ? "is-selected" : ""} onClick={() => onChange("year", year)}>
          <span className="year-bar-track"><span className="year-bar" style={{ height: `${(counts[year] || 0) / maximum * 100}%` }}><span>{counts[year] || 0}</span></span></span>
          <time>{year}</time>
        </button>)}
      </div>
      {unknown > 0 && <p className="undated-note">시행일 개별 확인 {unknown}건 · 그래프 제외</p>}
    </div>
  </section>;
}

export function PolicyTimeline({ policy, onSelect }) {
  const ref = useRef(null);
  const records = policySeries(POLICIES, policy.series);
  useEffect(() => {
    const rail = ref.current, active = rail?.querySelector('[aria-current="step"]');
    if (rail && active) rail.scrollLeft = active.offsetLeft - rail.offsetLeft - rail.clientWidth / 2 + active.clientWidth / 2;
  }, [policy.id]);
  if (records.length < 2) return null;
  return <section className="policy-timeline" aria-label="같은 주제의 정책 이력">
    <div className="visual-heading"><h3>관련 정책</h3></div>
    <ol ref={ref}>{records.map((p) => <li key={p.id}>
      <button aria-current={p.id === policy.id ? "step" : undefined} onClick={() => onSelect(p.id)}>
        <time dateTime={p.announced}>{p.announced.replaceAll("-", ".")}</time>
        <span className="timeline-point" aria-hidden="true" /><strong>{p.title}</strong>
      </button>
    </li>)}</ol>
  </section>;
}
