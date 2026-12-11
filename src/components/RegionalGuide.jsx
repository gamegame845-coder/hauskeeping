import { useEffect, useState } from "react";
import { ArrowRight, ArrowSquareOut, MagnifyingGlass, X } from "@phosphor-icons/react";
import { RegionMap } from "./RegionMap";
import { REGIONS, regionById, regionByName } from "../data/geography";
import { REGIONAL_RESOURCES, NATIONAL_RESOURCES, RESOURCE_TYPES, REGIONAL_REVIEWED_AT, MERGER_SOURCE } from "../data/regions";
import { findRegions, resourcePeriod, filterResources, resourcesOfType } from "../lib/regions";
import { filterPolicies } from "../lib/policy";
import { POLICIES } from "../data/policies";

const CHECKS = [
  "주소·계약일 기준 규제지역과 토지거래허가 대상", "거주기간·전입·기존 주택 처분 요건",
  "소득·자산·자녀·혼인 요건과 중복 지원", "은행의 담보평가·DSR·대출 실행 가능일",
  "취득세·중개보수·이사비와 비상자금",
];

function ResourceRow({ item, today }) {
  const period = resourcePeriod(item, today);
  return <article className="resource-row">
    <div className="resource-row-meta"><span>{item.type}</span><span>{item.scope}</span></div>
    <a className="resource-title" href={item.url} target="_blank" rel="noopener noreferrer"><h4>{item.title}</h4><ArrowSquareOut size={19} aria-hidden="true" /></a>
    <p>{item.summary}</p>
    {(item.target !== "공고별 대상" || period.label) && <div className="resource-facts">{item.target !== "공고별 대상" && <span>{item.target}</span>}{period.label && <span className={`resource-period ${period.state}`}>{period.label}</span>}</div>}
    <details className="resource-source"><summary>{item.agency} · 출처·확인 항목</summary>
      <p>{item.verification} · {item.reviewedAt.replaceAll("-", ".")} 확인</p>
      {item.checks && <ul>{item.checks.map((check) => <li key={check}>{check}</li>)}</ul>}
      <a href={item.url} target="_blank" rel="noopener noreferrer">원문 보기 <ArrowSquareOut size={13} aria-hidden="true" /></a>
    </details>
  </article>;
}

export function RegionalGuide({ state, setState, onSelectRegion, onExplore, onPlan }) {
  const query = state.query || "", setQuery = (query) => setState((old) => ({ ...old, query }));
  const [compact, setCompact] = useState(() => window.matchMedia("(max-width: 680px)").matches);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 680px)"), update = () => setCompact(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const region = regionById(state.regionId) || REGIONS[0];
  const allLocal = REGIONAL_RESOURCES.filter((item) => item.region === region.id);
  const local = filterResources(allLocal, { type: state.type, query }), national = filterResources(NATIONAL_RESOURCES, { type: state.type, query, regionId: region.id });
  const matches = findRegions(query, resourcesOfType([...REGIONAL_RESOURCES, ...NATIONAL_RESOURCES], state.type));
  const selected = state.checks[region.id] || [];
  const policies = filterPolicies(POLICIES, { region: region.name });
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const check = (item) => setState((old) => {
    const current = old.checks[region.id] || [];
    return { ...old, checks: { ...old.checks, [region.id]: current.includes(item) ? current.filter((value) => value !== item) : [...current, item] } };
  });

  return <>
    <section className="page-intro"><h1>지역 정보</h1><span className="region-review">전국 지역 안내 · {REGIONAL_REVIEWED_AT.replaceAll("-", ".")} 확인</span></section>
    <div className="region-layout">
      <aside className="region-browser" aria-label="지역 안내 선택">
        <label className="region-picker">시·도<select aria-label="지역 정보 시·도" value={region.id} onChange={(event) => onSelectRegion(event.target.value)}>{REGIONS.map((item) => <option value={item.id} key={item.id}>{item.fullName}</option>)}</select></label>
        <details className="region-navigation" open={!compact}><summary>지도·지역 목록</summary>
        <div className="regional-map"><RegionMap detailed value={region.name} onChange={(name) => onSelectRegion(regionByName(name).id)} /></div>
        <div className="region-directory" aria-label="전국 지역 목록">{matches.map((item) => <button key={item.id} aria-pressed={region.id === item.id} onClick={() => onSelectRegion(item.id)}>{item.name}</button>)}</div>
        {!matches.length && <p className="region-search-empty" role="status">수록된 지역·사업에서 찾지 못했습니다. 시·도명으로 검색해 주세요.</p>}
        <p className="region-search-hint">시·군·구별 전체 공고는 마이홈에서 확인</p>
        </details>
      </aside>

      <section className="region-content" aria-labelledby="region-title">
        <div className="region-heading" key={region.id}><h2 id="region-title">{region.fullName}</h2></div>
        <div className="region-actions"><button onClick={() => onExplore(region.name)}>관련 정책 이력 <span>{policies.length}건</span><ArrowRight size={17} /></button><button onClick={onPlan}>자금 계산 <ArrowRight size={17} /></button></div>
        <p className="region-policy-scope">정책 이력에는 전국·광역 범위 기록이 포함됩니다.</p>
        {region.id === "jeonnam-gwangju" && <p className="regional-change-note">2026.07.01 통합 출범 · 사업별 대상 주소는 각 공고 기준 <a href={MERGER_SOURCE} target="_blank" rel="noopener noreferrer">특별법 <ArrowSquareOut size={13} aria-hidden="true" /></a></p>}
        <label className="search-field region-search"><MagnifyingGlass size={18} aria-hidden="true" /><input type="search" maxLength={120} aria-label="지역 또는 지원사업으로 찾기" placeholder="지역 · 사업명 · 청년 · 신혼부부" value={query} onChange={(event) => setQuery(event.target.value)} />{query && <button onClick={() => setQuery("")} aria-label="지역 검색어 지우기"><X size={16} /></button>}</label>
        <div className="resource-type-controls" role="group" aria-label="지역 정보 분야">{RESOURCE_TYPES.map((type) => <button key={type} aria-pressed={state.type === type} onClick={() => setState((old) => ({ ...old, type }))}>{type}</button>)}</div>
        <section className="resource-section" aria-labelledby="local-resources"><div className="resource-section-heading"><h3 id="local-resources">지역 지원·공고</h3><span aria-live="polite">{local.length}건</span></div>
          {local.map((item) => <ResourceRow key={item.id} item={item} today={today} />)}
          {!local.length && <div className="resource-empty"><p>{query ? "이 지역에서 검색 조건에 맞는 안내가 없습니다." : "이 분야의 지역 자체 사업은 아직 수록되지 않았습니다."}</p><button onClick={() => setState((old) => ({ ...old, type: "전체", query: "" }))}>지역 안내 모두 보기 <ArrowRight size={16} /></button></div>}
        </section>
        <section className="resource-section" aria-labelledby="national-resources"><div className="resource-section-heading"><h3 id="national-resources">전국 공통</h3><span aria-live="polite">{national.length}건</span></div>{national.map((item) => <ResourceRow key={item.id} item={item} today={today} />)}{!national.length && <p className="resource-empty">검색 조건에 맞는 전국 공통 안내가 없습니다.</p>}</section>
        <details className="region-checks"><summary>계약·상담 전 확인 <span>{selected.length} / {CHECKS.length}</span></summary><div className="checklist">{CHECKS.map((item) => <label key={item}><input type="checkbox" checked={selected.includes(item)} onChange={() => check(item)} /><span>{item}</span></label>)}</div><p className="note">체크는 이 화면을 새로고침하면 해제됩니다.</p></details>
        <details className="context-details"><summary>수록 범위·업데이트</summary><p>지역별 공식 안내와 일부 지원사업을 직접 확인해 수록했습니다. 시·군·구의 모든 조례·모집공고를 포함하지 않으며 실시간으로 갱신되지 않습니다. ‘공고상 모집 기간’은 예산이나 접수 가능 여부를 보장하지 않습니다. 검색은 수록된 지역명·사업명·설명·대상·기관을 기준으로 합니다.</p></details>
      </section>
    </div>
  </>;
}
