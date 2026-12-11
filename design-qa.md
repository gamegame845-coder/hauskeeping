# Design QA — motion and layout polish

- source visual truth path: `C:\Users\gameg\.codex\generated_images\01a068ee-ec1b-77c3-a71e-c5a73ff3a35c\exec-4aa1fe0f-1aac-4559-86e5-669a26b0d52d.png`
- implementation screenshot path: `C:\Users\gameg\OneDrive\문서\ChatGPT\하우스키핑\house-direction-prototype\implementation-matched.png`
- viewport: desktop 1487 × 1058 CSS px; tablet 820 × 1180 CSS px; mobile 390 × 844 CSS px
- pixel dimensions and density normalization: source 1487 × 1058 px; implementation 1487 × 1058 px; CSS viewport 1487 × 1058; 1:1 comparison with no resampling
- state: initial calculation state, 서울 마포구, 보유 자금 2억 3,000만원, 상환 기간 30년
- full-view comparison evidence: `C:\Users\gameg\OneDrive\문서\ChatGPT\하우스키핑\house-direction-prototype\design-qa-side-by-side.png`
- current frontend evidence: `C:\Users\gameg\OneDrive\문서\ChatGPT\하우스키핑\house-direction-prototype\.superloopy\evidence\frontend\20260904T100238Z-frontend-motion-polish\VISUAL_QA.md`
- focused region comparison evidence: not needed after the 1:1 full-view pass because the reference contains no photography or detailed illustration, and the typography, controls, icons, range visualization, dividers, and CTA remain clearly readable in the combined comparison.

**Findings**

- No actionable P0, P1, or P2 differences remain.
- [P3] Native form-control rendering may vary slightly by operating system.
  Location: right-side region select and cash input.
  Evidence: the source uses a rendered concept while the implementation uses accessible native controls with comparable border, radius, spacing, and typography.
  Impact: small optical differences may appear on a different browser, without changing hierarchy or usability.
  Fix: only if strict cross-browser pixel parity becomes necessary, replace the native select presentation with an accessible headless select component while retaining keyboard support.

**Required Fidelity Surfaces**

- Fonts and typography: Plus Jakarta Sans Variable gives Latin numerals and labels a more current, refined rhythm, with Noto Sans KR Variable as the bundled Korean fallback. Display weights, compact letter spacing, hierarchy, wrapping, and small-label contrast match the source intent. No clipping or truncation was found.
- Spacing and layout rhythm: the top bar, 60.7/39.3 split, content margins, range scale, metric dividers, control spacing, and CTA placement align with the reference. The first workspace remains calm and viewport-led; the guidance rail is an intentional below-the-fold continuation rather than an accidental overflow.
- Colors and visual tokens: warm white background, near-black text, quiet gray dividers, and cobalt-blue emphasis are centralized in CSS tokens and visually match the source. Focus states add accessible blue outlines without changing the resting design.
- Image quality and asset fidelity: the source contains no photography, illustration, logo artwork, or custom decorative imagery. Interface icons use one consistent Phosphor family; no emoji, inline SVG, placeholder art, or simulated image asset was used.
- Copy and content: Korean product copy is coherent in a standalone mortgage-planning context. Estimate language and financial-institution review caveats avoid presenting mock results as guaranteed policy or loan outcomes.
- States and interactions: scenario menu, calculation-basis disclosure, region selection, functional region slider, cash input and slider, term segments, reset, help/profile dialogs, regional comparison dialog, calculation skeleton, and settled live announcement were exercised successfully.
- Accessibility and responsiveness: semantic labels, focus-visible states, Escape-to-close, live result announcements, reduced-motion support, and keyboard-friendly controls are present. Tablet and mobile widths showed no horizontal overflow or overlapping controls.
- Motion and loading: scroll depth is compositor-only and throttled with `requestAnimationFrame`; below-fold rows reveal with `IntersectionObserver`; updated estimates expose an accessible skeleton/status before the new number settles. Reduced-motion removes depth, reveal, and shimmer motion.

**Comparison History**

1. Initial pass
   - Earlier findings: [P2] desktop column divider was wider than the source; [P2] the target price wrapped at 1440 px after repositioning; [P2] right-panel content exceeded the 1024 px viewport by a small amount.
   - Fixes made: changed the desktop grid to 60.7/39.3, anchored the target label to the scale position with no wrapping, reduced excess vertical spacing, and made the live announcement visually hidden.
   - Post-fix visual evidence: `C:\Users\gameg\OneDrive\문서\ChatGPT\하우스키핑\house-direction-prototype\implementation-1440-final.png` shows a 1440 × 1024 viewport with scroll width and height equal to the viewport.
2. Final pass
   - Earlier findings reviewed: all initial P2 findings are resolved.
   - Post-fix visual evidence: `C:\Users\gameg\OneDrive\문서\ChatGPT\하우스키핑\house-direction-prototype\implementation-matched.png` and `C:\Users\gameg\OneDrive\문서\ChatGPT\하우스키핑\house-direction-prototype\design-qa-side-by-side.png`.
3. Motion and restructuring pass
   - Changes made: bundled Plus Jakarta Sans for a sharper Latin rhythm, made the region slider functional, added a below-fold guidance rail, introduced scroll-depth/reveal motion with reduced-motion handling, and added a calculation skeleton/status transition.
   - Post-change live evidence: `C:\Users\gameg\OneDrive\문서\ChatGPT\하우스키핑\house-direction-prototype\.superloopy\evidence\frontend\20260904T100238Z-frontend-motion-polish\VISUAL_QA.md`.
4. Policy history and interaction continuity pass
   - Changes made: added a representative 2017–2024 policy archive with type filters, selectable milestones, previous-basis → current-basis comparison, situation-specific reading points, and official-source links. Added a flat comparison detail sheet, filter transitions, selection motion, no-op guards for repeated control selections, and a number transition for settled calculation results.
   - Post-change live evidence: `C:\Users\gameg\OneDrive\문서\ChatGPT\하우스키핑\house-direction-prototype\.superloopy\evidence\frontend\20260904T103346Z-policy-history-interaction\VISUAL_QA.md`.
5. Senior editorial direction pass
   - Changes made: restructured the page around a warm paper overview, cool-gray adjustment workspace, and an editorial policy archive. Removed the repeated rounded-card / pill-filter pattern, reduced shadow and gradient treatment, replaced English UI chrome with concise Korean labels, and made the policy detail a flat compare sheet with a single blue reading rail and one dark ink action.
   - Responsive correction: stacked the target price beneath the current range on narrow screens so the scale and result summary never collide. Rechecked 390 px, 820 px, and 1440 px widths with no horizontal overflow; browser console remained clean.
6. Strip pass — remove the generated-template signature
   - Changes made: removed the marketing-style question headline, status dot, decorative shield, duplicate reset action, long CTA copy, and visual emphasis on every section. The first screen now reads as a focused calculation tool; controls use native field geometry, tabs are underlined, and policy history is a quiet table with one active blue signal.
   - Interaction check: scenario menu, region selection, calculation skeleton, policy filter, policy detail comparison, and region comparison dialog still work after the visual reduction.

**Implementation Checklist**

- [x] Match source frame, desktop split, type hierarchy, blue scale, metrics, and right-side controls.
- [x] Make region, cash, term, reset, disclosure, menu, help, profile, and comparison interactions work.
- [x] Add restrained scroll depth, reveal motion, reduced-motion handling, and calculation skeleton feedback.
- [x] Extend the first-screen workspace with a fluid below-fold guidance rail that keeps the same visual language.
- [x] Make the region slider a real input that stays synchronized with the region select.
- [x] Add representative policy history with category filters, before/after comparisons, situation-specific guidance, and official source links.
- [x] Use a senior editorial financial-workbench language: hairline rails, flat paper surfaces, compact labels, and one clear ink action instead of card and pill repetition.
- [x] Keep calculation interactions fluid by avoiding redundant loading on no-op selections and animating settled values.
- [x] Verify production build.
- [x] Check desktop, tablet, and mobile overflow.
- [x] Check browser console for errors and warnings.
- [x] Preserve estimate and lender-review caveats.

**Follow-up Polish**

- P3: consider a fully controlled accessible select only if identical rendering across Windows and macOS becomes a release requirement.

final result: passed
