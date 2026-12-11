# UX Contract — 정책 아카이브와 자금 계획

Updated 2026-09-27. This contract supersedes the earlier illustrative-budget prototype.

## Audience and outcome

첫 집을 준비하는 사람이 정책의 변경 전후와 발표·시행 시점을 구분하고, 공식 원문을 확인하며, 자신의 입력 가정으로 자금 부족분을 계산한다.

## Product structure

- 정책 아카이브: 연도 레일 → 시간순 목록 → 선택 정책 상세. 검색·분야·지역·저장 필터, 발표/시행 연도 전환, 이전/후속 기록 연결, 두 정책 비교, CSV 내보내기.
- 내 자금 계획: 명시적인 만원 입력, 실제 금리와 심사 가산 가정 분리, 자기자금/대출/부족분 도표, 월 상환액과 연도별 상환표.
- 지역별 확인: 서울, 경기·인천, 비수도권의 확인 사항과 공식 공고 링크, 지역별 체크리스트. 추천 점수나 매물 가격을 만들지 않는다.

## Design authority

`src/interface.css` owns the active product styling; `src/styles.css` is preserved and inactive. Keep the existing local Plus Jakarta Sans/Noto Sans KR families, near-black text, restrained blue, light neutral canvas and quiet separators. shadcn Button/Tabs are selectively retained with site-specific styling, not restyled wholesale from a preset.

No decorative gradient, fake personalization, artificial skeleton delay or ornamental parallax. Motion is limited to state opacity/transitions and respects reduced-motion. Desktop uses list/detail adjacency, tablet/mobile stack in DOM reading order; selecting a mobile record focuses and scrolls to its detail.

## Behavior invariants

| Capability | Invariant |
| --- | --- |
| Filtering | Counts and displayed rows match the same search/category/region/bookmark/date basis. Empty results offer reset, not fabricated matches. |
| Dates | Announcement/record date and confirmed implementation date remain separate. Unknown effective dates are never inferred; proposals are not represented as enacted. List dates follow the chosen basis. |
| History | Previous/next links represent collected related events, not proof of complete amendment history. |
| Comparison | At most two selected records; explain that different dates/scopes are not equivalent cases. |
| Sources | Every record includes official URLs, verification level, review date and caution. The coverage dialog discloses omissions and manual review. |
| Finance | A deterministic annuity assumption model; not eligibility, approval, live interest or a personal recommendation. Historical policy selection never modifies assumptions. |
| Input | Enter/blur commits valid draft; invalid draft stays with explanation; Escape restores committed value. Pending drafts are flagged beside the prior result. |
| Persistence | Bookmarks local; finance only on explicit save. Corrupt/unavailable storage falls back safely. Clear removes only the corresponding saved conditions, preserving current inputs. |
| Dialog | Background inert/scroll locked, keyboard trapped, Escape closes, launcher focus restored after inert removal. |
| Privacy | Financial inputs calculated locally and not transmitted. No account or server-side personal profile. |

## Data boundary

23 curated events, announcement/record years 2017–2026. This is not all housing policy and not consolidated current law. Some sources have publication/index verification only and require full attachment review. Separate proposals, supply plans, historical rules and expired products. The finance model does not adjudicate exceptions, regulated-area designation, credit, valuation or policy-loan eligibility.

See `POLICY_MAINTENANCE.md` for ingestion/review steps and outstanding collection work. No automated official-feed ingestion or live synchronization exists. Tests check structure/math; they do not certify legal accuracy.

## Validation

Run `npm test` and `npm run build`. Browser walkthroughs cover search/empty state, date mode and year, save/reload, comparison, input validation/Escape, finance save/reload, regional filter handoff, dialog keyboard/focus and responsive layout. Document any browser-download limitation separately from CSV serialization tests.

No claim of exhaustive data, professional financial approval, real borrower usability, assistive-technology certification, or cross-browser compatibility is implied by these checks.

## Concise copy follow-up

Wide-screen layout: the shared container now grows to 1920px with 4vw gutters (32–96px before tablet/mobile overrides). At 1440px and above, the archive has a 140px year rail and a 45:55 list/detail split after gaps. Header and footer align with the same edges. Regional content uses the available width while its introductory paragraph keeps a readable measure.

Use short functional headings, omit promotional subtitles and redundant instructions. Extended cautions live in labeled native disclosure controls; proposal cautions default open. Keep policy status/dates/source verification and the planner's non-approval caveat visible. Policy data and calculation logic are unchanged by this copy pass.
