# September 27: policy-first workspace

## Brief
Help a Korean home buyer find a policy by year and subject, understand exactly what changed, inspect its official evidence, then model a purchase without pretending to approve a loan.

## Visual decisions
- Canvas #f7f8fa; paper #ffffff; ink #191f28; reading text #525d6b; action #1765d6; separators #e5e8ed.
- Keep locally bundled Noto Sans KR for reading and Plus Jakarta Sans for numbers. Reading copy 14–16px, comfortable line height; no remote fonts.
- Left aligned, content-led policy workspace. A short introduction precedes the actual search interface, not a marketing hero.

```
brand              policy archive | money plan | regional checks        saved
page title + useful description                         scope / checked date
search                          subject / regional scope / saved
year rail          dated policy list                   source-backed detail
                   compare selection                   before | after
coverage / limitations / official destinations
```

## Brief cross-check
Remove the unsupported affordability band, fictional profile and region-fit scores. Remove numbered decoration, repeated guidance cards, artificial calculation loading and unnecessary parallax. Keep real working navigation, saved policies, comparison, filters, export and a mathematical calculator. Do not claim the catalog is exhaustive or current eligibility is verified. Announcements, proposals and implementation records remain distinct. Use shadcn only for existing Button/Tabs primitives.

## Verification
Node tests for data invariants, date filters, search and finance math. Build and existing worker tests. Desktop/mobile visual checks and actual interactions, including empty/error states, keyboard, persistence and history links.
