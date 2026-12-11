import test from 'node:test';
import assert from 'node:assert/strict';
import { POLICIES, CATEGORIES, REVIEWED_AT } from '../src/data/policies.js';
import { filterPolicies, yearCounts, toCsv } from '../src/lib/policy.js';

test('policy records have unique ids, valid dates, official sources and explicit caveats', () => {
  const ids = new Set(POLICIES.map(p => p.id));
  assert.equal(ids.size, POLICIES.length);
  for (const p of POLICIES) {
    for (const key of ['title', 'summary', 'scope', 'stage', 'effectiveNote', 'audience', 'caution', 'reviewedAt']) assert.ok(p[key], `${p.id}: ${key}`);
    assert.ok(CATEGORIES.includes(p.category));
    for (const date of [p.announced, p.effective, p.reviewedAt].filter(Boolean)) {
      assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
      assert.equal(new Date(date).toISOString().slice(0, 10), date);
    }
    assert.ok(p.announced <= REVIEWED_AT);
    assert.ok(p.sources.length && p.changes.length && p.regions.length);
    for (const source of p.sources) {
      assert.match(new URL(source.url).hostname, /(^|\.)go\.kr$/);
      assert.ok(source.agency && source.title && source.verification);
    }
    for (const c of p.changes) assert.ok(c.label && c.before && c.after);
    if (p.stage.includes('미확정')) assert.equal(p.effective, null);
    let previous = p, seen = new Set([p.id]);
    while (previous.previousId) {
      assert.ok(ids.has(previous.previousId));
      assert.ok(!seen.has(previous.previousId), 'history must not cycle');
      const next = POLICIES.find(x => x.id === previous.previousId);
      assert.ok(next.announced <= previous.announced);
      seen.add(next.id); previous = next;
    }
  }
});
test('search combines terms, categories, years, region and saved filters', () => {
  const found = filterPolicies(POLICIES, { query: '스트레스 DSR', category: '대출 규제' });
  assert.ok(found.length >= 4);
  assert.ok(found.every(p => p.category === '대출 규제'));
  assert.equal(filterPolicies(POLICIES, { query: '존재하지않는검색어' }).length, 0);
  assert.equal(filterPolicies(POLICIES, { savedOnly: true }).length, 0);
  assert.equal(filterPolicies(POLICIES, { savedOnly: true, saved: [POLICIES[0].id] }).length, 1);
  assert.ok(filterPolicies(POLICIES, { year: '2024' }).every(p => p.announced.startsWith('2024')));
  assert.ok(filterPolicies(POLICIES, { region: '비수도권' }).every(p => p.regions.some(r => ['전국', '비수도권'].includes(r))));
});
test('announcement and effective-year grouping are independent and unknown dates sort last', () => {
  const newborn = POLICIES.find(p => p.id === '2023-newborn-launch');
  assert.ok(newborn);
  assert.ok(filterPolicies(POLICIES, { year: '2024', basis: 'effective' }).includes(newborn));
  assert.ok(!filterPolicies(POLICIES, { year: '2024' }).includes(newborn));
  assert.equal(Object.values(yearCounts(POLICIES)).reduce((a,b)=>a+b,0), POLICIES.length);
  for (const sort of ['asc', 'desc']) {
    const records = filterPolicies(POLICIES, { basis: 'effective', sort });
    const firstUnknown = records.findIndex(p => !p.effective);
    assert.ok(records.slice(firstUnknown).every(p => !p.effective));
  }
});
test('CSV contains provenance, BOM, and escaped quotes', () => {
  const csv = toCsv([{ ...POLICIES[0], title: '정책 "테스트", 기록' }]);
  assert.ok(csv.startsWith('\uFEFF'));
  assert.ok(csv.includes('"정책 ""테스트"", 기록"'));
  assert.ok(csv.includes(POLICIES[0].sources[0].url));
});

test('October lending changes and first-half regional extension have explicit dates and provenance', () => {
  const byId = id => POLICIES.find(p => p.id === id);
  assert.equal(byId('2025-stress-floor').effective, '2025-10-16');
  assert.equal(byId('2025-lease-dsr').effective, '2025-10-29');
  assert.equal(byId('2026-stress-first-half').announced, '2025-12-10');
  assert.equal(byId('2026-stress-first-half').effective, '2026-01-01');
  assert.equal(byId('2026-stress-extension').previousId, '2026-stress-first-half');
  assert.equal(byId('2025-price-cap').effective, '2025-10-16');
  assert.equal(byId('2017-ltv').reviewedAt, '2026-09-27', 'old sources must not look newly rechecked');
  assert.equal(byId('2025-stress-floor').reviewedAt, '2026-10-05');
  assert.ok(byId('2025-stress-floor').sources.some(s => s.url.endsWith('/85518')));
});
