# Copied from management-console

Source commit: **`01ecf895d`** (`git -C ../management-console rev-parse --short HEAD`), copied 2026-11-27.

This is the **Banners** prototype (Merchandising > Visual Promotions > Banners): a reusable banner library.
It is a standalone Next.js app, deployed as its own Vercel project with Root Directory `banner`. The
prototype plumbing (mock HTTP client, fake session, tweak panel) follows the rules prototype (`../rules`).

## Copied unchanged

| Path in `banner/` | From |
|---|---|
| `src/**` (everything except the items below) | `management-console/src/**` minus `src/pages/**` and all `tests/` folders and `*.test.ts(x)` files |
| `public/` | `management-console/public/` |
| `package-lock.json`, `tsconfig.json`, `custom.d.ts`, `.gitignore` | same files |
| `scripts/js/build-translations.js` | same file |
| `src/pages/_document.tsx`, `src/pages/404.tsx` | same files |

`package.json` keeps the console's dependencies at the same pinned versions; only `name` and
`scripts` differ (no husky, no jest prebuild, no install guard). `next-env.d.ts` is Next's generated file.

## Modified (each file has a `// PROTOTYPE:` header saying why, except JSON, which can't hold comments)

| File | Change |
|---|---|
| `src/services/api/http/index.ts` | axios client replaced by the in-memory mock router (same as the rules prototype) |
| `src/pages/_app.tsx` | Faro, New Relic, ChurnZero, LaunchDarkly removed; seeds the fake session, applies saved tweaks, mounts the tweak panel (same as the rules prototype) |
| `src/utils/html.tsx` | browser-only `dompurify` instead of `isomorphic-dompurify` (crashed SSR on Vercel, `ERR_REQUIRE_ESM`) |
| `next.config.mjs` | `agentRules: false`; `/` redirects to `/visual-promotions/banners` |
| `src/navlist/navigation-non-superuser.json`, `navigation-superuser.json` | **Banners** leaf (`/banners`, icon `ViewDayOutlined`) after Badges in Merchandising > Visual Promotions; **Assets** leaf (`/assets`, icon `PermMediaOutlined`) after Banners in Visual Promotions |
| `src/translations/en-us/navigation.json`, `spotLightNavigation.json` | `"banners": "Banners"`, `"assets": "Assets"` |
| `src/store/translations/translation-types/navigation.ts`, `spot-light-navigation.ts` | `banners` key, `assets` key |
| `src/store/combinedReducer.ts` | registers `store/banners` and `store/assets` |
| `src/components/ui/application/page-header/Index.tsx`, `styles/Index.style.tsx` | optional `actions` on the right of the page title (Banners: knowledge base link + Add New Banner). Without it the header renders as before |
| `src/store/page/slice.ts`, `src/components/ui/application/page-header/Breadcrumbs.tsx` | optional `hideBackButton` on the breadcrumbs: Add / Edit Banner show the trail without the back arrow (Cancel takes you back) |
| `src/components/theme/elements/table.ts` | even table rows striped grey (`greyColor.light5`) instead of pale blue (`athos.custom04`), because blue is the action colour (reviewer, 2026-12-03). Affects every table here (Banners, Assets) |
| `src/components/ui/common/elements/Icons.tsx` | adds `ViewDayOutlined` (nav leaf), `SmartphoneOutlined` (mobile version mark) and `DesktopWindowsOutlined` (banner preview device switch); `PermMediaOutlined` (Assets nav leaf, Choose from Assets); `ShowChart` (Banners list Performance view button) |

## Removed

| File | Why |
|---|---|
| `src/proxy.ts` | the console's auth middleware; redirects everything to `/signin` without real cookies |
| `src/instrumentation.ts` | loads the New Relic server agent |

## New

Lift-ready (console-shaped paths):

| Path | What |
|---|---|
| `src/pages/visual-promotions/banners/index.tsx` | the Banners page route (static props via `src/prototype/page-props.ts`; the console would use `withSSRInterceptors` like Badges) |
| `src/components/ui/pages/visual-promotions/banners/**` | the Banners library list: Badges page shell + Redirects button bar; columns, filters, status and schedule follow the campaigns list |
| `src/pages/visual-promotions/banners/new.tsx`, `edit.tsx` | Add New Banner and Edit Banner (`?id=<id>`) pages: sub-pages with breadcrumbs back to Banners, as the console's data-source pages (`pages/data-connectors/data-sources/csv`) set them. Static props, so the edit page reads the id on the client |
| `…/banners/banner-page/**` | the create/edit page: one `PageForm` (unsaved changes ask to discard on leaving, as the data-source forms do) as a 3-step wizard. `BannerStepper` (the console's `elements/navigation/Stepper` wrappers, styled here: numbered steps with chevrons) sits under the page header, with Cancel, Back and Next (Create / Save Banner on the last step) on its right: Details (name, Status radio Draft / Enabled / Disabled, Schedule Start / End pickers (`ScheduleFields`), then Where It Fits, single-choice; Inline also sets Product Columns 1–4 × Product Rows 1–3, default 1 × 1, which the preview grid shows), Content (Content Type and fields, then the mobile version) and Campaigns, optional (`CampaignsSection`, **decided 2026-12-03**: the builder column widens to up to 800px on this step (`MainColumn wide`). A table of every campaign with a switch per row that shows this banner in it, in the banner's one placement: Use, Campaign, Type (Global = the console's Default Campaigns, `triggerType: 'global'`; Local = targeted), In <placement> now (the banner already there, always as a warning, or "Empty"), Status. Search left and an All / Global / Local filter right on one row. One banner per placement per campaign (inline excepted): switching on where another banner is asks to Replace it, and the fake backend takes that banner out of the campaign on save (`takeOverPlacements` in `mock-api/router.ts`). Reads the console's `merchandisingCampaigns` list (`triggerType`, `enabled`, `startAt`, `endAt`, `contents[].id/title/placement`), mocked from `fixtures.campaignSeeds` and the banners' campaigns). Inline banners choose a start position per campaign in `PositionDialog.tsx` (4-column grid, only starts where the banner fits and doesn't overlap), saved as `BannerCampaignUsage.position` (= `config.inlineIndex`). One step shows at a time in a 488px builder column, straight on the page with no box around it (Next validates the step, `steps.ts`). The right side is a full-height grey panel with a sticky live preview: `SearchPagePreview`, a skeleton search results page (desktop, or a 320px phone) with the banner drawn in its chosen placement; desktop / mobile is a black icon-button switch. The stepper's buttons reach the form through `BannerPageContext` and Formik's `innerRef`; a failed save opens the first step with an error. Handles loading, the 50-banner limit and an unknown id. After a save it returns to the list with `?created=<id>` / `?updated=<id>`: the list raises the snackbar and highlights the row (moving between pages resets the store, so the snackbar can't be raised before leaving). Old `?editid=<id>` list links redirect to the edit page |
| `…/banners/BannersList.tsx` (list) | **Decided 2026-12-01:** columns Enabled (toggle only, no header or label), Status (a label: `styles/BannersList.style` `StatusChip`, also in the Preview dialog), Banner (thumbnail, name, then type and mobile mark), Schedule, Used In, Last Updated (date and time), Options. No Fits or Type column. The page's own search (`SearchField`, name or campaign) and status dropdown (`StatusFilter`, default All) filter it; the page scrolls, not the table; Add New Banner and the knowledge base link are in the page header (`HeaderActions`) (`docs/design-decisions/2026-12-01-banners-list.md`) |
| `…/banners/PerformanceSummary.tsx`, `BannersList.tsx` (`ListView`: Setup / Performance), `PageContent.tsx` (toggle, count, tile sort), `ChangeLabel.tsx`, `Sparkline.tsx`, `PeriodFilter.tsx`, `helpers.ts` (`noStatsReason`, `dailySeries`, formatters), `styles/Performance.style.tsx` | **Decided 2026-12-03** (layout from a reference prototype, in the console style): a Performance summary card above the list (four read-only tiles, 7 / 30 / 90 day tabs with the dates, an optional placements / devices / top campaigns breakdown), then the toolbar and table in a second white card, both on a grey canvas (`ListCanvas`, `TableCard` in `styles/PageContent.style.tsx`; the Assets page uses the same two). Setup / Performance at the far right of the toolbar (console `ButtonGroup`, no banner count). Every tab set on the banner pages (this one, the summary's 7 / 30 / 90 days with their dates, the Campaigns step's All / Global / Local, the preview's desktop / mobile) uses `styles/Segmented.style.ts`: grey outline, the chosen one filled in `primary.main`. Setup: Enabled, Status, Banner, Schedule (one line), Used In, Last Updated, Options. Under each banner name: its type and its placement ("Image · Primary"); no phone mark. Performance: Banner, Status (+ "Live N of M days"), Clicks per day, Impressions, Clicks, CTR, Revenue (each with its change), Options, a totals footer, and a reason across the number columns for banners with no numbers. The earlier switcher / one-cell / tabs options and the Performance drawer were removed (`docs/design-decisions/2026-12-01-banners-list.md`) |
| `…/banners/list-variants/**` | **Archive only, not imported.** Three rounds of list-layout explorations (`archive/2026-12-01-r1`…`r3`) and their shared helpers, kept so a rejected direction can be reopened; `archive/README.md` says how. Not for lifting into the console |
| `docs/design-decisions/2026-12-01-banners-list.md` | why the list stayed a table, what was rejected and what would reopen it |
| `…/banners/ContentFields.tsx`, `validation-schema.ts` | banner content fields (type tabs, image/HTML/video) and the form's Yup schema, shared by the page |
| `…/banners/PreviewDialog.tsx`, `ContentPreview.tsx` | row menu Preview (the campaign editor's preview dialog style) with a desktop/mobile switch; also the form's live preview |
| `src/models/Banner.ts` | banner model: campaign banner content fields + name, enabled, placements it fits, schedule, mobile variant, campaigns using it |
| `src/models/Banner.ts` (stats: `BannerStats.daysLive`, `BannerStatsSummary`, `BannerPlacementStats`), `src/services/api/banners.ts` `getStats`, `src/store/banners` `stats` / `statsSummary` / `statsPeriod` / `statsLoading`, `getBannerStatsAction` | Performance numbers for a period: `GET …/banners/stats?period=7\|30\|90` → `{ period, stats: BannerStats[], summary: BannerStatsSummary }` (per banner: totals, daily, previous period, days live; all banners: the same plus by placement, desktop / phones and campaign). Fetched after the list loads and when the period changes |
| `src/services/api/banners.ts` | `GET/POST v1/core/sites/{siteId}/banners`, `PUT/DELETE …/banners/{id}` (proposed contract; no such endpoint exists yet) |
| `src/store/banners/**` | slice + thunks (list, create, update, enable/disable, delete) |
| `src/translations/en-us/features/visual-merchandising/banners.json` | copy (`translations.banners`) |
| `src/pages/visual-promotions/assets/index.tsx` | the Assets page route (Merchandising > Visual Promotions > Assets; static props) |
| `src/components/ui/pages/visual-promotions/assets/**` | the asset library: images, videos and HTML saved once and used in any banner. Page laid out as Banners (Add New Asset in the header, search + type filter, the banner list's table styles: thumbnail, name, type, Used In (banners), Last Updated, Edit / Delete menu; empty state). `AssetDialog` adds or edits an asset (type tabs, locked once saved; image URL (preview on leaving the field) + alt text; video URL; HTML. No file upload and no sizes, by request). `AssetPicker` is the banner editor's Choose from Assets dialog (cards of the content's type, search, Add New Asset which picks the new one) |
| `…/banners/ContentAssetSource.tsx` | above a banner content's fields: Choose from Assets, or the linked asset with Change / Unlink. Picking copies the asset into the banner content and keeps `assetId`; typing over the URL or HTML, or switching type, unlinks. Later edits to an asset don't change banners that already use it |
| `src/models/Asset.ts`, `src/services/api/assets.ts`, `src/store/assets/**` | asset model; `GET/POST v1/core/sites/{siteId}/assets`, `PUT/DELETE …/assets/{id}` (proposed contract, the backend works out `usedIn` from banners' `assetId`); slice + thunks |
| `src/translations/en-us/features/visual-promotions/assets.json` | copy (`translations.assets`) |

Prototype only:

| Path | What |
|---|---|
| `src/prototype/mock-api/router.ts` | URL → fixture router behind `services/api/http`: shell endpoints + banner CRUD; honours the tweaks. Responses are copies (the store freezes what it gets). Saving a banner without a placement a campaign used drops that campaign from its usage; asset CRUD with `usedIn` from the banners (deleting an asset unlinks the banners using it) |
| `src/prototype/fixtures/index.ts` | user, sites, feeds, permissions (shell) and 8 fictional banners with dates relative to today, plus `worstBanners` (60-character name in 14 campaigns fitting every placement, an empty HTML draft, a year-long banner); 11 fictional assets, linked from the sample banners through `content.assetId` |
| `src/prototype/fixtures/banner-stats.ts` | fictional, deterministic performance numbers: a profile per sample banner, counted only on days it could have shown (not draft, in a campaign, in schedule, enabled, created). Banners made while reviewing have none. `bannerStatsSummary` adds every banner up, split by placement, desktop / phones and campaign |
| `src/prototype/session.ts` | sets the `front-token` and `siteId` cookies the shell reads (from the rules prototype) |
| `src/prototype/tweaks/**` | "Prototype" panel: banner list (sample / worst content / empty / at the 50 limit), slow network, failing banner requests; asset list (sample / empty); the failing-requests switch also fails asset requests |
| `src/prototype/page-props.ts` | shared `getStaticProps` (translations + page state; optional breadcrumbs, nav item and header keys for sub-pages) |
| `public/prototype/banners/*.svg` | fictional banner artwork for the fixtures |

## Known

- Prototype only: the banner preview shows a placeholder tile for video banners instead of the YouTube/Vimeo player
  (`ContentPreview.tsx`; the fixture videos are made up and the prototype calls no third-party sites).
- The Prototype panel can't be opened while a dialog is open (the dialog is modal). It sits 80px up so it clears the
  banner page's action bar.

- Dev only: React logs a hydration mismatch on emotion class names in the shell's `MuiBadge` (also in the rules
  prototype) and `SubscriptionStatusBanner` (rendered by `PageHeader`). Both components are copied unchanged.

## Refreshing from the console

Re-copy `src/` from a newer console commit, then re-apply the "Modified" and "Removed" rows above
and keep the "New" paths. Update the commit at the top of this file.
