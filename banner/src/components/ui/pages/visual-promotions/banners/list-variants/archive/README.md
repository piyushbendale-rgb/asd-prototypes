# Banners list exploration: archive

Earlier rounds, kept so any direction can be reopened. They still render from the Prototype panel's
"Banners list layout" picker. Nothing here is lifted into the console.

| Date | Round | Variants | Outcome |
|---|---|---|---|
| 2026-12-01 | r1 (`2026-12-01-r1/`) | Gallery (visual-first cards), Schedule (grouped by time + timeline), TablePanel (table + details panel) | Riffed: the reviewer liked grouping by status with a big preview, without the Fits column. Round 2 builds on that |
| 2026-12-01 | r2 (`2026-12-01-r2/`) | GroupedCards, GroupedRows (+ timeline), StatusBoard: grouped by status, big previews, no Fits | Not the intent: the reviewer meant to riff on 1 · Current. Round 3 keeps the table and brings grouping, big previews and no Fits to it |
| 2026-12-01 | r3 (`2026-12-01-r3/`) | GroupedTables (medium / large previews), OneTableGroups: the Current table grouped by status, big previews, no Fits | Stopped unfinished. **Decision: keep Current, remove only the Fits column** (`docs/design-decisions/2026-12-01-banners-list.md`) |

The picker was removed from the Banners page when the decision was made, so these files no longer render. To look at
one again, render it in place of `<BannersList />` in `banners/PageContent.tsx` while running locally. They still
type-check. Shared helpers they use (`PreviewCard`, `StatusGroup`, `Timeline`, `useBannerColumns`, `BannerMedia`,
`SearchField`, `UsedIn`, `useEnabledToggle`, `filters.ts`, `styles/*`) stay one level up in `list-variants/`.
