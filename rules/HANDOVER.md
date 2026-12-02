# Dev handover: Recommendation rules & settings

This is the spec engineers build from. Two companion files are **generated**. Don't edit them by hand:

- [`handover/code-map.md`](handover/code-map.md): every file sorted into *lift as-is*, *lift with edits*, *reconcile*,
  *never lift* and *removed*, plus the copy (translation) changes.
- [`handover/api-contract.md`](handover/api-contract.md): every request the screens make, where the console already
  calls it, and a sample response.

Regenerate them with `npm run handover` (needs `../management-console` next to `rules/`, or `CONSOLE_DIR=<path>`).

| | |
|---|---|
| Status | **Draft**: not frozen yet |
| Prototype (Vercel) | _TODO: add the Vercel URL_ |
| Figma | _TODO: add the file link_ (frames 80:5641, 120:2672, 132:2713) |
| Frozen at | _TODO: git tag, e.g. `handover-rules-v1`_ |
| Console base | `01ecf895d` (see `COPIED_FROM_CONSOLE.md`) |
| Design owner | _TODO_ |
| Eng owner (FE / BE) | _TODO_ |

---

## How to hand over

1. **Freeze.** PM and design sign off each screen below as *Ready*, *Needs changes* or *Exploratory*. Only *Ready*
   screens are built.
2. **Prep.** Refresh the copied files against the console's current `HEAD` if it moved (the code map warns about
   drift), then run `npm run typecheck`, `npm run build` and `npm run handover`. Commit, then tag
   (`git tag handover-rules-v1`). Fill in the table above.
3. **Walkthrough, 45 minutes** with FE, BE and QA. Click through the Vercel link and show every state from the
   *States* tables using the **Prototype** button (bottom right). Go through `api-contract.md` and the open questions.
4. **Tickets.** Split the work into FE lift (code map groups 1–2), FE reconcile (group 3), BE (anything marked
   **NEW** in the API contract, plus the static-data rows), and permissions or flags.
5. **Build.** Design reviews the PRs. QA compares the console build with the prototype side by side at 1440px wide.
   The *States* tables are the acceptance criteria.
6. **After the tag,** prototype changes go in the [Changelog](#changelog), never as silent edits. When the feature
   ships, freeze the prototype at the last tag.

### Ground rules for engineers

- **Don't merge the prototype.** Lift files by path, using the code map. Nothing under `src/prototype/` ships.
- **Fixtures aren't a contract.** Every sample in `api-contract.md` was made up for the prototype. Backend confirms
  each shape before FE codes against it.
- **The screens reuse the console's own pieces.** Thunks, slices, dialogs, forms and validation come from
  `rules-settings/**` unchanged. The new code arranges them differently and adds previews. It doesn't replace
  the business logic.

---

## Screens

All new screens live under `src/components/ui/pages/personalization-settings/`, with routes under
`src/pages/personalization-settings/rules-settings/`. Copy is in
`src/translations/en-us/features/personalization/personalization*.json`. To see each state, open the
**Prototype** panel and set the controls named in the *How to see it* column.

### 1. Recommendation Rules (home)

| | |
|---|---|
| Route | `/personalization-settings/rules-settings` (replaces the tabbed page) |
| Code | `rules-home/` |
| Figma | 80:5641 (table built as the "illustrated" reference) |
| Sign-off | _TODO_ |

**What it's for:** one place to see every rule type, what each one does, and how many rules it has.

**Flows**
- Rule types are grouped (Hide products, Rank higher, Shown together, Exact recommendations, Fine-tune). Each row
  shows a "What happens" diagram, where it applies (Global, Similar, Cross-sell) and its rule count.
- Clicking a rule's name or **View** opens its rule type page. **Create** opens the same page with `?create=1`.
- **Similarity settings** shows **Manage**, which opens Similarity Settings.
- Search filters the rows. The update status bar uses the console's `StartUpdateButton` and Cancel.

**States**

| State | How to see it |
|---|---|
| Loading | Network → Slow |
| Rules present (default) | Defaults |
| No rules | Rule lists → None yet |
| Rule list request fails | Rule requests fail (error snackbar) |
| Updates paused bar | Generator status → Updates paused. The bar's action isn't prototyped yet (info snackbar) |
| Update running / failed | Generator status → Running / Failed |

### 2. Rule type page (9 types)

| | |
|---|---|
| Route | `/personalization-settings/rules-settings/<slug>`: `excluded-products`, `inactive-products`, `boosted-products`, `contextual-groups`, `blocked-brands`, `similar-product-rules`, `cross-sell-product-rules`, `category-cross-sell-rules`, `brand-cross-sell-rules` |
| Code | `rule-type/`, `rules-home/rule-type-parts.tsx` |
| Sign-off | _TODO_ |

**What it's for:** working with one rule type's list.

**Flows**
- A "How it works" card in the group's colour, with the same diagram as the home table and a **Know more** link.
- The rules table: search, then one row per rule with edit and delete. These use the console's own dialogs and
  actions for that type (`rule-rows.ts` maps each type onto them).
- `?create=1` opens the console's create form for the type on load.
- Blocked brands and brand cross-sell both read `brandRules` and split it the same way the console's
  `BoostedBrandRules` does.

**States**

| State | How to see it |
|---|---|
| Loading | Network → Slow |
| Empty list | Rule lists → None yet |
| Load error | Rule requests fail |
| Create / edit / delete | Use the row actions. Changes stay in memory until reload |
| Large list | Brand rules has 3,339 rows and cross-sell products 3,300 (default fixtures) |

### 3. Similarity Settings

| | |
|---|---|
| Route | `/personalization-settings/rules-settings/similarity-settings` |
| Code | `similarity-settings/` |
| Figma | 120:2672 (laid out as the "shopper view" reference) |
| Sign-off | _TODO_ |

**What it's for:** the two settings that shape "similar products": the **Upsell** filter and **Ignored categories**.

**Flows**
- Each setting is a card with a live preview of an example product and its similar products. The preview
  reacts as the setting changes.
- Upsell switch: saves straight away (`createOrUpdateUpsellFilterEnabledAction`), with a spinner while saving.
- Ignored categories: one switch per category saves on its own. **Ignore all** and **Include all** act on the
  categories currently shown by the search. Category IDs starting with 9 are promotional.

**States**

| State | How to see it |
|---|---|
| Loading | Network → Slow (table skeleton) |
| Saving a row | Toggle any category |
| Save fails | Not reachable from the panel (the panel only fails reads). Code path: error snackbar |

**Needs backend:** the previews read `similarity-settings/preview-data.ts`, which is fixed sample data. See the
open questions.

### 4. Generator Settings (admin only)

| | |
|---|---|
| Route | `/personalization-settings/rules-settings/generator-settings` |
| Code | `generator-settings/` |
| Figma | 132:2713 (laid out as the "split" reference) |
| Sign-off | _TODO_ |

**What it's for:** tuning how the generator builds recommendations.

**Flows**
- **History:** one slider plus an exact-number box per data source (sales months, click-stream weeks, search weeks …).
- **Quality bar:** the two minimum thresholds, with sample pairs shown as kept or dropped.
- **What counts as similar:** rule radios, with the sample products each rule accepts.
- Values that differ from the default show a "Changed · default X" line. Save, Discard (confirm dialog) and
  Restore default use the console tab's own thunks and validation.

**States**

| State | How to see it |
|---|---|
| Loading | Network → Slow (form skeleton) |
| Changed values | Defaults (the fixture changes sales months, search weeks and the click-stream rule) |
| Validation error | Type a value out of range, then save (error banner, page scrolls to it) |
| Unsaved changes | Edit, then leave or Discard (confirm dialog) |
| Hidden for non-admins | Turn off "Signed in as admin" (nav leaf disappears) |

**Needs backend:** the previews read `generator-settings/preview-data.ts`, which is fixed sample data.

### 5. Recommendation Updates

| | |
|---|---|
| Route | `/personalization-settings/rules-settings/recommendation-updates` |
| Code | `recommendation-updates/` |
| Reference | `recommendation-updates-two-columns.html` (replaces the console's System Status tab) |
| Sign-off | _TODO_ |

**What it's for:** whether recommendations are up to date, starting or cancelling an update, and pulling sales data.

**Flows**
- **Latest update:** a status pill and the pipeline steps (Queued → Pulling data → Generating → Completed), with
  **Update** and **Cancel**. Polling, `StartUpdateButton` and the cancel action are the console's.
- **Pull sales data:** the console's confirm dialog, then queued, running and finished.
- **Catalog:** available, excluded and non-visible products, from overall stats.
- Stats tables for boosted, excluded, inactive and contextual groups, sortable and paged. **All stats** opens the
  console's dialog.

**States**

| State | How to see it |
|---|---|
| Loading | Network → Slow |
| Each generator status | Generator status → any option (Completed, Paused, Queued, Running, Cancelling, Cancelled, Failed ×2, Unknown) |
| Live update run | Click **Update**. It walks through the steps in about 19 s |
| Sales pull | **Pull sales data**, then confirm. Finishes in about 7 s |
| No rules | Rule lists → None yet (stats empty) |

### Shell changes (all screens)

- Personalization's sub-nav section **"Settings"** becomes **"Recommendation rules & settings"**, with the leaves
  Rules, Similarity, Generator settings (admin only) and Recommendation updates. This changes both navlists and
  `navigation.json`.
- New navlist field `adornment` (`models/Navigation.ts`), drawn by `nav/LeafAdornment.tsx`:
  - **Rules** shows the total rule count.
  - **Recommendation updates** shows a red "!" when updates are paused or failed.

---

## Open questions

| # | Question | Why it matters | Owner | Answer |
|---|---|---|---|---|
| 1 | Where does preview data come from for Similarity and Generator Settings? Options: a new endpoint returning generator output for one sample product, using a real product from the catalog, or dropping the previews | Today it's fixed sample data. The previews are the main idea of both screens | BE + Design | |
| 2 | The nav **Rules** count loads all 7 rule lists from the shell (on every page, if they aren't loaded yet). Add a count endpoint, or show the count only on the rules pages? | Brand rules alone can be thousands of rows | BE + FE | |
| 3 | Does the real status endpoint report `QueuedForOrchestration` → `RunningExtractor` → `RunningGenerator` in that order, often enough for the pipeline steps to show? | The Latest update card is built around those steps (`recommendation-updates/status.tsx`) | BE | |
| 4 | What should the **Updates paused** bar's action do? | Not prototyped; the button shows an info snackbar | PM | |
| 5 | Which help article goes with each rule type? | Every **Know more** link uses the general Personalization Settings article | PM / Docs | |
| 6 | Old links to `/personalization-settings/rules-settings?tab=…`, e.g. spotlight search (`spotlight-navigation/index.json` links `?tab=system-status`). Redirect to the new pages? | Without it, the spotlight entry lands on the new home instead of Recommendation updates | FE | |
| 7 | Admin-only Generator Settings: the console gates the tab on superuser. The prototype gates the leaf on `isAdminOnly` plus a review toggle. Which permission is it really? | `RenderLeaf.tsx` has a prototype-only `useTweak('isAdmin')` that must not ship | PM + FE | |
| 8 | Are the 9 rule types and the 5 groups on the home page final, including the names? | They drive the routes (slugs) and the copy | PM | |

## Not prototyped

- The **Updates paused** bar's action (question 4).
- Save failures on Similarity and Generator Settings can't be triggered from the panel. The error paths are in the
  code but haven't been reviewed visually.
- Superuser-only views beyond Generator Settings.

## Changelog

Changes after the handover tag go here, newest first, each with the date and the screens it touches.

| Date | Change | Screens |
|---|---|---|
| | | |
