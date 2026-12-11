import test from 'node:test';
import assert from 'node:assert/strict';
import korea from '../src/data/korea-map.js';
import { POLICIES } from '../src/data/policies.js';
import { filterPolicies } from '../src/lib/policy.js';
import { MAP_REGIONS, mapRegion, archiveOverview, policySeries } from '../src/lib/visuals.js';

test('map preserves 17 reference shapes and maps them to the three actual filters', () => {
  assert.equal(korea.locations.length, 17);
  assert.equal(new Set(korea.locations.map(p => p.id)).size, 17);
  for (const p of korea.locations) {
    assert.ok(p.path.length > 100);
    assert.ok(MAP_REGIONS.includes(mapRegion(p.id)));
  }
  assert.equal(mapRegion('seoul'), '서울');
  assert.equal(mapRegion('incheon'), '경기·인천');
  assert.equal(mapRegion('gyeonggi'), '경기·인천');
  assert.equal(korea.locations.filter(p => mapRegion(p.id) === '비수도권').length, 14);
});
test('overview region counts agree with filters; national records are included, not added twice', () => {
  for (const filters of [{}, { year: '2026' }, { query: 'DSR' }, { category: '세금' }, { savedOnly: true }]) {
    const saved = ['2026-tax-proposal'];
    const overview = archiveOverview(POLICIES, filters, saved);
    for (const region of ['전체', ...MAP_REGIONS]) {
      assert.equal(overview.regions[region], filterPolicies(POLICIES, { ...filters, region, saved }).length);
    }
  }
});
test('year bars respect search and region, do not collapse when a year is selected, and exclude unknown effective dates', () => {
  for (const basis of ['announced', 'effective']) {
    const filters = { basis, region: '비수도권' };
    const a = archiveOverview(POLICIES, filters);
    const b = archiveOverview(POLICIES, { ...filters, year: '2024' });
    assert.deepEqual(a.counts, b.counts);
    assert.equal(Object.values(a.counts).reduce((sum, n) => sum + n, 0) + a.unknown, filterPolicies(POLICIES, filters).length);
  }
  assert.deepEqual(archiveOverview(POLICIES, { query: '없는검색결과' }).counts, {});
  assert.ok(archiveOverview(POLICIES, { basis: 'effective' }).unknown > 0);
});
test('topic timeline includes branches in announcement order without mutating policy data', () => {
  const original = POLICIES.map(p => p.id);
  assert.deepEqual(policySeries(POLICIES, 'supply').map(p => p.id), ['2025-supply', '2026-non-apartment', '2026-fast-supply']);
  for (const series of new Set(POLICIES.map(p => p.series))) {
    const dates = policySeries(POLICIES, series).map(p => p.announced);
    assert.deepEqual(dates, [...dates].sort());
  }
  assert.deepEqual(POLICIES.map(p => p.id), original);
});
