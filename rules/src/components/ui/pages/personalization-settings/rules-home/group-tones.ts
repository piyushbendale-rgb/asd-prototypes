import theme from '@/components/theme';
import { RuleGroup } from '@/components/ui/pages/personalization-settings/rules-home/rule-types';

// PROTOTYPE: new — one colour per rule group for the illustrated rules table (reference:
// rules-settings-illustrated.html). The reference picks OKLCH hues; these are the nearest Material
// scales in palette.ts, so nothing new enters the palette.
//   tint  = group header wash + row hover      soft = icon tile, removed/pinned tiles, tag border
//   mid   = hover bar, tile borders            solid = boosted tile, "+" mark
//   deep  = group title, tag text (≥ 4.5:1 on white and on tint)
export type GroupTone = { tint: string; soft: string; mid: string; solid: string; deep: string };

const { red, orange, amber, yellow, deepOrange, deepPurple, teal, blue } = theme.palette;

export const groupTones: Record<RuleGroup['key'], GroupTone> = {
    groupHideProducts: { tint: red.light5, soft: red.light4, mid: red.light2, solid: red.main, deep: red.dark4 },
    // The reference hue is amber. orange.light5 (#FFE0B2) is a step darker than the other hues' light5 and
    // deepOrange.light5 reads as pink next to the red group, so the wash is yellow.light5 and the tiles amber.
    groupRankHigher: { tint: yellow.light5, soft: amber.light5, mid: orange.light2, solid: orange.main, deep: deepOrange.dark4 },
    groupShownTogether: { tint: deepPurple.light5, soft: deepPurple.light4, mid: deepPurple.light3, solid: deepPurple.main, deep: deepPurple.dark4 },
    groupExactRecommendations: { tint: teal.light5, soft: teal.light4, mid: teal.light2, solid: teal.main, deep: teal.dark4 },
    groupFineTune: { tint: blue.light5, soft: blue.light4, mid: blue.light2, solid: blue.main, deep: blue.dark4 },
};
