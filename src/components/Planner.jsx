import { useMemo } from "react";
import { ArrowCounterClockwise, FloppyDisk } from "@phosphor-icons/react";
import { Button } from "./ui/button";
import { calculatePlan, compactMoney, DEFAULT_PLAN, money, scheduleByYear, validPlan, parsePlanNumber, resolvePlanDrafts } from "../lib/finance";

const fieldNames = { price: "구입할 집값", cash: "보유 자금", reserve: "남겨둘 자금·부대비용", income: "연 소득", debt: "기존 대출 월 원리금", rate: "실제 대출금리 가정", stress: "심사 가산금리 가정", ltv: "LTV 가정", dsr: "DSR 가정", cap: "별도 대출상한 가정" };
export function Planner({ plan, setPlan, state, setState, notify, onPolicy }) {
  const { drafts, errors, savedAt } = state;
  const updateState = (key, value) => setState((old) => ({ ...old, [key]: typeof value === "function" ? value(old[key]) : value }));
  const setDrafts = (value) => updateState("drafts", value), setErrors = (value) => updateState("errors", value), setSavedAt = (value) => updateState("savedAt", value);
  const result = useMemo(() => calculatePlan(plan), [plan]);
  const hasGap = Math.round(result.gap * 10000) > 0;
  const schedule = useMemo(() => scheduleByYear(result.loan, plan.rate, plan.years), [result.loan, plan.rate, plan.years]);
  const change = (key, value) => { setPlan((p) => ({ ...p, [key]: value })); setSavedAt(""); };
  const commit = (key) => {
    if (!(key in drafts)) return;
    const resolved = resolvePlanDrafts(plan, { [key]: drafts[key] }), error = resolved.errors[key];
    if (error) { setErrors((old) => ({ ...old, [key]: error })); return; }
    change(key, resolved.plan[key]); setDrafts((old) => { const next = { ...old }; delete next[key]; return next; }); setErrors((old) => { const next = { ...old }; delete next[key]; return next; });
  };
  const cancel = (key) => { setDrafts((old) => { const next = { ...old }; delete next[key]; return next; }); setErrors((old) => { const next = { ...old }; delete next[key]; return next; }); };
  const field = (key) => {
    const percent = ["rate", "stress", "ltv", "dsr"].includes(key);
    const hintValue = key in drafts ? parsePlanNumber(drafts[key]) : plan[key];
    return <label className="plan-field" key={key} htmlFor={`plan-${key}`}><span>{fieldNames[key]}</span><div className={`number-field ${errors[key] ? "has-error" : ""}`}><input id={`plan-${key}`} aria-label={fieldNames[key]} inputMode="decimal" value={drafts[key] ?? plan[key].toLocaleString("ko-KR", { maximumFractionDigits: 3 })} onChange={(e) => { setDrafts((old) => ({ ...old, [key]: e.target.value })); setErrors((old) => ({ ...old, [key]: "" })); setSavedAt(""); }} onBlur={() => commit(key)} onKeyDown={(e) => { if (e.nativeEvent.isComposing) return; if (e.key === "Enter") { e.preventDefault(); commit(key); } if (e.key === "Escape") { e.preventDefault(); cancel(key); } }} aria-invalid={Boolean(errors[key])} aria-describedby={`unit-${key} hint-${key}`} /><span id={`unit-${key}`}>{percent ? key === "stress" ? "%p" : "%" : "만원"}</span></div><small id={`hint-${key}`} className={errors[key] ? "error-text" : ""}>{errors[key] || (percent ? key === "stress" ? "심사용 · 실제 이자에 미반영" : "" : hintValue !== null ? compactMoney(hintValue) : "")}</small></label>;
  };
  const save = () => {
    const resolved = resolvePlanDrafts(plan, drafts);
    if (Object.keys(resolved.errors).length) { setErrors(resolved.errors); document.getElementById(`plan-${Object.keys(resolved.errors)[0]}`)?.focus(); notify("입력값을 확인한 뒤 저장해 주세요."); return; }
    if (!validPlan(resolved.plan)) return;
    setPlan(resolved.plan); setDrafts({}); setErrors({});
    try { localStorage.setItem("house-direction-plan-v2", JSON.stringify(resolved.plan)); setSavedAt("이 브라우저에 저장됨"); notify("이 브라우저에 저장했습니다."); }
    catch { notify("저장할 수 없습니다. 현재 계산은 유지됩니다."); }
  };
  return <>
    <section className="page-intro"><h1>자금 계산</h1></section>
    <div className="planner-layout"><section className="planner-form" aria-labelledby="plan-title"><div className="section-topline"><h2 id="plan-title">자금·소득</h2><button className="text-button" onClick={() => { setPlan({ ...DEFAULT_PLAN }); setDrafts({}); setErrors({}); setSavedAt(""); notify("예시로 초기화했습니다. 저장한 조건은 유지됩니다."); }}><ArrowCounterClockwise size={16} />예시로 초기화</button></div><p className="section-description">예시·저장값을 내 조건에 맞게 수정하세요.</p>
      <div className="plan-fields">{["price", "cash", "reserve", "income", "debt", "rate"].map(field)}</div>
      <fieldset className="term-options"><legend>상환 기간 <span>원리금균등상환</span></legend><div>{[10, 20, 30, 40].map((years) => <label key={years}><input type="radio" name="years" value={years} checked={plan.years === years} onChange={() => change("years", years)} /><span>{years}년</span></label>)}</div><label className="custom-term">다른 기간<select aria-label="상환 기간 직접 선택" value={plan.years} onChange={(e) => change("years", Number(e.target.value))}>{Array.from({ length: 50 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}년</option>)}</select></label><p className="note">지역·상품에 따라 선택한 만기가 불가능할 수 있습니다.</p></fieldset>
      <details className="assumptions" open><summary>대출 조건</summary><p>금융기관에서 확인한 비율과 한도를 입력하세요.</p><div className="plan-fields">{["ltv", "dsr", "stress", "cap"].map(field)}</div></details>
      <Button className="primary-action save-plan" onClick={save}><FloppyDisk size={18} />{savedAt || "조건 저장"}</Button><button className="text-button clear-plan" onClick={() => { try { localStorage.removeItem("house-direction-plan-v2"); setSavedAt(""); notify("저장값을 삭제했습니다. 현재 입력은 유지됩니다."); } catch { notify("저장된 조건을 삭제하지 못했습니다."); } }}>저장값 삭제</button>
    </section>
    <aside className="plan-result" aria-label="입력 가정에 따른 계산 결과"><div className="result-heading"><span>예상 결과</span><strong>목표 {compactMoney(plan.price)}</strong></div><h2>{hasGap ? "추가로 필요한 자금" : "자금 부족분"}</h2><div className={`hero-amount ${!hasGap ? "is-funded" : ""}`} aria-live="polite"><span key={result.gap} className="animated-value">{hasGap ? compactMoney(result.gap) : "부족분 0원"}</span></div><p className="result-qualification">입력 조건에 따른 참고값이며 대출 승인을 보장하지 않습니다.</p>
      {Object.keys(drafts).length > 0 && <p className="pending-calculation" role="status">{Object.values(errors).some(Boolean) ? "입력 오류 · 결과는 이전에 반영한 조건 기준" : "입력 중 · Enter 또는 입력창 밖을 눌러 반영"}</p>}
      <div className="funding-bar" role="img" aria-label={`구입에 쓰는 내 자금 ${money(result.usedCash)}, 예상 대출 ${money(result.loan)}, 부족분 ${money(result.gap)}`}><span className="funding-cash" style={{ width: `${result.usedCash / plan.price * 100}%` }} /><span className="funding-loan" style={{ width: `${result.loan / plan.price * 100}%` }} /><span className="funding-gap" style={{ width: `${result.gap / plan.price * 100}%` }} /></div>
      <dl className="funding-legend"><div><dt><i className="cash-dot" />구입에 쓰는 내 자금</dt><dd>{compactMoney(result.usedCash)}</dd></div><div><dt><i className="loan-dot" />예상 대출금</dt><dd>{compactMoney(result.loan)}</dd></div><div><dt><i className="gap-dot" />부족분</dt><dd>{compactMoney(result.gap)}</dd></div></dl>
      {result.surplus > 0 && <p className="surplus-note">구입 후 남는 자금 {compactMoney(result.surplus)} · 남겨둘 자금 {compactMoney(plan.reserve)} 별도</p>}
      <div className="monthly-payment"><span>예상 월 상환액</span><strong>{result.monthly.toLocaleString("ko-KR", { maximumFractionDigits: 1 })}<small>만원</small></strong><p>금리 {plan.rate}% 가정 · 기존 대출 {money(plan.debt)} 별도</p></div>
      <dl className="loan-limits"><div><dt>LTV {plan.ltv}% 가정</dt><dd>{money(result.ltvLimit)}</dd></div><div><dt>DSR {plan.dsr}% 가정</dt><dd>{money(result.dsrLimit)}</dd></div><div><dt>별도 대출상한</dt><dd>{money(plan.cap)}</dd></div><div><dt>총 예상 이자</dt><dd>{money(result.totalInterest)}</dd></div></dl>
      <details className="schedule"><summary>연도별 상환표</summary><div className="schedule-scroll" tabIndex={0} aria-label="연도별 상환표 스크롤"><table><caption>동일 금리 유지 가정 / 단위 만원 · 표시값 반올림</caption><thead><tr><th scope="col">연차</th><th scope="col">원금</th><th scope="col">이자</th><th scope="col">잔액</th></tr></thead><tbody>{schedule.map((row) => <tr key={row.year}><th scope="row">{row.year}년</th><td>{Math.round(row.repaid).toLocaleString()}</td><td>{Math.round(row.interest).toLocaleString()}</td><td>{Math.round(row.balance).toLocaleString()}</td></tr>)}</tbody></table></div></details>
      <details className="context-details"><summary>계산에 포함되지 않는 항목</summary><p>취득세·중개보수·이사비는 ‘남겨둘 자금’에 반영하세요. 신용·주택 수·규제지역·담보평가·정책상품 요건은 심사하지 않습니다. 과거 정책을 선택해도 계산 조건은 바뀌지 않습니다.</p></details>
      <button className="text-button" onClick={onPolicy}>대출 정책 보기</button>
    </aside></div>
  </>;
}
