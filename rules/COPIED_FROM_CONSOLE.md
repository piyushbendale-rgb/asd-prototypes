# Copied from management-console

Source commit: **`01ecf895d`** (`git -C ../management-console rev-parse --short HEAD`), copied 2026-11-18.

## Copied unchanged

| Path in `rules/` | From |
|---|---|
| `src/**` (everything except the items below) | `management-console/src/**` minus `src/pages/**` and all `tests/` folders and `*.test.ts(x)` files |
| `public/` | `management-console/public/` |
| `package-lock.json`, `tsconfig.json`, `custom.d.ts`, `.gitignore` | same files |
| `scripts/js/build-translations.js` | same file |
| `src/pages/_document.tsx`, `src/pages/404.tsx` | same files |

`package.json` keeps the console's dependencies at the same pinned versions; only `name` and
`scripts` differ (no husky, no jest prebuild, no install guard).

## Modified (each file has a `// PROTOTYPE:` header saying why)

| File | Change |
|---|---|
| `src/services/api/http/index.ts` | axios client replaced by the in-memory mock router |
| `src/pages/_app.tsx` | Faro, New Relic, ChurnZero, LaunchDarkly removed; seeds the fake session, applies saved tweaks, mounts the tweak panel |
| `src/pages/personalization-settings/rules-settings/index.tsx` | no SSR auth interceptor; renders the new rules home |
| `src/navlist/navigation-non-superuser.json`, `navigation-superuser.json` | Personalization's "Settings" section becomes "Recommendation rules & settings" with Rules / Similarity / Generator settings / Recommendation updates leaves |
| `src/translations/en-us/navigation.json` | labels for that section and its four leaves |
| `src/models/Navigation.ts` | optional `adornment` on a nav leaf |
| `src/components/ui/application/nav/RenderLeaf.tsx` | renders the leaf adornment; label truncates when there is one |
| `src/components/ui/application/nav/styles/RenderSection.style.tsx` | long section titles wrap beside the arrow |
| `next.config.mjs` | `agentRules: false` |
| `src/utils/html.tsx` | browser-only `dompurify` instead of `isomorphic-dompurify`, whose jsdom chain crashed SSR on Vercel (`ERR_REQUIRE_ESM`) |
| `src/components/ui/pages/personalization-settings/rules-settings/CategorySettings/IncludeAllButton.tsx` | optional `variant` prop (default `contained`, as in the console) |

## Removed

| File | Why |
|---|---|
| `src/proxy.ts` | the console's auth middleware; redirects everything to `/signin` without real cookies |
| `src/instrumentation.ts` | loads the New Relic server agent |

## New (prototype only)

| Path | What |
|---|---|
| `src/prototype/mock-api/router.ts` | URL → fixture router behind `services/api/http`; honours the tweaks (empty lists, 500s, latency) |
| `src/prototype/tweaks/**` | "Prototype" tweak panel: generator status, rule lists, network speed, failing rule requests |
| `src/prototype/fixtures/index.ts` | user, sites, feeds, permissions, system status, rule lists |
| `src/prototype/session.ts` | sets the `front-token` and `siteId` cookies the shell reads |
| `next.config.mjs` `redirects()` | redirects `/` to the rules page (was `src/pages/index.tsx`) |
| `src/components/ui/pages/personalization-settings/rules-home/**` | the Recommendation Rules home page (Figma 80:5641); its table follows the illustrated reference (`EffectDiagram.tsx`, `group-tones.ts`, `styles/RuleTable.style.tsx`) |
| `src/translations/en-us/features/personalization/personalizationRulesHome.json` | its copy |
| `src/pages/personalization-settings/rules-settings/similarity-settings.tsx` | route for Similarity Settings (opened by "Manage") |
| `src/components/ui/pages/personalization-settings/similarity-settings/**` | the Similarity Settings page (Figma 120:2672, relaid out as the shopper-view reference): setting cards with live previews (`UpsellPreview`, `ShopperPreview`, `preview-data.ts`, `useFlip.ts`) |
| `src/translations/en-us/features/personalization/personalizationSimilaritySettings.json` | its copy |
| `src/components/ui/application/nav/LeafAdornment.tsx` (+ `styles/LeafAdornment.style.tsx`) | rule-count and update-status badge on sub-nav leaves |
| `src/prototype/rules-page-props.ts` | shared `getStaticProps` for the rules pages (built at deploy, served from the CDN) |
| `src/pages/personalization-settings/rules-settings/generator-settings.tsx`, `recommendation-updates.tsx` | routes for the two new leaves |
| `src/components/ui/pages/personalization-settings/generator-settings/**` | the Generator Settings page (Figma 132:2713, then generator-settings-split.html): History / Quality bar / Matching cards with sample previews (`preview-data.ts`); reuses the console tab's thunks, defaults, validation and Restore Default. The fixture has three edited values (sales 36 months, searches off, click-stream rule AnyAtt1&2) so the "Changed · default" lines show |
| `src/pages/personalization-settings/rules-settings/[ruleType].tsx`, `src/components/ui/pages/personalization-settings/rule-type/**`, `rules-home/rule-type-parts.tsx` | one page per rule type (9): a "How it works" card in the group's colour with the rules table's diagram, then the console's own list for the type (`rules-settings/**/PageContent`) with its dialogs. `useRulesData` runs the console rules-settings load. `?create=1` opens the create form |
| `src/prototype/fixtures` `brandList`, `searchProducts` + mock routes `brands`, `search/search.json` | brand lookup and the product search the rule forms use; the router now also passes URL query parameters to handlers |
| `src/components/ui/pages/personalization-settings/recommendation-updates/**` | the Recommendation Updates page (recommendation-updates-two-columns.html): Latest update (status, update pipeline, sales pull), Catalog (overall stats), boosted / excluded / inactive / contextual-group stats. Replaces the console's System Status tab; reuses its thunks, polling, StartUpdateButton, Cancel Update, Pull Sales Data dialog and All Stats dialog |
| `src/prototype/fixtures` `updateRun`, `salesExtraction`, `exclusionStats`, `overallStats` + mock routes `status`, `exclusions`, `recstats`, `sales/extract/*` | a started update walks Starting up → Pulling data → Generating → Completed over ~19 s; a sales pull finishes after ~7 s |
| `src/translations/en-us/features/personalization/personalizationGeneratorSettings.json`, `personalizationRecommendationUpdates.json` | their copy |
| `src/assets/images/rules-home/*.svg` | Figma `keep` and `instant_mix` icons (no `@mui/icons-material` equivalent) |
| `HANDOVER.md`, `handover/*.md`, `scripts/js/handover-report.js` (`npm run handover`) | the dev handover spec, plus the generated code map and API contract (compared against the console commit above; read-only on the console) |

## Refreshing from the console

Re-copy `src/` from a newer console commit, then re-apply the "Modified" and "Removed" rows above
and keep the "New" paths. Update the commit at the top of this file.
