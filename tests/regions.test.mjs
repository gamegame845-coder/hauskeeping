import test from 'node:test';
import assert from 'node:assert/strict';
import { REGIONS, regionById, regionByName, regionForShape, matchesPolicyRegion } from '../src/data/geography.js';
import { REGIONAL_RESOURCES, NATIONAL_RESOURCES, RESOURCE_TYPES, REGIONAL_REVIEWED_AT, MERGER_SOURCE } from '../src/data/regions.js';
import korea from '../src/data/korea-map.js';
import { findRegions, resourcePeriod, resourcesOfType, filterResources } from '../src/lib/regions.js';
import { readRoute, routeSearch } from '../src/lib/navigation.js';
import { filterPolicies } from '../src/lib/policy.js';
import { POLICIES } from '../src/data/policies.js';

test('every current navigation area has local program coverage and a unique id', () => {
  assert.equal(REGIONS.length, 16);
  assert.equal(new Set(REGIONS.map(r => r.id)).size, REGIONS.length);
  for (const region of REGIONS) {
    assert.equal(regionById(region.id), region);
    assert.equal(regionByName(region.fullName), region);
    const local = REGIONAL_RESOURCES.filter(r => r.region === region.id);
    assert.ok(local.length >= 2, `${region.name}: local coverage`);
    assert.ok(local.some(r => r.type !== '상담·공고'), `${region.name}: not just portal links`);
  }
});

test('all 17 reference shapes belong to exactly one region, including the two merged shapes', () => {
  const shapes = REGIONS.flatMap(r => r.shapes);
  assert.equal(shapes.length, 17);
  assert.equal(new Set(shapes).size, 17);
  assert.deepEqual([...shapes].sort(), korea.locations.map(p => p.id).sort());
  for (const shape of korea.locations) assert.ok(regionForShape(shape.id));
  assert.equal(regionForShape('gwangju'), regionForShape('south-jeolla'));
  for (const alias of ['광주', '광주광역시', '전남', '전라남도']) assert.equal(regionByName(alias)?.id, 'jeonnam-gwangju');
  assert.equal(regionByName('인천')?.id, 'incheon');
  assert.notEqual(regionByName('인천'), regionByName('경기'));
  assert.equal(new URL(MERGER_SOURCE).hostname, 'www.law.go.kr');
});

test('resources carry specific scope, provenance and safe official source links', () => {
  const all = [...REGIONAL_RESOURCES, ...NATIONAL_RESOURCES];
  assert.equal(new Set(all.map(r => r.id)).size, all.length);
  const publicOperators = new Set(['www.gbhome.kr', 'www.cndc.kr', 'www.4242.or.kr', 'www.applyhome.co.kr', 'apply.lh.or.kr', 'xn--v69aylw70b3vla29io83afif.kr']);
  for (const resource of all) {
    for (const field of ['title', 'summary', 'agency', 'scope', 'target', 'verification']) assert.ok(resource[field]?.trim(), `${resource.id}: ${field}`);
    assert.ok(RESOURCE_TYPES.slice(1).includes(resource.type));
    assert.ok(resource.region === 'national' || regionById(resource.region));
    assert.equal(resource.reviewedAt, REGIONAL_REVIEWED_AT);
    const url = new URL(resource.url);
    assert.equal(url.protocol, 'https:');
    assert.ok(/(^|\.)go\.kr$/.test(url.hostname) || publicOperators.has(url.hostname), resource.url);
    if (resource.period) {
      const { start, end } = resource.period;
      for (const date of [start, end]) assert.equal(new Date(date).toISOString().slice(0, 10), date);
      assert.ok(start <= end);
    }
  }
});

test('municipal programs and historical coverage are not relabeled province-wide', () => {
  const byId = id => REGIONAL_RESOURCES.find(r => r.id === id);
  assert.equal(byId('chungbuk-chungju').scope, '충주시');
  assert.equal(byId('gyeongnam-changwon').scope, '창원시');
  assert.equal(byId('jeonnam-hwasun').scope, '화순군');
  assert.match(byId('jeonnam-home').scope, /종전 전남/);
  assert.match(byId('gwangju-portal').scope, /종전 광주/);
  assert.match(byId('gangwon-interest').verification, /첨부 확인 필요/);
  assert.match(NATIONAL_RESOURCES.find(r => r.id === 'national-fund').verification, /본문 미확인/);
});

test('region search handles city names, former province names and combined program terms', () => {
  assert.equal(findRegions('', REGIONAL_RESOURCES).length, REGIONS.length);
  assert.deepEqual(findRegions('충주시', REGIONAL_RESOURCES).map(r => r.id), ['chungbuk']);
  assert.deepEqual(findRegions('창원', REGIONAL_RESOURCES).map(r => r.id), ['gyeongnam']);
  assert.deepEqual(findRegions('광주', REGIONAL_RESOURCES).map(r => r.id), ['jeonnam-gwangju']);
  assert.deepEqual(findRegions('전라북도', REGIONAL_RESOURCES).map(r => r.id), ['jeonbuk']);
  assert.deepEqual(findRegions('서울시', REGIONAL_RESOURCES).map(r => r.id), ['seoul']);
  assert.deepEqual(findRegions('제주도', REGIONAL_RESOURCES).map(r => r.id), ['jeju']);
  assert.deepEqual(findRegions('인천 이자지원', REGIONAL_RESOURCES).map(r => r.id), ['incheon']);
  assert.deepEqual(findRegions('존재하지않는검색어', REGIONAL_RESOURCES), []);
});

test('known periods are classified at both boundaries without asserting live acceptance', () => {
  const item = { period: { start: '2026-02-19', end: '2026-11-30' } };
  assert.equal(resourcePeriod(item, '2026-02-18').state, 'upcoming');
  for (const day of ['2026-02-19', '2026-10-03', '2026-11-30']) {
    const result = resourcePeriod(item, day);
    assert.equal(result.state, 'scheduled');
    assert.match(result.label, /공고상/);
    assert.doesNotMatch(result.label, /접수 중|신청 가능/);
  }
  assert.equal(resourcePeriod(item, '2026-12-01').state, 'closed');
  for (const id of ['incheon-purchase', 'daegu-young', 'gyeongnam-changwon']) {
    assert.equal(resourcePeriod(REGIONAL_RESOURCES.find(r => r.id === id), '2026-10-03').state, 'closed');
  }
});

test('unknown deadlines stay unknown; portal/tool rows do not invent recruitment windows', () => {
  assert.equal(resourcePeriod({ type: '전월세', region: 'seoul' }, '2026-10-03').state, 'unknown');
  assert.match(resourcePeriod({ type: '전월세', region: 'seoul' }, '2026-10-03').label, /공고 확인/);
  assert.equal(resourcePeriod({ type: '상담·공고' }, '2026-10-03').label, null);
  assert.equal(resourcePeriod({ region: 'national' }, '2026-10-03').label, null);
  assert.equal(resourcePeriod({ periodNote: '추가 공고 확인' }, '2026-10-03').label, '추가 공고 확인');
});

test('category filters are independent for local/national lists without mutating resources', () => {
  const ids = REGIONAL_RESOURCES.map(r => r.id);
  for (const type of RESOURCE_TYPES.slice(1)) {
    assert.ok(resourcesOfType(REGIONAL_RESOURCES, type).every(r => r.type === type));
    assert.ok(resourcesOfType(NATIONAL_RESOURCES, type).length > 0);
  }
  assert.equal(resourcesOfType(REGIONAL_RESOURCES, '전체'), REGIONAL_RESOURCES);
  assert.deepEqual(REGIONAL_RESOURCES.map(r => r.id), ids);
});

test('resource search filters actual rows and combines terms within a single source', () => {
  const seoul = REGIONAL_RESOURCES.filter(r => r.region === 'seoul');
  assert.ok(filterResources(seoul, { query: '청년' }).some(r => r.id === 'seoul-young'));
  assert.ok(!filterResources(seoul, { query: '청년' }).some(r => r.id === 'seoul-newlywed'));
  assert.deepEqual(filterResources(seoul, { query: '신혼', type: '매수·대출' }), []);
  assert.ok(filterResources(seoul, { query: '서울 청년 이자지원' }).some(r => r.id === 'seoul-young'));
  assert.deepEqual(filterResources(seoul, { query: '존재하지않는검색어' }), []);
  assert.ok(filterResources(NATIONAL_RESOURCES, { query: '신생아', regionId: 'seoul' }).length);
  assert.equal(findRegions('신생아 특례', [...REGIONAL_RESOURCES, ...NATIONAL_RESOURCES]).length, REGIONS.length);
  const separate = [{ region: 'seoul', title: 'a', scope: '서울' }, { region: 'seoul', title: 'b', scope: '서울' }];
  assert.deepEqual(findRegions('a b', separate), []);
});

test('specific policy filters include national/legacy scopes but exclude unrelated provinces', () => {
  const policies = [
    { regions: ['전국'] }, { regions: ['경기·인천'] }, { regions: ['인천'] },
    { regions: ['경기'] }, { regions: ['서울'] }, { regions: ['비수도권'] }, { regions: ['광주'] },
  ];
  assert.deepEqual(policies.map(p => matchesPolicyRegion(p, '인천')), [true, true, true, false, false, false, false]);
  assert.deepEqual(policies.map(p => matchesPolicyRegion(p, '전남·광주')), [true, false, false, false, false, true, true]);
  assert.equal(matchesPolicyRegion({ regions: ['경기'] }, '경기·인천'), true);
  assert.equal(matchesPolicyRegion({ regions: ['제주'] }, '비수도권'), true);
  for (const region of REGIONS) {
    const found = filterPolicies(POLICIES, { region: region.name });
    assert.ok(found.length > 0);
    assert.equal(new Set(found.map(p => p.id)).size, found.length);
    assert.ok(POLICIES.filter(p => p.regions.includes('전국')).every(p => found.includes(p)));
  }
});

test('region deep links round-trip, aliases normalize and invalid parameters have safe defaults', () => {
  for (const region of REGIONS) {
    assert.equal(readRoute(routeSearch('region', region.id)).regionId, region.id);
    assert.equal(readRoute(routeSearch('archive', region.name, true)).archiveRegion, region.name);
  }
  for (const group of ['경기·인천', '비수도권']) assert.equal(readRoute(routeSearch('archive', group, true)).archiveRegion, group);
  assert.equal(readRoute('?view=region&region=광주').regionId, 'jeonnam-gwangju');
  assert.equal(readRoute('?view=region&region=전라북도').regionId, 'jeonbuk');
  assert.equal(readRoute('?view=invalid&region=invalid').view, 'archive');
  assert.equal(readRoute('?region=invalid').archiveRegion, '전체');
  assert.equal(readRoute('?view=region&region=invalid').regionId, 'seoul');
  assert.equal(routeSearch('plan', 'incheon'), '?view=plan');
  assert.equal(routeSearch('archive', '전체', true), '');
  assert.equal(readRoute('?policy=2025-price-cap').policy, '2025-price-cap');
});
