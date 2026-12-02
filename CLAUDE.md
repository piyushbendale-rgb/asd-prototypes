# CLAUDE.md — Athos Console prototyping workspace

This workspace holds two folders:

| Folder | What it is | May I edit it? |
|---|---|---|
| `management-console/` | The **live** Athos Commerce Console frontend (a git clone). The source of truth for look, feel, components and behaviour. | **No. Read-only reference.** Never edit, install, build or run git writes here. |
| `rules/` | The **Personalization Rules prototype**. A standalone Next.js app, hosted separately on **Vercel**. | Yes, all prototype work happens here. |

**The one goal:** the prototype must be indistinguishable from the live app. Same shell, same
theme, same components, same spacing, same copy style. A reviewer clicking through it should not be
able to tell it isn't production.

**Ask, don't assume.** If a requirement, a flow, data shape or visual detail is unclear, ask the
user before building. If the live console has no precedent for something, say so and propose
a shape. Don't invent one silently.

---

## 1. How the prototype gets the console's UI: copy, don't import

`rules/` must deploy on its own (Vercel, a different server), so it **cannot** import from
`../management-console`. Instead, files are **copied** from the console into `rules/`.

Rules for copying:

1. **Keep the same path.** `management-console/src/X` → `rules/src/X`. Keep the `@/*` → `./src/*`
   alias in `rules/tsconfig.json` so copied files compile without changing a single import.
2. **Copy unchanged first.** Copy a file byte-for-byte, then follow its imports and copy those too
   (the full dependency closure). Only change a copied file where it touches the backend, auth or
   third-party tracking (see §3).
3. **Mark every change.** If a copied file is modified, put a header comment at the top:
   `// PROTOTYPE: modified from management-console@<commit> — <why>`.
4. **Track what was copied.** Keep `rules/COPIED_FROM_CONSOLE.md` listing the source commit
   (`git -C management-console rev-parse --short HEAD`) and the copied folders, so the copy can be
   refreshed when the console changes.
5. **Match dependency versions exactly.** Take `next`, `react`, `react-dom`, `@mui/*`,
   `@emotion/*`, `@reduxjs/toolkit`, `react-redux`, `next-redux-wrapper`, `formik`, `yup`,
   `lodash`, `material-react-table`, etc. at the **same pinned versions** as
   `management-console/package.json`. A different MUI version will look different.
6. **Where new code goes.** The screens being designed live at the console-shaped path, so
   engineers can lift them straight across, e.g.
   `rules/src/components/ui/pages/personalization-settings/rules-home/`. Anything that exists
   only to fake the backend (mock API, fixtures, fake session, a variant picker) goes in
   `rules/src/prototype/`. Every new path is listed in `rules/COPIED_FROM_CONSOLE.md`.

The whole console `src/` (minus `pages/` and tests) was copied in one go at `01ecf895d`, so
anything you need is already there. Read it in `rules/src/` before building something new.

---

## 2. The live console: what is where

Stack: **Next.js 16 pages router · React 19 · TypeScript strict · MUI v5 + Emotion · Redux Toolkit
(+ next-redux-wrapper) · Formik/Yup · Inter font.** No Tailwind. No App Router.

### Theme (copy all of it, never restyle)
- `src/components/theme/index.ts`: `createTheme` with spacing 8, Inter, custom breakpoints
  (`sm 420, md 769, tabmin 900, tab 1024, laptop 1180, laptoplg 1340, laptopmd 1380, lg 1460, xl 2000`),
  scrollbar and tooltip styling.
- `src/components/theme/palette.ts`: all colours. MUI roles (`primary.main #283E57` …), full
  Material hue scales (`red`, `pink`, `deepPurple`, `blueGrey` …) and brand tokens
  `palette.athos.main / custom01…custom13`.
- `src/components/theme/elements/*.ts`: per-component overrides (button, tab, table, dialog, chip,
  select, textfield, switch …). These are what make MUI look like "Athos".
- `src/components/theme/types.ts`, `theme-augmentation.ts`: palette type augmentation.
- `src/assets/fonts/`: local Inter (400/500/600) via `next/font/local`.
- `src/assets/styles/globals.css`: global CSS imported in `_app.tsx`.

### Components
- `src/components/ui/common/elements/**`: thin wrappers over MUI primitives (Box, Grid,
  Typography, Button, Select, TextField, Tabs/Tab/TabPanel, Dialog, Table, Tooltip, Chip, Icons …).
  **Always use these, not raw `@mui/material`, when a wrapper exists.**
- `src/components/ui/common/*`: shared composites (data-table, action-dialog, action-menu,
  dialoge-form, page-form, page-content-layout, empty-list-box, no-data-box, loader/page-skeleton,
  marketing-page, form-action-save-bar, admin-button, product-card …).
- `src/components/ui/application/*`: the **app shell**. `nav/Navigation.tsx` (left rail +
  sub-nav drawer), `top-nav/` (website selector, index status, system status, support, notifications,
  user menu), `page-header/` (breadcrumbs + header/subheader), `snackbar/`.
- `src/components/layouts/`: `RootLayout` (ThemeProvider + CssBaseline + `<Head>`),
  `AuthenticatedLayout` (shell + bootstrap fetches), `GuestLayout`.
- Styling convention: each component has a sibling `styles/<Name>.style.tsx` with MUI `styled()`
  components reading from the theme. Follow it.

### Personalization Rules (what this prototype is about)
- Route: `src/pages/personalization-settings/rules-settings/index.tsx` (nav path
  `/personalization-settings/rules-settings?tab=system-status`, icon `RuleOutlined`, feature
  permission `personalization-generator`).
- UI: `src/components/ui/pages/personalization-settings/rules-settings/`.
  `PageContent.tsx` holds the tabs: **System Status · Global Rules · Similar Rules · Cross-sell
  Rules · Category Settings · Generator Settings** (superuser only). Sub-folders per tab
  (`GlobalRules/`, `SimilarRules/`, `CrossSellRules/{ProductRules,CategoryRules,BoostedBrandRules}`,
  `CategorySettings/`, `GeneratorSettings/`, `SystemStatus/`).
- State: `src/store/personalization-settings*` (one slice per rule type) and
  `src/store/boost-admin` (system status, polling, categories, brands).
- API: `src/services/api/boost-admin.ts`, `boost-recs.ts` and friends, all through
  `src/services/api/http` (`get/post/put/del`).
- Copy: `src/translations/en-us/**` (feature key `personalizationSettings`), read as
  `translations.personalizationSettings!.<key>`.
- Models/enums: `src/models/Personalization*`, `src/enums/feature-permission-name`.

### Other references
- Navigation JSON: `src/navlist/navigation-{superuser,non-superuser}.json`.
- Conventions: `management-console/AGENTS.md` → `docs/skills/` (CONSTITUTION, app-shell,
  forms, editor-layout). Read these to understand a pattern before reproducing it.
- Component gallery: `src/pages/component-library/**` (all wrapped elements rendered).

---

## 3. Running the shell with no backend ("full shell, mocked")

The prototype shows the **real** chrome: left nav, top nav with website selector, page header,
breadcrumbs, snackbar. All of it runs on **mocked data**. Nothing calls a real API, nothing
authenticates, nothing tracks.

How it works (components, slices and thunks stay exactly as copied; only the edges are faked):
- **`AuthenticatedLayout` is unchanged.** It runs its normal startup fetches and they hit the mock.
- **HTTP:** `rules/src/services/api/http/index.ts` (`get/post/put/patch/del`) calls
  `rules/src/prototype/mock-api/router.ts`. It matches on the **URL path only** (the `NEXT_PUBLIC_*`
  base URLs are unset, so URLs look like `undefinedsites/<id>/status`). It returns `{ status: 200, data }`,
  and for unknown URLs it rejects with a 404 and logs `[prototype mock-api] no fixture for …` to the browser
  console. **A new screen that calls a new endpoint needs a route here.** Watch the console for that line.
- **Rule lists:** every personalization rule slice reads the same
  `v1/core/sites/<id>/personalizationSettings` URL with a different `?fields=`. The router answers per
  field from `fixtures.personalizationSettings`.
- **Session:** `rules/src/prototype/session.ts` (called from `_app.tsx`) sets the `front-token`
  cookie (user id + avatar initials) and the `siteId` cookie. The fake user is a site-level
  `master` admin, so the shell uses `navlist/navigation-non-superuser.json`.
- **Pages:** no `withSSRInterceptors`. The rules pages are static: `getStaticProps` only sets translations and page
  state. `src/proxy.ts` (the console's auth middleware) and `src/instrumentation.ts` (New Relic)
  were deleted. `_app.tsx` has no Faro, New Relic, ChurnZero or LaunchDarkly.
- **Fixtures:** `rules/src/prototype/fixtures/` holds fictional, realistic data. It is mutable in memory,
  so e.g. Restart update really changes the status. Include empty/loading/error cases when a
  screen needs them.
- **Links to screens that aren't built yet** show the console's own info snackbar
  (`openSnackbarAction('info', …)`) saying it isn't prototyped. Don't leave dead clicks.
- **No secrets, no real endpoints, no customer data** in `rules/`. It is publicly hosted.

### Tweak panel (switching states while reviewing)
A "Prototype" button bottom-right opens `src/prototype/tweaks/TweakPanel.tsx`. It changes what the fake backend
answers and re-fetches, so screens show each state through their real components:
- **Generator status**: Completed (default), Updates paused (Update Paused bar, red "!" in the nav), Running, Failed, etc.
- **Rule lists**: sample rules, or every list empty ("None yet").
- **Network**: fast (0.15 s) or slow (2 s) to see skeletons.
- **Rule requests fail**: rule-list GETs answer 500 (console error snackbar). Never persisted: it turns off on reload.
Other choices persist per browser in `localStorage` (`prototype-tweaks`). An orange dot on the Prototype button means
something differs from the defaults. Add a new state as a field in
`tweaks/tweaks.ts`, read it in `mock-api/router.ts`, and add a control to the panel.

### Checking your work visually
`puppeteer-core` is installed, and Chrome is at `C:/Program Files/Google/Chrome/Application/chrome.exe`.
Screenshot pages at **1440px wide** (the Figma frame width) and compare them with the Figma screenshot
before calling a screen done. Keep screenshot scripts in the scratchpad, not in `rules/`.

---

## 4. Design rules for anything new or changed

- **Reuse before you build.** Look for an existing element/composite in the console first
  (`common/elements`, `common/*`, sibling rule tabs). Copy the closest sibling and adapt it.
- **Colours only from the theme** (`theme.palette.*`, incl. `palette.athos.*`). No raw hex in
  components. No new palette entries unless the user agrees.
- **Typography:** Inter only. Reuse the font sizes/weights already used by the sibling components
  and the theme element overrides.
- **Spacing:** the 8px theme spacing (`theme.spacing(n)`); match neighbouring screens.
- **Icons:** `@mui/icons-material` via `common/elements/Icons`, as the console does.
- **Copy:** put strings in translation JSON (same `personalizationSettings` key style), matching the
  console's tone. No hardcoded user-facing strings in components.
- **Interactive elements** get `data-automationtestid` like the console does.
- **States:** every new view needs loading (existing `PageSkeleton` types), empty
  (`empty-list-box`/`no-data-box`), error (snackbar / error-banner) and success states, using the
  existing components.
- Keep code portable back to the console: 4-space indent, `@/` imports, `styles/*.style.tsx`.
  Engineers should be able to lift a prototype component into the console with minimal edits.

### Global skills vs. this repo
The user-level skills (`prototype`, `design-guidelines`, `sd-layout`, `fm-layout`,
`code-guidelines`, `colors`, `typography` …) assume **Tailwind + App Router + AthosSDShell/AthosFMShell**.
**In this workspace the live console wins** on every technical and visual decision: MUI, pages
router, the console's own shell, `palette.ts`, its theme overrides. Use those skills only for UX
guidance: interaction patterns, states, confirmation/bulk-action behaviour, accessibility,
microcopy, and the idea of building several variants behind a picker when exploring options
(build the picker with MUI under `rules/src/prototype/`).

---

## 5. Hosting (Vercel)

- `rules/` is a self-contained Next.js app: its own `package.json`, `package-lock.json`,
  `tsconfig.json`, `next.config.mjs`. `npm run build` must pass with **no env vars set**. It
  does today. On Vercel, set the project's Root Directory to `rules`.
- Next is **16** (Turbopack, `proxy.ts` instead of middleware). Its docs ship in
  `rules/node_modules/next/dist/docs/`; check them before using a Next API you're unsure of.
- Never import `isomorphic-dompurify` in `rules/`: its jsdom chain needs Node ≥ 22.12 and gave a 500 on every page on
  Vercel (`ERR_REQUIRE_ESM`). `src/utils/html.tsx` uses browser-only `dompurify` instead.
- Don't copy the console's `.env.*`, Dockerfile, cloudbuild, newrelic, husky or CI files.
- Copy the static assets the shell needs (`src/assets/images/logos/*`, `public/favicon.png`) and
  the SVG loader config (`@svgr/webpack`) from `next.config.mjs` if SVG imports are used.

## 6. Commands

```bash
# management-console: read-only. Inspect, never run installs/builds here.
git -C management-console rev-parse --short HEAD    # commit to record when copying

# rules/ (the prototype)
cd rules
npm ci             # Node 24, from the lockfile. If it logs TAR_ENTRY_ERROR, delete node_modules and run it again
npm run dev        # rebuilds translations, then http://localhost:3000
npm run typecheck  # tsc --noEmit over the whole app
npm run build      # must pass before deploying to Vercel
```

Translations are bundled by `scripts/js/build-translations.js` only when `dev`/`build` starts.
After adding or editing a translation JSON while the dev server runs, run
`node scripts/js/build-translations.js` in `rules/`.

Pages:
- `/` → `/personalization-settings/rules-settings`: Recommendation Rules home (Figma 80:5641).
  Its table is the "illustrated" version: a decorative "What happens" diagram per rule type and one colour per group,
  mapped to Material scales in `palette.ts` (`rules-home/group-tones.ts`)
- `/personalization-settings/rules-settings/similarity-settings`: Similarity Settings (Figma 120:2672),
  opened by "Manage" or the "Similarity settings" link on the home page. Laid out as the "shopper view" reference:
  one card per setting with a live preview (example product + similar products in `preview-data.ts`) that reacts to
  the Upsell switch and to ignored categories. Category fixtures are a nested fashion catalog; 9xxxx IDs are promotional
- `/personalization-settings/rules-settings/generator-settings`: Generator Settings (Figma 132:2713), laid out as the
  "split" reference in the Similarity card style: History (one slider + exact box per data source), Quality bar (sample
  pairs kept/dropped) and What counts as similar (rule radios + sample products). Sample data in `generator-settings/preview-data.ts`
- `/personalization-settings/rules-settings/<rule-type>` (excluded-products, inactive-products, boosted-products,
  contextual-groups, blocked-brands, similar-product-rules, cross-sell-product-rules, category-cross-sell-rules,
  brand-cross-sell-rules): one page per rule type, opened by the rule's name, View or Create (`?create=1`) on the home page.
  A "How it works" card in the group colour, then the console's own list and dialogs for that type
- `/personalization-settings/rules-settings/recommendation-updates`: Recommendation Updates (the console's System Status tab,
  redesigned as recommendation-updates-two-columns.html). Update / Cancel / Pull Sales Data really run: the fake backend walks
  a started update through its steps (`fixtures.updateRun`, ~19 s) and finishes a sales pull after a few seconds. The
  Generator status tweak sets any state directly; "No rules yet" also empties the per-rule stats

Navigation: Personalization's sub-nav section "Recommendation rules & settings" (both navlists) links
to all four pages. The Rules leaf shows the total rule count and the Recommendation updates leaf shows a red
"!" when updates are paused or failed (`nav/LeafAdornment.tsx`, driven by the navlist `adornment` field).
New rules pages use `export const getStaticProps = rulesPageProps({ path, featureKey })` from `src/prototype/rules-page-props.ts`
(static, so they load from the CDN and can be prefetched; don't switch a page back to `getServerSideProps`).

## 7. Working agreement

- Before building a screen or a large copy step, state the plan (which console files will be
  copied, what's new, what's mocked) and get a go-ahead.
- Ask targeted questions when something is ambiguous: flows, rule types, data shape, which tab.
- No git commits or pushes unless the user asks.
