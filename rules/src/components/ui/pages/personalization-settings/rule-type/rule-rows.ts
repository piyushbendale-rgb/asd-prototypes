// PROTOTYPE: new — turns each rule type's console data into the rows of the rule type page's table, and
// wires edit and delete to the console's own actions (the same ones each type's MenuAction.tsx dispatches),
// so the console's create/edit dialogs and its stores keep doing the work.
import { RootState, useAppSelector, useTranslation } from '@/store';
import { getWindowItem } from '@/store/windowStore';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { AdvancedRule, BasicRule, RuleStructure } from '@/models/PersonalizationSettings';
import { RuleTypeKey } from '@/components/ui/pages/personalization-settings/rules-home/rule-types';
import { removeBoostRuleAction, setCurrentBoostRuleAction, setFormAction as setBoostFormAction } from '@/store/personalization-settings-boost-rules/action';
import {
    removeExcludedRuleAction, removeInactiveRuleAction, setCurrentExcludedRuleAction, setCurrentInactiveRuleAction,
    setFormAction as setExcludedFormAction, setInactiveRulesFormAction
} from '@/store/personalization-settings-global-exclusions/action';
import {
    removeBlockedBrandAction, removeBoostedBrandAction, setBlockedBrandsFormAction, setBoostedBrandsFormAction,
    setCurrentBlockedBrandAction, setCurrentBoostedBrandAction
} from '@/store/personalization-settings-brand-rules/action';
import {
    removeSimilarProductRuleAction, setCurrentSimilarProductRuleAction, setSimilarProductRulesFormAction
} from '@/store/personalization-settings-similar-product-rules/action';
import {
    removeCrossSellProductRuleAction, setCrossSellProductRulesFormAction, setCurrentCrossSellProductRuleAction
} from '@/store/personalization-settings-cross-sell-product-rules/action';
import { removeCategoryRuleAction, setCategoryRulesFormAction, setCurrentCategoryRuleAction } from '@/store/personalization-settings-category-rules/action';

export type RuleRow = {
    id: string;
    name: string;
    // Second line: the condition (condition rules) or what the rule pins and blocks (seed rules).
    detail: string;
    // Shown as a small tag after the name, e.g. "High boost".
    tag?: string;
    // Products matched (condition rules) or how many items the rule picks (seed rules). undefined = unknown.
    metric?: number;
    search: string;
};

// Contextual groups keep the console's drag-and-drop editor, so they have no table.
export type TableRuleTypeKey = Exclude<RuleTypeKey, 'contextualGroups' | 'similaritySettings'>;

export const TABLE_RULE_TYPES: Array<TableRuleTypeKey> = [
    'excludedProducts', 'inactiveProducts', 'boostedProducts', 'blockedBrands',
    'similarProductRules', 'crossSellProductRules', 'categoryCrossSellRules', 'brandCrossSellRules',
];

export const isTableRuleType = (key: RuleTypeKey): key is TableRuleTypeKey => (TABLE_RULE_TYPES as Array<RuleTypeKey>).includes(key);

// What the second column counts, and whether the search reads conditions or seeds.
export const METRIC_LABEL_KEY: Record<TableRuleTypeKey, string> = {
    excludedProducts: 'columnProductsMatched',
    inactiveProducts: 'columnProductsMatched',
    boostedProducts: 'columnProductsMatched',
    blockedBrands: 'columnBlocked',
    similarProductRules: 'columnPinned',
    crossSellProductRules: 'columnPinned',
    categoryCrossSellRules: 'columnRecommended',
    brandCrossSellRules: 'columnRecommended',
};

export const CONDITION_RULE_TYPES: Array<TableRuleTypeKey> = ['excludedProducts', 'inactiveProducts', 'boostedProducts'];

// Seed rule types have Import, Export and Delete all in the console's list header; condition rule types have none.
export type ListTool = 'import' | 'export' | 'purge';
export const LIST_TOOLS: Array<ListTool> = ['import', 'export', 'purge'];
export const hasListTools = (key: TableRuleTypeKey) => !CONDITION_RULE_TYPES.includes(key);
// How to find each tool's button in the console's (hidden) list: by its icon.
export const LIST_TOOL_ICON: Record<ListTool, string> = {
    import: 'FileUploadOutlinedIcon',
    export: 'FileDownloadOutlinedIcon',
    purge: 'LocalFireDepartmentOutlinedIcon',
};

/* ---------- Conditions as one line, the way the mock-up writes them: ss_in_stock = 0 ---------- */

// The form saves symbols; some stored rules use words ("equals"), so both read the same.
const operatorText: Record<string, string> = {
    '=': '=', 'equals': '=', '!=': '≠', 'notEquals': '≠', 'not_equals': '≠',
    '>': '>', 'greaterThan': '>', '<': '<', 'lessThan': '<', 'contains': 'contains',
};

const isAdvanced = (rule: RuleStructure): rule is AdvancedRule => 'sets' in rule;

export const conditionText = (rule: RuleStructure | undefined, nested = false): string => {
    if (!rule) return '';
    if (isAdvanced(rule)) {
        const parts = rule.sets.map((set) => conditionText(set, true)).filter(Boolean);
        if (!parts.length) return '';
        const joined = parts.join(rule.setType === 'any' ? ' OR ' : ' AND ');
        if (rule.setType === 'none') return `NOT (${joined})`;
        return nested && parts.length > 1 ? `(${joined})` : joined;
    }
    const basic = rule as BasicRule;
    if (!basic.field) return '';
    const operands = (basic.operand as Array<string | number>).map(String);
    if (basic.operator === 'between') return `${basic.field} between ${operands[0] ?? ''} and ${operands[1] ?? ''}`;
    return `${basic.field} ${operatorText[basic.operator] ?? basic.operator} ${operands.join(' or ')}`;
};

const statFor = (stats: Array<{ name: string; value: number }> | undefined, name: string) =>
    stats?.find((s) => s.name === name)?.value;

const EMPTY_LOOKUP = {};

/* ---------- Rows per rule type ---------- */

export const useRuleRows = (key: TableRuleTypeKey): Array<RuleRow> => {
    const { translations } = useTranslation();
    const t = translations.personalizationRuleType!;
    const globalExclusions = useAppSelector((state: RootState) => state.personalizationSettingsGlobalExclusionsState.globalExclusions);
    const boostRules = useAppSelector((state: RootState) => state.personalizationSettingsBoostRulesState.boostRules);
    const brandRules = useAppSelector((state: RootState) => state.personalizationSettingsBrandRulesState.brandRules);
    const similarProductRules = useAppSelector((state: RootState) => state.personalizationSettingsSimilarProductRulesState.similarProductRules);
    const crossSellProductRules = useAppSelector((state: RootState) => state.personalizationSettingsCrossSellProductRulesState.crossSellProductRules);
    const categoryRules = useAppSelector((state: RootState) => state.personalizationSettingsCategoryRulesState.categoryRules);
    const exclusionStats = useAppSelector((state: RootState) => state.boostAdminState.status.exclusionStats);
    const products = (useSyncExternalWindowStore('personalizationProductLookupResults') ?? EMPTY_LOOKUP) as Record<string, { name?: string }>;
    const categories = (getWindowItem('personalizationCategories') ?? []) as Array<{ categoryId: string; name: string }>;

    const productName = (id: string) => products[id]?.name ?? id;
    const categoryName = (id: string) => categories.find((c) => c.categoryId === id)?.name ?? id;
    const picks = (pinned: Array<string>, blocked: Array<string>, pinLabel: string) => [
        pinned.length ? `${pinLabel}: ${pinned.join(', ')}` : '',
        blocked.length ? `${t.blocks}: ${blocked.join(', ')}` : '',
    ].filter(Boolean).join(' · ');
    const searchOf = (...parts: Array<string>) => parts.join(' ').toLowerCase();

    switch (key) {
        case 'excludedProducts':
        case 'inactiveProducts': {
            const rules = (key === 'excludedProducts' ? globalExclusions?.exclusionRules : globalExclusions?.inactiveRules) ?? [];
            const stats = key === 'excludedProducts' ? exclusionStats?.globalExclusions : exclusionStats?.inactiveProducts;
            return rules.map((rule) => {
                const detail = conditionText(rule);
                return { id: rule.name, name: rule.name, detail, metric: statFor(stats, rule.name), search: searchOf(rule.name, detail) };
            });
        }
        case 'boostedProducts':
            return (boostRules?.rules ?? []).map((rule) => {
                const detail = conditionText(rule.rule);
                const tag = rule.level ? t.boostLevel.replace('__level__', rule.level.charAt(0).toUpperCase() + rule.level.slice(1).toLowerCase()) : undefined;
                return { id: rule.name, name: rule.name, detail, tag, metric: statFor(exclusionStats?.boostRules, rule.name), search: searchOf(rule.name, detail) };
            });
        case 'blockedBrands':
            return (brandRules?.rules ?? []).filter((rule) => rule.blocked?.length > 0).map((rule) => {
                const detail = picks([], rule.blocked, '');
                return { id: rule.seed, name: rule.seed, detail, metric: rule.blocked.length, search: searchOf(rule.seed, detail) };
            });
        case 'brandCrossSellRules':
            return (brandRules?.rules ?? []).filter((rule) => rule.boosted?.length > 0).map((rule) => {
                const detail = picks(rule.boosted.map((b) => `${b.id} (${b.min}–${b.max})`), [], t.recommends);
                return { id: rule.seed, name: rule.seed, detail, metric: rule.boosted.length, search: searchOf(rule.seed, detail) };
            });
        case 'similarProductRules':
        case 'crossSellProductRules': {
            const rules = (key === 'similarProductRules' ? similarProductRules?.rules : crossSellProductRules?.rules) ?? [];
            return rules.map((rule) => {
                const name = productName(rule.seed);
                const detail = picks(rule.boosted.map(productName), rule.blocked.map(productName), t.pins);
                return { id: rule.seed, name, detail, metric: rule.boosted.length, search: searchOf(name, rule.seed, detail) };
            });
        }
        case 'categoryCrossSellRules':
            return (categoryRules?.rules ?? []).map((rule) => {
                const name = categoryName(rule.seed);
                const detail = picks(rule.boosted.map((b) => categoryName(b.id)), rule.blocked.map(categoryName), t.recommends);
                return { id: rule.seed, name, detail, metric: rule.boosted.length, search: searchOf(name, rule.seed, detail) };
            });
        default:
            return [];
    }
};

/* ---------- Edit and delete: the console's own actions per rule type ---------- */

type Thunk = ReturnType<typeof removeBoostRuleAction>;
type RuleActions = {
    edit: Array<(id: string) => unknown>;
    remove: (id: string) => Thunk;
    // personalizationSettings translation keys for the console's own delete dialog.
    dialog: { title: string; cancel: string; confirm: string; text: string };
};

const dialogKeys = (prefix: string, seed = false) => ({
    title: `${prefix}Delete${seed ? 'Seed' : ''}DialogTitle`,
    cancel: `${prefix}Delete${seed ? 'Seed' : ''}CancelLabel`,
    confirm: `${prefix}Delete${seed ? 'Seed' : ''}DialogActionButtonDeleteLabel`,
    text: `${prefix}DeleteDialogConfirmationText`,
});

const OPEN_EDIT = { type: 'OPEN_EDIT_FORM' } as const;

export const RULE_ACTIONS: Record<TableRuleTypeKey, RuleActions> = {
    excludedProducts: {
        edit: [(id) => setCurrentExcludedRuleAction(id), () => setExcludedFormAction(OPEN_EDIT)],
        remove: (id) => removeExcludedRuleAction(id) as Thunk,
        dialog: dialogKeys('globalExcludedRules'),
    },
    inactiveProducts: {
        edit: [(id) => setCurrentInactiveRuleAction(id), () => setInactiveRulesFormAction(OPEN_EDIT)],
        remove: (id) => removeInactiveRuleAction(id) as Thunk,
        dialog: dialogKeys('globalInactiveRules'),
    },
    boostedProducts: {
        edit: [(id) => setCurrentBoostRuleAction(id), () => setBoostFormAction(OPEN_EDIT)],
        remove: (id) => removeBoostRuleAction(id),
        dialog: dialogKeys('globalBoostedRules'),
    },
    blockedBrands: {
        edit: [(id) => setCurrentBlockedBrandAction(id), () => setBlockedBrandsFormAction(OPEN_EDIT)],
        remove: (id) => removeBlockedBrandAction(id) as Thunk,
        dialog: dialogKeys('globalBlockedBrands'),
    },
    similarProductRules: {
        edit: [(id) => setCurrentSimilarProductRuleAction(id), () => setSimilarProductRulesFormAction(OPEN_EDIT)],
        remove: (id) => removeSimilarProductRuleAction(id) as Thunk,
        dialog: dialogKeys('similarRules', true),
    },
    crossSellProductRules: {
        edit: [(id) => setCurrentCrossSellProductRuleAction(id), () => setCrossSellProductRulesFormAction(OPEN_EDIT)],
        remove: (id) => removeCrossSellProductRuleAction(id) as Thunk,
        dialog: dialogKeys('crossSellRulesProductRules'),
    },
    categoryCrossSellRules: {
        edit: [(id) => setCurrentCategoryRuleAction(id), () => setCategoryRulesFormAction(OPEN_EDIT)],
        remove: (id) => removeCategoryRuleAction(id) as Thunk,
        dialog: dialogKeys('crossSellRulesCategoryRules'),
    },
    brandCrossSellRules: {
        edit: [(id) => setCurrentBoostedBrandAction(id), () => setBoostedBrandsFormAction(OPEN_EDIT)],
        remove: (id) => removeBoostedBrandAction(id) as Thunk,
        dialog: dialogKeys('crossSellRulesBrandRules'),
    },
};
