import test from 'node:test';
import assert from 'node:assert/strict';
import { BASE_FILTERS, readRoute, serializeRoute } from '../src/lib/navigation.js';

test('archive filters and selected policy survive a URL round trip', () => {
  const filters = { ...BASE_FILTERS, query: '스트레스 DSR', year: '2025', category: '대출 규제', region: '인천', savedOnly: true, sort: 'asc', basis: 'effective' };
  const route = readRoute(serializeRoute({ view: 'archive', filters, policy: '2025-stress-floor' }));
  assert.deepEqual(route.filters, filters);
  assert.equal(route.policy, '2025-stress-floor');
});

test('regional search/category links normalize aliases and omit checklist data', () => {
  const search = serializeRoute({ view: 'region', regionalState: { regionId: '광주', type: '전월세', query: '신혼', checks: { private: ['not-for-url'] } } });
  const route = readRoute(search);
  assert.equal(route.regionId, 'jeonnam-gwangju');
  assert.equal(route.regionalType, '전월세');
  assert.equal(route.regionalQuery, '신혼');
  assert.ok(!search.includes('checks') && !search.includes('private'));
});

test('unsupported route values fall back and oversized queries are bounded', () => {
  const route = readRoute(`?policy=missing&year=3000&category=missing&sort=bad&basis=bad&type=bad&q=${'a'.repeat(500)}`);
  assert.equal(route.policy, '2026-fast-supply');
  assert.equal(route.filters.year, 'all');
  assert.equal(route.filters.category, '전체');
  assert.equal(route.filters.sort, 'desc');
  assert.equal(route.filters.basis, 'announced');
  assert.equal(route.regionalType, '전체');
  assert.equal(route.filters.query.length, 120);
});

test('calculator route never includes financial inputs or archive filters', () => {
  assert.equal(serializeRoute({ view: 'plan', plan: { price: 43210, income: 5432 }, filters: { ...BASE_FILTERS, query: 'DSR' }, policy: '2025-price-cap', regionalState: { regionId: 'seoul', query: '신혼' } }), '?view=plan');
});

test('a deep link does not seed another page with the active page search', () => {
  const archive = readRoute('?q=스트레스&type=전월세');
  assert.equal(archive.filters.query, '스트레스');
  assert.equal(archive.regionalQuery, '');
  assert.equal(archive.regionalType, '전체');
  const regional = readRoute('?view=region&region=busan&q=청년&type=전월세&year=2025');
  assert.equal(regional.regionalQuery, '청년');
  assert.deepEqual(regional.filters, BASE_FILTERS);
});
