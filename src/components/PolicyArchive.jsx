import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowSquareOut, BookmarkSimple, DownloadSimple, LinkSimple, MagnifyingGlass, CaretRight, X, Info } from "@phosphor-icons/react";
import { Button } from "./ui/button";
import { POLICIES, CATEGORIES, REVIEWED_AT, COLLECTION } from "../data/policies";
import { eventDate, filterPolicies, toCsv } from "../lib/policy";
import { ArchiveOverview, PolicyTimeline } from "./ArchiveVisuals";
import { REGIONS } from "../data/geography";

export const dateLabel = (date) => date?.replaceAll("-", ".") || "개별 확인";
export function SourceLinks({ policy }) {
  return <div className="source-links">{policy.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">
    <span><strong>{source.agency}</strong><span>{source.title}</span><small>{source.verification}</small></span><ArrowSquareOut size={18} aria-hidden="true" />
  </a>)}</div>;
}
export function ChangeTable({ policy }) {
  return <div className="change-table" role="table" aria-label={`${policy.title} 변경 전후`}>
    <div className="change-head" role="row"><span role="columnheader">변경 전</span><span role="columnheader">변경 후</span></div>
    {policy.changes.map((change) => <div className="change-group" role="rowgroup" key={change.label}>
      <div role="row"><h4 role="rowheader" aria-colspan={2}>{change.label}</h4></div><div className="change-row" role="row"><span role="cell">{change.before}</span><strong role="cell">{change.after}</strong></div>
    </div>)}
  </div>;
}
export function ComparePolicies({ ids }) {
  const items = ids.map((id) => POLICIES.find((p) => p.id === id)).filter(Boolean).sort((a, b) => a.announced.localeCompare(b.announced));
  return <><p className="dialog-description">정책별 대상·적용 시점은 다를 수 있습니다.</p>
    <div className="compare-grid">{items.map((p) => <article key={p.id}><div className="record-meta"><time>{dateLabel(p.announced)}</time><span>{p.category}</span></div><h3>{p.title}</h3><p className="compare-scope">{p.scope} / {p.stage}</p><ChangeTable policy={p} /><p className="note">{p.caution}</p><SourceLinks policy={p} /></article>)}</div>
  </>;
}
export function Coverage() {
  return <div className="coverage-copy">
    <dl><div><dt>수록 범위</dt><dd>{COLLECTION.included}</dd></div><div><dt>수록 기록</dt><dd>{POLICIES.length}건 / 발표·기록일 기준 2017–2026년</dd></div><div><dt>최근 자료 보완</dt><dd>{dateLabel(REVIEWED_AT)}. 각 기록의 확인일은 상세 출처에 표시합니다. 실시간 동기화가 아닌 수동 검토 자료입니다.</dd></div><div><dt>집계 방식</dt><dd>{COLLECTION.method}</dd></div><div><dt>아직 포함하지 않은 범위</dt><dd>{COLLECTION.missing}</dd></div><div><dt>검증 수준</dt><dd>공식 본문, 공식 게시정보·검색 색인, 첨부 확인 필요를 원문 링크마다 구분합니다. 후속 개정 전체를 검증한 현행 법령 데이터베이스는 아닙니다.</dd></div></dl>
    <p className="notice"><Info size={19} />계약 전에는 최신 공고·현행 법령·금융기관 심사를 확인하세요. 이 서비스는 정부기관이나 금융회사가 아닙니다.</p>
  </div>;
}

export function PolicyArchive({ saved, onSave, filters, setFilters, selectedId, setSelectedId, compare, setCompare, onCompare, onCoverage, notify }) {
  const detailRef = useRef(null), listRef = useRef(null);
  const [shareFallback, setShareFallback] = useState("");
  const items = useMemo(() => filterPolicies(POLICIES, { ...filters, saved }), [filters, saved]);
  const selected = items.find((p) => p.id === selectedId) || items[0];
  useEffect(() => {
    if (selected && selected.id !== selectedId) setSelectedId(selected.id);
    setShareFallback("");
  }, [selected?.id, selectedId, setSelectedId]);
  useEffect(() => {
    const list = listRef.current, row = list?.querySelector('.is-selected');
    if (!row || !window.matchMedia('(min-width: 1001px)').matches) return;
    const bounds = list.getBoundingClientRect(), target = row.getBoundingClientRect();
    if (target.top < bounds.top || target.bottom > bounds.bottom) list.scrollTop += target.top - bounds.top - 12;
  }, [selected?.id]);
  const update = (key, value) => { setFilters((old) => ({ ...old, [key]: value })); listRef.current?.scrollTo({ top: 0 }); setShareFallback(""); };
  const reset = () => setFilters({ query: "", year: "all", category: "전체", region: "전체", savedOnly: false, sort: "desc", basis: "announced" });
  const select = (id) => {
    setSelectedId(id); setShareFallback("");
    if (window.matchMedia("(max-width: 1000px)").matches) requestAnimationFrame(() => {
      detailRef.current?.focus({ preventScroll: true });
      detailRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    });
  };
  const related = (id) => {
    reset(); setSelectedId(id); listRef.current?.scrollTo({ top: 0 }); setShareFallback("");
    requestAnimationFrame(() => detailRef.current?.focus());
  };
  const chooseComparison = (id) => {
    if (compare.includes(id)) setCompare(compare.filter((item) => item !== id));
    else if (compare.length < 2) setCompare([...compare, id]);
    else notify("2건까지 비교할 수 있습니다.");
  };
  const share = async () => {
    const url = new URL(window.location.href); url.search = ""; url.hash = ""; url.searchParams.set("policy", selected.id);
    try { await navigator.clipboard.writeText(url.href); notify("주소를 복사했습니다."); }
    catch { setShareFallback(url.href); }
  };
  const exportCsv = () => {
    const url = URL.createObjectURL(new Blob([toCsv(items)], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a"); link.href = url; link.download = `Hauskeeping-정책이력-${REVIEWED_AT}.csv`; link.hidden = true; document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000); notify(`${items.length}건 다운로드 요청 · 브라우저 다운로드 목록 확인`);
  };
  return <>
    <section className="page-intro"><div><h1>부동산 정책</h1></div><button className="coverage-summary" onClick={onCoverage}><span>2017~2026 <strong>주요 정책 {POLICIES.length}건</strong></span><span>수록 기준 <CaretRight size={14} /></span></button></section>
    <ArchiveOverview filters={filters} saved={saved} onChange={update} />
    <section className="archive" aria-label="정책 기록 검색">
      <div className="archive-toolbar"><label className="search-field"><MagnifyingGlass size={21} aria-hidden="true" /><input type="search" maxLength={120} aria-label="정책 검색" placeholder="정책명 · DSR · 생애최초" value={filters.query} onChange={(e) => update("query", e.target.value)} />{filters.query && <button onClick={() => update("query", "")} aria-label="검색어 지우기"><X size={16} /></button>}</label>
        <div className="filter-fields"><select aria-label="정책 분야" value={filters.category} onChange={(e) => update("category", e.target.value)}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select><select aria-label="정책 지역" value={filters.region} onChange={(e) => update("region", e.target.value)}><option value="전체">모든 지역</option><optgroup label="지역별">{REGIONS.map((r) => <option key={r.id} value={r.name}>{r.name}</option>)}</optgroup><optgroup label="광역 범위"><option>경기·인천</option><option>비수도권</option></optgroup></select>
          <button className={`saved-filter ${filters.savedOnly ? "is-active" : ""}`} aria-pressed={filters.savedOnly} onClick={() => update("savedOnly", !filters.savedOnly)}><BookmarkSimple size={18} weight={filters.savedOnly ? "fill" : "regular"} />저장한 정책 <span>{saved.length}</span></button></div>
      </div>
      {filters.region !== "전체" && <p className="archive-region-scope">{filters.region} 관련 기록 · 전국·광역 범위 포함 · 주소별 규제 여부는 원문 확인</p>}
      <div className="archive-grid">
        <div className="archive-results"><div className="results-topline"><h2>{filters.year === "all" ? "정책 목록" : `${filters.year}년`} <span aria-live="polite">{items.length}</span></h2><select aria-label="정렬 순서" value={filters.sort} onChange={(e) => update("sort", e.target.value)}><option value="desc">최신순</option><option value="asc">오래된순</option></select></div>
          <div className="date-basis"><select aria-label="연도 분류 기준" value={filters.basis} onChange={(e) => update("basis", e.target.value)}><option value="announced">발표·기록일 기준</option><option value="effective">시행일 기준</option></select><button className="text-button" onClick={reset}>필터 초기화</button></div>
          <div className="policy-list" ref={listRef} tabIndex={0} aria-label="정책 목록 스크롤">
            {items.length === 0 ? <div className="empty-state"><MagnifyingGlass size={32} /><h3>{filters.savedOnly ? "저장한 정책이 없어요" : "조건에 맞는 기록이 없어요"}</h3><p>{filters.savedOnly ? "정책의 저장 버튼을 눌러보세요." : "검색어나 필터를 바꿔보세요."}</p><Button className="secondary-action" variant="outline" onClick={reset}>전체 정책 보기</Button></div> : items.map((p, index) => {
              const group = eventDate(p, filters.basis)?.slice(0, 4) || "시행일 개별 확인";
              const previousGroup = index > 0 ? eventDate(items[index - 1], filters.basis)?.slice(0, 4) || "시행일 개별 확인" : null;
              return <div key={p.id}>{group !== previousGroup && <h3 className="list-year">{group}</h3>}<div className={`policy-row ${selected?.id === p.id ? "is-selected" : ""}`}>
                <button className="policy-select" onClick={() => select(p.id)} aria-pressed={selected?.id === p.id}><span className="record-meta"><time dateTime={eventDate(p, filters.basis) || undefined}>{eventDate(p, filters.basis) ? dateLabel(eventDate(p, filters.basis)) : "시행일 미확인"}</time><span>{p.category}</span>{saved.includes(p.id) && <BookmarkSimple size={14} weight="fill" aria-label="저장됨" />}</span><strong>{p.title}</strong><span className="row-summary">{p.changes[0].after}</span><span className={`record-stage ${p.stage.includes("미확정") ? "proposal" : ""}`}>{p.stage}</span></button>
                <label className="compare-check"><input type="checkbox" checked={compare.includes(p.id)} onChange={() => chooseComparison(p.id)} aria-label={`${p.title} 비교 선택`} /><span>비교</span></label>
              </div></div>;
            })}
          </div><button className="export-button" disabled={!items.length} onClick={exportCsv}><DownloadSimple size={17} />CSV 내보내기</button>
        </div>
        {selected ? <article ref={detailRef} className="policy-detail" tabIndex={-1} aria-labelledby="detail-title" key={selected.id}>
          <div className="detail-topline"><span className="detail-category">{selected.category}</span><div className="detail-actions"><button className="icon-button" aria-label={saved.includes(selected.id) ? "정책 저장 해제" : "정책 저장"} aria-pressed={saved.includes(selected.id)} onClick={() => onSave(selected.id)}><BookmarkSimple size={21} weight={saved.includes(selected.id) ? "fill" : "regular"} /></button><button className="icon-button" aria-label="정책 주소 복사" onClick={share}><LinkSimple size={21} /></button></div></div>
          <h2 id="detail-title">{selected.title}</h2>
          <dl className="detail-facts"><div><dt>발표·기록일</dt><dd>{dateLabel(selected.announced)}</dd></div><div><dt>진행 상태</dt><dd className={selected.stage.includes("미확정") ? "proposal" : ""}>{selected.stage}</dd></div><div className="wide-fact"><dt>시행일</dt><dd>{selected.effective && <strong>{dateLabel(selected.effective)}<br /></strong>}{selected.effectiveNote}</dd></div></dl>
          <h3 className="detail-section-title">변경 사항</h3><ChangeTable policy={selected} />
          <div className="audience"><h3>적용 대상</h3><p>{selected.audience}</p></div>
          <details className="context-details" open={selected.stage.includes("미확정")}><summary>주의사항</summary><p>{selected.caution}</p></details>
          <PolicyTimeline policy={selected} onSelect={related} />
          <div className="source-heading"><h3>출처</h3><span>{dateLabel(selected.reviewedAt)} 확인</span></div><SourceLinks policy={selected} />
          {shareFallback && <label className="share-fallback">정책 주소<input readOnly value={shareFallback} onFocus={(e) => e.target.select()} /></label>}
          <p className="detail-footnote">당시 발표 기준 · 현행 적용은 원문 확인</p>
        </article> : <div className="detail-empty"><Info size={25} /><p>정책을 선택해 주세요.</p></div>}
      </div>
    </section>
    {compare.length > 0 && <div className="compare-dock" role="region" aria-label="선택한 정책 비교"><span><strong>{compare.length}</strong>건 선택</span><div>{compare.map((id) => <button key={id} onClick={() => chooseComparison(id)} aria-label={`${POLICIES.find((p) => p.id === id)?.title} 비교 제외`}>{POLICIES.find((p) => p.id === id)?.title}<X size={14} /></button>)}</div><Button className="primary-action" disabled={compare.length !== 2} onClick={onCompare}>{compare.length === 2 ? "두 정책 비교" : "1건 더 선택하세요"}</Button><button className="icon-button" aria-label="비교 선택 모두 해제" onClick={() => setCompare([])}><X size={18} /></button></div>}
  </>;
}
