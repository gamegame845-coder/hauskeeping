// Units: 만원. This model uses USER-CHOSEN assumptions, not an eligibility engine.
export const DEFAULT_PLAN = { price: 65000, cash: 23000, reserve: 3000, income: 7200, debt: 30, rate: 4.1, stress: 1.5, years: 30, ltv: 70, dsr: 40, cap: 60000 };
export const LIMITS = { price: [1, 1000000], cash: [0, 1000000], reserve: [0, 1000000], income: [0, 1000000], debt: [0, 100000], rate: [0, 30], stress: [0, 10], years: [1, 50], ltv: [0, 100], dsr: [0, 100], cap: [0, 1000000] };
export function parsePlanNumber(raw) {
  const text = String(raw).trim();
  // Accept decimal amounts and correctly grouped thousands, not JS numeric literals.
  if (!/^(?:\d+|[1-9]\d{0,2}(?:,\d{3})+)(?:\.\d{1,3})?$/.test(text)) return null;
  const value = Number(text.replaceAll(",", ""));
  return Number.isFinite(value) ? value : null;
}
export function resolvePlanDrafts(plan, drafts) {
  const next = { ...plan }, errors = {};
  for (const [key, raw] of Object.entries(drafts)) {
    if (!LIMITS[key]) continue;
    const value = parsePlanNumber(raw), [min, max] = LIMITS[key];
    if (value === null) errors[key] = "숫자를 입력해 주세요. 소수는 셋째 자리까지 가능합니다.";
    else if (value < min || value > max || (key === "years" && !Number.isInteger(value))) errors[key] = `${min.toLocaleString("ko-KR")}~${max.toLocaleString("ko-KR")} 사이${key === "years" ? "의 정수" : "의 숫자"}를 입력해 주세요.`;
    else next[key] = value;
  }
  if (next.reserve > next.cash) {
    const key = "cash" in drafts && !("reserve" in drafts) ? "cash" : "reserve";
    if (!errors[key]) errors[key] = key === "cash" ? "남겨둘 자금보다 적습니다." : "남겨둘 자금은 보유 자금을 넘을 수 없습니다.";
  }
  return { plan: Object.keys(errors).length ? plan : next, errors };
}
export function validPlan(plan) {
  return plan && Object.entries(LIMITS).every(([key, [min, max]]) => typeof plan[key] === "number" && Number.isFinite(plan[key]) && plan[key] >= min && plan[key] <= max) && Number.isInteger(plan.years) && plan.reserve <= plan.cash;
}
export function payment(principal, rate, years) {
  const months = years * 12, r = rate / 1200;
  if (principal <= 0) return 0;
  return r === 0 ? principal / months : principal * r / -Math.expm1(-months * Math.log1p(r));
}
export function principalForPayment(monthly, rate, years) {
  const r = rate / 1200, months = years * 12;
  return r === 0 ? monthly * months : monthly * -Math.expm1(-months * Math.log1p(r)) / r;
}
export function calculatePlan(plan) {
  if (!validPlan(plan)) throw new RangeError("계산 조건이 유효하지 않습니다.");
  const availableCash = Math.max(0, plan.cash - plan.reserve);
  const usedCash = Math.min(plan.price, availableCash), surplus = availableCash - usedCash;
  const needed = Math.max(0, plan.price - availableCash);
  const monthlyCapacity = Math.max(0, plan.income * plan.dsr / 100 / 12 - plan.debt);
  const dsrLimit = principalForPayment(monthlyCapacity, plan.rate + plan.stress, plan.years);
  const ltvLimit = plan.price * plan.ltv / 100;
  const loan = Math.max(0, Math.min(needed, dsrLimit, ltvLimit, plan.cap));
  const monthly = payment(loan, plan.rate, plan.years);
  return { availableCash, usedCash, surplus, needed, monthlyCapacity, dsrLimit, ltvLimit, loan, monthly, totalInterest: Math.max(0, monthly * plan.years * 12 - loan), gap: Math.max(0, needed - loan), funded: Math.min(plan.price, availableCash + loan) };
}
export function scheduleByYear(principal, rate, years) {
  let balance = principal;
  const monthly = payment(principal, rate, years), result = [];
  for (let year = 1; year <= years; year++) {
    let interest = 0, repaid = 0;
    for (let month = 0; month < 12; month++) {
      const due = balance * rate / 1200;
      const paid = Math.min(balance, Math.max(0, monthly - due));
      interest += due; repaid += paid; balance = Math.max(0, balance - paid);
    }
    result.push({ year, interest, repaid, balance: balance < 0.00001 ? 0 : balance });
  }
  return result;
}
export const money = (n) => n > 0 && n < 1 ? `${Math.round(n * 10000).toLocaleString("ko-KR")}원` : `${Math.round(n).toLocaleString("ko-KR")}만원`;
export function compactMoney(n) {
  if (n > 0 && n < 1) return money(n);
  const rounded = Math.round(n), eok = Math.floor(rounded / 10000), rest = rounded % 10000;
  return eok ? `${eok}억${rest ? ` ${rest.toLocaleString("ko-KR")}만원` : "원"}` : money(rounded);
}
