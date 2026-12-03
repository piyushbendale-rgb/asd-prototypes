# Banners list page: layout

**Date:** 2026-12-01
**Screen:** Merchandising › Visual Promotions › Banners (the list page)
**Chosen:** Current table, **minus the Fits column**, with **Status shown as a label**
**Archive:** `src/components/ui/pages/visual-promotions/banners/list-variants/archive/` (all rounds, every variant kept)

## Decision

Keep the console's table (`BannersList.tsx`): search, column filters and sorting, thumbnail + name, Status,
Schedule, Used In, Last Updated, Enabled, Options. Remove **Fits** (the placement chips). Its width went to Banner
(+8%), Schedule (+4%), Used In (+2%) and Last Updated (+2%).

**Status is a label (chip), not coloured text**, in the list and the Preview dialog. It is a solid pill (24px tall,
fully rounded, 13px / 400) with white text on every status, restyled from a reference the reviewer liked. Each fill is
the brightest shade of its theme scale where white text still passes AA: Active `green.dark3` (5.1:1), Scheduled
`blue.dark2` (4.6:1), Ended and Disabled the same slate `blueGrey.dark` (5.4:1). Ended was red at first; it is grey now
because an ended banner is not an error. The reference also had a "Broken" state; banners have no such state, so it
was not added.

Follow-up changes the same day, from the reviewer:

- **Header:** Add New Banner sits beside the page title, with a **Knowledge Base** link (new tab) to its left. The
  Redirects-style button bar and its top rule are gone. The link points at the help centre home until a banner
  library article exists (`banners.knowledgeBaseLink`).
- **Search** is on its own row above the table (same size as the table's search). It matches the banner name or a
  campaign that uses it.
- **Columns:** Enabled first, then Status, then Banner. **Type** is no longer a column: it shows under the name with
  its icon, next to the mobile mark. Filtering by type went with the column.
- **Last Updated** shows date and time (`MM/DD/YYYY h:mm A`).
- **Rows** have 12px above and below their content (the console table's cells have 2px).
- **Enabled** is just the toggle: no column header and no "Enabled / Disabled" text beside it, since the Status label
  already says Disabled. The column is 72px. For screen readers each switch is named "Enabled: <banner name>".
- **Status dropdown** beside the search: All statuses (default), Live, Scheduled, Ended, Disabled. It replaces the
  Status column's own filter. With nothing to show it says "No <status> banners right now."
- **The page scrolls, not the table**: the console caps tables at the screen height minus 368px; this table has no cap.
- **Knowledge Base** link is 14px / 500, the same as the button (the console Link inherits the 16px body text).
- **Wording and formats:** "Live" is now **Active** (label, dropdown, Preview). A banner with no dates shows **Always**
  instead of "Now - Forever" (one open end still reads "Now - …" / "… - Forever"). **Last Updated** reads
  "29 Nov, 2026 19:30" (three-letter month, 24-hour). Banner names are semibold (600). "Always" is a step lighter
  (`greyColor.dark`, still AA) so dated schedules stand out.

Where a banner fits is still set and shown on the Add / Edit Banner page (Where It Fits) and in the Preview dialog
("Fits:"). The list no longer filters by placement.

## Why

The reviewer explored three rounds of alternatives and came back to the table. Fits was noise in the list: it's a
property you set once when building the banner, not something you scan for day to day.

## Rejected options

| Round | Variant | Direction | Why it lost |
|---|---|---|---|
| 1 | Gallery | Visual-first cards, status tabs, sort | Fewer banners per screen; drops the table's filters and column sort |
| 1 | Schedule | Grouped by time, rows with a 10-week timeline | Timeline adds little for always-on banners; no column filters |
| 1 | Table + panel | Table plus a details side panel | Squeezes the table on a 13-inch laptop; the console table has no row-click support, so it needed a workaround |
| 2 | Grouped cards | Status sections of big preview cards | Tall page; built on round 1's cards rather than the table |
| 2 | Grouped rows + timeline | Status sections of rows with a wide preview and timeline | As above (round 2 riffed the wrong variant; the reviewer meant the table) |
| 2 | Status board | Four status columns of cards | Narrow columns at 1280; uneven column lengths |
| 3 | Grouped tables / One table with group rows / Large previews | The table split or grouped by status, bigger previews, no Fits | Stopped unfinished: the reviewer decided the plain table minus Fits was enough. One-table grouping also needed workarounds in the console table (row expansion off by default, group labels wrap in the 48px expand column) |

## What would reopen this

- Merchandisers report they can't tell banners apart in the list → round 1 Gallery / round 3 bigger previews.
- Banner scheduling overlaps become a support problem → round 1 Schedule / round 2 timeline rows.
- People keep opening Preview just to see where a banner is used → round 1 Table + panel.

**Draft (added 2026-12-01).** A banner can be a Draft: it never shows on the site, whatever its dates or campaigns.
The list shows it as a light pill (blueGrey.light4 with blueGrey.dark4 text, 12.4:1) so it reads as unfinished
next to the solid pills, and its on/off switch is locked: a draft is finished in the editor (Status: Enabled).
The Status filter has a Draft option. Duplicating a banner now makes a draft in no campaigns.

**Performance and Columns (added 2026-12-02).** The reviewer asked for analytics with the list and a column selector.

Chosen: **one Performance column with a metric switcher, plus a Performance drawer per banner** (alternatives #1 and #4).

- **Performance column:** its header is a small dropdown (Impressions, Clicks, CTR, Revenue; default Impressions,
  remembered per browser). Each cell shows the value, a sparkline of that metric per day, and the change from the
  previous period (green up, red down, grey "New" when the banner wasn't showing before). Sorting sorts by the chosen
  metric; clicking the dropdown doesn't sort. A banner that wasn't showing in the period (scheduled, draft, unused,
  disabled) shows "—" with a tooltip saying why, and sorts below every real number.
- **Performance drawer:** clicking a cell, or **View Performance** in the row's ⋯ menu, opens a 520px right drawer
  (the search preview's facet drawer pattern): name, status, campaigns; the period; four number tiles (Impressions,
  Clicks, CTR, Revenue, each with change) that pick what the chart shows; orders and conversion rate; a bar chart per
  day (the dashboard's daily revenue chart); a by-campaign table; a desktop / phones split; definitions. Footer:
  Edit Banner and Close. Loading skeletons, a failed state with Try again, and two empty states (not used in any
  campaign / not showing in this period).
- **Period:** a dropdown at the right of the toolbar, shared by the list and the drawer. A bare "Last 30 days" didn't
  say what it filtered or which days it meant, so it is labelled **Performance period** (outlined label on the border)
  and each option shows its dates: "Last 30 days · Nov 3 – Dec 2" (7 / 30 / 90 days, default 30, up to and including
  today; the year is added when the range crosses one). Changing it reloads only the numbers.
- **No column selector, no Last Updated.** A Columns button was built and then removed at the reviewer's request; with
  nothing to turn it back on, Last Updated was dropped from the list. The columns are Enabled, Status, Banner,
  Schedule, Used In, Performance, Options, and fit 1280px and up with the console's own cell padding and no sideways
  scroll.

Rejected the same day:

| Variant | Why it lost |
|---|---|
| Two column groups, Details left and Performance right (Impressions, Clicks, CTR, Revenue, Orders, Conv. Rate, Trend), scrolling sideways with Enabled / Status / Banner pinned | Numbers sat off-screen on a laptop; the reviewer said it didn't look good |
| The same two groups squeezed to fit without scrolling (Schedule and Last Updated off by default, tighter cell padding) | Still crowded; the reviewer didn't like the split-table idea at all |
| A Columns button (popover of checkboxes, Reset to default, remembered per browser) | Not wanted: the reviewer asked for it to be removed once the list had a single Performance column |

**Performance, round 2 (2026-12-02, open).** The reviewer still wasn't happy with the one-metric column: you see one
number at a time, most rows show "—" and the tiny sparkline and "New" / "+2%" add noise, and the detail is hidden in a
drawer with nothing saying the cell opens it. Two directions are built side by side, picked in the Prototype panel
(**Banner performance layout**), on the same data:

- **A. All metrics in one cell** (default). The Performance column (280px) shows two lines: "36,008 impressions ·
  1,076 clicks" and "3.0% CTR · $4,197 revenue", numbers in the darker text. No sparkline, no change. A chevron at the
  right says the cell opens the Performance drawer. A banner with no numbers says why instead of "—": Draft, not live /
  Not in any campaign / Turned off / Starts Dec 10 / Didn't show in this period. Sorts by impressions.
- **B. Manage / Performance tabs** (the console's tabs, as on Data Sync). **Manage** is the list with no numbers and no
  period dropdown. **Performance** shows Banner (name, then "Active · 3 campaigns"; no thumbnail so names fit), then
  Impressions, Clicks, CTR, Revenue, Orders, Conv. Rate (right-aligned, each sortable, widths fitted to label + sort
  arrow) and Trend (impressions sparkline + change). It starts sorted by impressions. Banners with no numbers are hidden,
  with a line above the table: "Showing 4 banners that ran in this period. 5 didn't show. Show them". The banner name
  opens the Performance drawer. Search and status carry over between tabs.
- The earlier one-metric switcher is kept in the picker for comparison.

Both fit 1280px with no sideways scroll. The Performance drawer is unchanged.

**Performance, round 3 (2026-12-03, chosen).** The reviewer pointed at a reference prototype and asked for the same
layout and behaviour, in the console's own style. Rounds 1 and 2 (the switcher, A, B) and the Performance drawer are
removed.

- **Performance summary card** above the toolbar: "Performance", a hint, and the labelled period dropdown (with its
  dates). Four tiles, Impressions, Clicks, CTR, Revenue, for every banner together: value, change from the previous
  period (▲ / ▼ and the size, "No change", "New") and a line per day. Selecting a tile switches the table to
  Performance and sorts it by that number, highest first; the tile the table is sorted by is tinted. "Show placements,
  devices and campaigns" opens three breakdowns: CTR by placement (bars against the best one), desktop and mobile
  (clicks split, each side's clicks and CTR, share of impressions from phones, banners shown without a mobile
  version), top 5 campaigns by clicks. Open / closed is remembered per browser. Loading skeletons, a failed state with
  Try again, and a "nothing showed in this period" state.
- **Setup / Performance toggle** in the toolbar (a console button group, the chosen one filled), with "9 banners" at
  the right. It opens on Performance; each browser remembers the last choice.
  - **Setup:** Enabled, Status, Banner, Schedule, Used In, **Last Updated** (back: no numbers here, so it fits),
    Options.
  - **Performance:** Banner, Status (with "Live 7 of 30 days" when it showed for part of the period), Clicks per day
    (a small line), Impressions, Clicks, CTR, Revenue (right-aligned, each with its change under it, sortable), Options.
    A banner with no numbers says why across the number columns ("Starts Dec 10, 2026. No data yet", "Not in any
    campaign, so shoppers don't see it", "Turned off…", "Draft…"). A totals row ("Total, 9 banners") sums the banners
    in the table.
- No per-banner drawer: the row menu is back to Edit, Preview, Delete (Duplicate was removed on 2026-12-03 at the reviewer's request).

What was not taken from the reference: its look (fonts, colours, segmented period buttons, dot status, pencil edit
button). The console's chips, buttons, labelled dropdown and ⋯ menu stay. Its "Views" / "Click rate" names stay
Impressions / CTR, as everywhere else in the console. Placements stay out of the list (decided Dec 1).

**Banner editor, Campaigns step (2026-12-03).** Asked for: "show the table of campaign and toggle to use the banner
for the campaign. campaign can be two type global and local", then "give more width to the section" and "what happens
if there is already banner for this position".

- **Wider on this step:** the builder column is 488px on Details and Content, and up to 800px (60% of the page) on
  Campaigns. The preview keeps the rest.
- **Table:** Use (a switch), Campaign, Type, **In Primary now** (named after the banner's placement), Status. Turning a
  switch on shows the banner in that campaign, in the placement chosen under Where It Fits; it is saved with the
  banner, like the rest of the form. The Attach to Campaign dialog and the remove buttons are gone.
- **Global / Local:** Global is what the console's Campaigns page calls Default Campaigns (`triggerType: 'global'`,
  the whole site). Local is every targeted campaign (search, category / filter, landing page).
- **Toolbar:** one row with the search on the left and the **All / Global / Local** button group (with counts) on
  the right. Choosing Global or Local adds one line saying what that type is. No "Used in N" count (reviewer).
- **Already a banner there (decided: replace, with a confirm).** A campaign shows one banner per placement (inline
  excepted: each inline banner has its own position). The In Primary now cell always shows the banner already there
  as a warning (warning icon and deep orange text), or "Empty". Turning the switch on there asks "Replace Black Friday
  Early Access?" ("Landing page: Black Friday shows one banner in Primary. When you save, this banner takes the place
  of Black Friday Early Access there. Black Friday Early Access itself isn't changed."). After Replace the cell reads
  "Replaces Black Friday Early Access"; switching off undoes it. On save the fake backend takes the other banner out
  of that campaign. The console's campaign editor today stacks every banner in a placement, so this rule is new
  backend behaviour.
- Global campaigns are listed first, then by name; rows don't move when a switch changes. With no placement chosen the
  switches are off-limits. Loading shows skeleton rows; a failed load shows "Couldn't load the campaigns." with Try
  again (the "Banner requests fail" tweak).

**List polish (2026-12-03, reviewer).**

- **Grey stripes:** every second table row is grey, not pale blue: blue is the action colour. Changed in the theme's
  table override, so Banners and Assets both follow.
- **Toolbar:** the Setup / Performance toggle sits at the far right; the "9 banners" count is gone. The toggle and the
  Campaigns step filter are quiet segmented controls (grey outline and text, the chosen one tinted grey-blue), so
  Add New Banner / Save Banner stay the only filled blue buttons.
- **Banner column:** under the name, the type and the placement it fits ("Image · Primary"). The phone mark is gone
  (whether a banner has a mobile version is in the editor and the performance breakdown).
- **Schedule:** one line ("11/27/2026 - 12/27/2026"); the column is wider and the Banner column narrower.

**Cards, tabs and period (2026-12-03, reviewer).**

- **Grey canvas, white cards:** under the page header the Banners page is grey (the editor preview's grey,
  `greyColor.light4`). The Performance summary is one white card; the toolbar and table are a second white card. The
  cards separate the summary, the table and the header.
- **One tab style** (`styles/Segmented.style.ts`) for Setup / Performance, 7 / 30 / 90 days, All / Global / Local and
  the preview's desktop / mobile switch: grey outline and text, the chosen one filled in the dark text colour
  (`primary.main`). Not the action blue, so Add New Banner / Save Banner stay the page's one primary action. (Replaces
  the pale tint from earlier today, which read as faded, and the black device switch.)
- **Period as tabs:** "7 days · 30 days · 90 days" at the right of the summary header, with the dates beside them
  ("Nov 4 – Dec 3"). No "Performance period" label (still the group's accessible name).
- **"Show placements, devices and campaigns"** is in the action blue: it's clickable.

**Final pass (2026-12-03, reviewer).**

- The summary's hint ("All banners, in every campaign. Select a number to sort the table by it.") is gone, and so is
  sorting from the summary: the four numbers are read-only. Sort with the table's own column headers.
- 24px between the page header and the first card, the same as the sides (the limit warning only takes space when
  it shows).
- The Assets page has the same layout: grey canvas under the header, the toolbar and table in a white card.

**Inline banners: a position per campaign (2026-12-03, reviewer).** "When I select the banner type inline, it is very
important to have a position ... it is 2 by 2 ... a 4 grid. The available values are 1, 2 and 3, but you can't start
at 4."

- Turning a campaign on for an Inline banner opens **Choose a position in <campaign>**: the first 12 product
  positions as a 4-column grid (the desktop results grid). A start is offered only where the banner fits in the row
  (a 2-column banner: columns 1-3, so not 4, 8 or 12) and doesn't cover another inline banner of that campaign
  (shown grey, named on hover). Selecting a start fills the tiles the banner covers. The first free position is
  suggested. Agree reads "Use Position 3". A legend: This banner, Another banner, Doesn't fit.
- The table's **In Inline now** cell then reads "Position 3" with **Change** (reopens the grid), plus any other
  inline banners there ("New In: The Linen Edit at 5"), not as a warning: inline banners share a campaign.
- Saved as `BannerCampaignUsage.position` (the console's `Content.config.inlineIndex`, 1-based). The fake backend
  sends each inline banner's position and size in the campaign's `contents[].config` (`inlineSize` is prototype-only).
- Phones have 2 columns; for a banner wider than 2 the dialog says it moves to the nearest row start there.
- The Campaigns step's card title is semibold (600).
