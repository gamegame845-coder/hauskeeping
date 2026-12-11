# Policy collection and review

## What this dataset is

23 curated announcement/event records from 2017–2026, reviewed on 2026-09-27. This is not an exhaustive collection or a consolidated statement of current Korean housing, finance or tax law. Source verification levels are displayed per link. Some official pages could only be checked through publication metadata/search indexing, not their complete attachments.

## Adding or updating a record

1. Find an official agency publication, law, notice or housing-fund product document. Preserve its canonical URL and title.
2. Read the full relevant rule and attachment. Check release date separately from implementation, transition and expiration dates. If implementation is unconfirmed, use `effective: null` and explain in `effectiveNote`.
3. Add an event to `src/data/policies.js` with a unique ID, category, geography, stage, audience, before/after changes and caveat. Identify source verification precisely; a search snippet is not full-text review.
4. Link `previousId` to a related earlier event, not an assertion that every intermediate amendment has been collected. Retain superseded records for historical comparisons. One announcement can have several policy branches.
5. Distinguish proposed law, supply targets, application opening, expired products and implemented rules. Do not convert a proposal into a benefit automatically. Do not apply historical numbers to the planner.
6. Update review metadata and coverage statement only for work actually performed. Run `npm test`; those tests validate structure and calculations, not legal accuracy. A qualified second review is needed before operational financial guidance.
7. Check source URLs manually, year filters in both date modes, comparisons, and CSV output. Run `npm run build` for release packaging.

## Remaining collection work

- Complete historical amendments, repeals, transition provisions and intermediate DSR revisions.
- Current consolidated lending rules and policy-loan eligibility/limits, independently reviewed.
- All local government housing support programs, annual recruitment notices and ordinances.
- Full text/attachments for index-verified sources, including publication/implementation date reconciliation.
- Automated official-feed ingestion, source snapshots/change detection, editorial review queue and durable server storage. None of these are implemented; the UI does not pretend to provide live synchronization.

## Privacy

Search and calculation run locally. Bookmarks use `house-direction-bookmarks-v2`; explicit finance saves use `house-direction-plan-v2`. Official links navigate externally only when opened. No account, contact collection, application submission or lending decision is provided.
