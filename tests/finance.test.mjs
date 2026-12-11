import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_PLAN, validPlan, payment, principalForPayment, calculatePlan, scheduleByYear, parsePlanNumber, resolvePlanDrafts, money, compactMoney } from '../src/lib/finance.js';

test('amount parsing accepts decimal/grouped numbers but rejects numeric literals and malformed separators', () => {
  for (const [raw, expected] of [['65,000', 65000], [' 4.125 ', 4.125], ['0', 0], ['65000.5', 65000.5]]) assert.equal(parsePlanNumber(raw), expected);
  for (const raw of ['', ' ', '0x100', '0b10', '1e4', 'Infinity', '-1', '+1', '1,2,3', '12,34', '1.2345', '1.2.3', '1,000만원']) assert.equal(parsePlanNumber(raw), null, raw);
});

test('saving drafts validates coupled fields atomically without dropping invalid input', () => {
  const valid = resolvePlanDrafts(DEFAULT_PLAN, { cash: '2,000', reserve: '1,000', years: '35' });
  assert.deepEqual(valid.errors, {});
  assert.equal(valid.plan.cash, 2000);
  assert.equal(valid.plan.reserve, 1000);
  assert.equal(valid.plan.years, 35);
  assert.ok(validPlan(valid.plan));
  for (const drafts of [{ price: '0x100' }, { cash: '1,000' }, { reserve: '90,000' }, { years: '35.5' }, { rate: '31' }]) {
    const invalid = resolvePlanDrafts(DEFAULT_PLAN, drafts);
    assert.ok(Object.keys(invalid.errors).length);
    assert.equal(invalid.plan, DEFAULT_PLAN);
  }
});

test('funding geometry and surplus reconcile to target without overstating invested cash', () => {
  for (const patch of [{}, { cash: 90000 }, { price: 1, cash: 0, reserve: 0 }, { cash: 3000 }]) {
    const plan = { ...DEFAULT_PLAN, ...patch }, result = calculatePlan(plan);
    assert.ok(Math.abs(result.usedCash + result.loan + result.gap - plan.price) < 1e-8);
    assert.ok(Math.abs(result.usedCash + result.surplus - result.availableCash) < 1e-8);
  }
  const surplus = calculatePlan({ ...DEFAULT_PLAN, cash: 90000 });
  assert.equal(surplus.usedCash, 65000);
  assert.equal(surplus.surplus, 22000);
  assert.equal(surplus.loan, 0);
});

test('small nonzero funding amounts are not displayed as zero 만원', () => {
  assert.equal(money(0.4), '4,000원');
  assert.equal(compactMoney(0.001), '10원');
  assert.equal(compactMoney(65000), '6억 5,000만원');
  assert.equal(money(0), '0만원');
});

test('annuity payment matches known result and inverse', () => {
  assert.ok(Math.abs(payment(10000, 4, 30) - 47.7415295465) < 1e-8);
  for (const rate of [0, .001, 4.1, 30]) for (const years of [1, 10, 30, 50]) {
    assert.ok(Math.abs(principalForPayment(payment(65000, rate, years), rate, years) - 65000) < 1e-7);
  }
});
test('rejects corrupt, missing, infinite, negative and inconsistent inputs', () => {
  for (const patch of [{ price: 0 }, { income: -1 }, { rate: NaN }, { cash: Infinity }, { years: 1.5 }, { reserve: 24000 }, { ltv: 101 }, { debt: '30' }]) {
    assert.equal(validPlan({ ...DEFAULT_PLAN, ...patch }), false);
    assert.throws(() => calculatePlan({ ...DEFAULT_PLAN, ...patch }), RangeError);
  }
  assert.equal(Boolean(validPlan(null)), false);
  assert.equal(validPlan({}), false);
});
test('loan respects all assumptions and never exceeds required funds', () => {
  for (const patch of [{}, { income: 0 }, { debt: 10000 }, { cap: 1000 }, { ltv: 0 }, { cash: 90000 }, { rate: 0, stress: 0 }]) {
    const plan = { ...DEFAULT_PLAN, ...patch }, r = calculatePlan(plan);
    assert.ok(Object.values(r).every(Number.isFinite));
    assert.ok(r.loan <= Math.min(r.needed, r.ltvLimit, r.dsrLimit, plan.cap));
    assert.ok(r.loan >= 0 && r.gap >= 0);
    assert.ok(Math.abs(r.gap + r.loan - r.needed) < 1e-8);
  }
  assert.equal(calculatePlan({ ...DEFAULT_PLAN, income: 0 }).loan, 0);
  assert.equal(calculatePlan({ ...DEFAULT_PLAN, cash: 90000 }).loan, 0);
});
test('higher stress cannot increase limit and is not charged as actual interest', () => {
  const base = calculatePlan({ ...DEFAULT_PLAN, stress: 0 });
  const stressed = calculatePlan(DEFAULT_PLAN);
  assert.ok(stressed.dsrLimit < base.dsrLimit);
  assert.equal(stressed.monthly, payment(stressed.loan, DEFAULT_PLAN.rate, DEFAULT_PLAN.years));
});
test('annual schedule reconciles principal and total interest including zero rates', () => {
  for (const [principal, rate, years] of [[30000, 4.1, 30], [30000, 0, 10], [0, 4, 30], [10000, 30, 50]]) {
    const rows = scheduleByYear(principal, rate, years);
    assert.equal(rows.length, years);
    assert.equal(rows.at(-1).balance, 0);
    assert.ok(Math.abs(rows.reduce((s, r) => s + r.repaid, 0) - principal) < 1e-4);
    assert.ok(Math.abs(rows.reduce((s, r) => s + r.interest, 0) - (payment(principal, rate, years) * years * 12 - principal)) < 1e-4);
  }
});
