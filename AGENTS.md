# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Durable design direction

- Keep the chosen Toss + Apple reference blend: warm white space, near-black typography, cobalt actions, quiet borders, and a two-column decision workspace.
- Prefer senior-product-design restraint over generic AI decoration: use motion only to clarify state, keep hierarchy editorial, and use real icon components rather than decorative substitutes.
- Use soft state transitions, responsive stacking and accessible focus states. Do not add artificial loading or parallax to synchronous calculation and policy reading.
- Typography should feel current and refined. Use the bundled Plus Jakarta Sans for Latin numerals/labels with Noto Sans KR as the Korean fallback; do not introduce remote font dependencies.
- Policy history should be presented as representative milestones with year, type, official source, and a clear previous-basis → current-basis comparison; separate the archive from any claim of live applicability.
- Prefer the editorial financial-workbench language for this prototype: hairline rails, flat paper surfaces, deliberate blue rules, compact type labels, and one dark ink action; avoid repeated rounded cards, pill filters, floating badges, and decorative gradients.

## September 5 refinement

- `src/interface.css`, imported by `src/main.jsx`, now owns the rendered design tokens and responsive styles. `src/styles.css` is the preserved previous version and is not imported. Evolve the active stylesheet without appending competing redesign layers.
- Keep content-driven workspace height, readable secondary text, quiet warm-gray canvas, one blue primary action and white condition/detail panels. Favor 14–16px reading text over tiny pale labels.
- Keep financial diagrams tied to actual displayed values. Region selection is categorical and uses the native picker, not a second arbitrary slider.
- Keep money editing in explicit 만원 units with a separate Korean amount hint, validation on commit, and Escape cancellation.

## shadcn boundary

- `components.json`, `tailwind.config.cjs`, `postcss.config.cjs`, and the `@/*` alias provide the project-local shadcn setup without changing the existing React/Vite architecture.
- Use the owned shadcn primitives in `src/components/ui/` selectively: `Button` for primary actions and `Tabs` for main navigation. Keep their Toss + Apple styling in `src/interface.css` and semantic color mapping in `src/shadcn.css`.
- Do not replace the existing Dialog, native region picker, amount field, or segmented term control unless their behavior is intentionally redesigned; their current accessibility and visual language are already product-specific.

## September 27 policy-first revision (supersedes earlier experience specifics)

- Visual enrichment: prefer working maps and record-based graphics over decorative photos or filler. Archive overview combines a region-selection reference map with clickable year-count bars; these replace the duplicate year rail. Counts represent curated records, never market activity or policy impact. Same-topic timelines use announcement order, not a claim that every event legally supersedes the preceding one.
- Map geometry is a locally bundled MapSVG/svg-maps CC BY 4.0 reference asset; retain attribution and MAP-LICENSE.md. Map colors encode the selected navigation region only, never current regulation or eligibility. Keep reduced-motion support and equivalent labeled controls for small map targets.

- Wide-screen preference: use a fluid workspace rather than the former 1240px cap. Header, main and footer share a 1920px maximum content width and responsive gutters. At 1920px screen width, content should occupy roughly 90% of the viewport. Distribute extra archive width to list/detail, not the year rail. Keep existing mobile stacking and readable paragraph lengths.

- Copy preference: remove explanatory scaffolding, rhetorical headings and marketing slogans. Use plain product labels, concise actions, and one instance of each useful hint. Keep dates, proposal/expiry status and source verification visible; put extended caveats in labeled disclosure controls. Do not hide material uncertainty or shorten by changing policy facts.

- Prefer literal Korean UI labels: 부동산 정책, 자금 계산, 지역 정보, 관련 정책, 변경 전/후. Avoid abstract wrappers such as 정책 흐름 and repeated subtitles that restate a section heading. Do not treat official policy terminology or necessary legal caveats as removable AI wording.

- Prioritize useful density and credibility: a year-count overview, chronological policy list and source-backed detail; no invented region scores, price bands, profile or eligibility.
- Policy archive, funding planner and regional verification are separate, working main tabs. Keep source metadata and caveats visible, not hidden behind a marketing claim.
- `src/data/policies.js` contains curated events, not all Korean policy or consolidated current law. Separate announcement/record date, confirmed effective date, proposals, historical rules and sources' verification levels. Never infer a missing effective date.
- Record changes as before/after with scoped targets. Preserve uncertainty and coverage gaps. Do not label search-index-only checks as full-text verification.
- Calculator is a user-assumption annuity model, not a regulatory eligibility engine. Changing historical policy must never automatically alter calculator assumptions. Invalid/uncommitted drafts must be identified beside results.
- Bookmarks persist locally; financial conditions persist only after explicit save. No external transmission of those inputs. New features must not silently expand that boundary.
- Keep local fonts, quiet blue actions, deliberate type hierarchy and restrained transitions. Use numeric diagrams only when the geometry corresponds to calculated values.
- Motion: use short state transitions for navigation, detail selection, charts, disclosure, dialogs and feedback. Skeletons belong to real lazy-page loading only; never add minimum wait timers to synchronous policy filters or finance calculations. Respect reduced motion (including hover transforms), preserve exact numbers and keyboard focus, and provide a chunk-load error state. The development-only motion fixture tests pending/success/failure without shipping a fake loading delay.
- Run `npm test` and `npm run build`; verify desktop/mobile UI, filters, compare, dialog focus restoration, local save/reload and error states in the browser. Preserve Sites packaging.

## October 3 brand and regional coverage

- The brand is Hauskeeping. Use that spelling in visible identity, metadata and exports. Preserve existing local-storage keys to avoid losing saved plans and policies.
- Regions must be selectable individually rather than only Seoul / Gyeonggi-Incheon / non-capital groups. Keep the legacy broad policy scopes compatible, while making clear their records are not address-specific regulatory determinations.
- Geography reflects the 2026-07-01 Jeonnam/Gwangju merger supported by the linked special act. The bundled reference map keeps its original 17 shapes; select both merged shapes together, preserve historical aliases and program-specific municipal scope.
- Regional resources are curated, source-linked guidance, not a live crawler or an exhaustive municipal-law database. Keep verification level, reviewed date, unknown deadlines and closed application periods explicit. Official-index-only or attachment-only checks are not full-text verification.
- Keep national products/tools separate from local programs. A city-only subsidy must never be presented as province-wide. Budget availability and actual acceptance cannot be inferred from a date range.
- Regional category/checklist selection survives main-tab navigation in memory. Checklist state resets on refresh; query-string region links and browser history must resolve consistently.

## October 5 completion review

- Public archive search, filters, selected record, and regional search/category state round-trip through links and browser history. Keep each page's query independent. Never put financial conditions or checklist answers into URLs.
- Regional search must filter the actual local and national resource rows, with all search terms matching a single resource. Keep the search usable when the mobile map is collapsed.
- Keep invalid calculator drafts and their error state across main-tab navigation. Explicit save validates all drafts and coupled cash/reserve fields together; no automatic financial persistence. Show non-preset saved terms accurately and separate invested cash from surplus.
