import { SvgIconComponent } from '@mui/icons-material';
import ShowChart from '@mui/icons-material/ShowChart';
import JoinInner from '@mui/icons-material/JoinInner';
import VisibilityOffOutlined from '@mui/icons-material/VisibilityOffOutlined';

// PROTOTYPE: new for the Recommendation Rules home page (Figma 80:5641).

export type ShownIn = 'global' | 'similar' | 'crossSell';

export type RuleTypeKey =
    | 'excludedProducts'
    | 'inactiveProducts'
    | 'boostedProducts'
    | 'contextualGroups'
    | 'blockedBrands'
    | 'similarProductRules'
    | 'crossSellProductRules'
    | 'categoryCrossSellRules'
    | 'brandCrossSellRules'
    | 'similaritySettings';

export type RuleType = {
    key: RuleTypeKey;
    shownIn: Array<ShownIn>;
    useCaseCount: number;
    // Rule types without a list (settings screens) show "Manage" instead of View/Create and no count.
    isSettings?: boolean;
};

export type RuleGroupIcon = SvgIconComponent | 'keep' | 'instantMix';

export type RuleGroup = {
    key: 'groupHideProducts' | 'groupRankHigher' | 'groupShownTogether' | 'groupExactRecommendations' | 'groupFineTune';
    icon: RuleGroupIcon;
    ruleTypes: Array<RuleType>;
};

export const ruleGroups: Array<RuleGroup> = [
    {
        key: 'groupHideProducts',
        icon: VisibilityOffOutlined,
        ruleTypes: [
            { key: 'excludedProducts', shownIn: ['global'], useCaseCount: 2 },
            { key: 'inactiveProducts', shownIn: ['global'], useCaseCount: 2 },
        ]
    },
    {
        key: 'groupRankHigher',
        icon: ShowChart,
        ruleTypes: [
            { key: 'boostedProducts', shownIn: ['global'], useCaseCount: 2 },
        ]
    },
    {
        key: 'groupShownTogether',
        icon: JoinInner,
        ruleTypes: [
            { key: 'contextualGroups', shownIn: ['global'], useCaseCount: 3 },
            { key: 'blockedBrands', shownIn: ['similar', 'crossSell'], useCaseCount: 2 },
        ]
    },
    {
        key: 'groupExactRecommendations',
        icon: 'keep',
        ruleTypes: [
            { key: 'similarProductRules', shownIn: ['similar'], useCaseCount: 2 },
            { key: 'crossSellProductRules', shownIn: ['crossSell'], useCaseCount: 2 },
            { key: 'categoryCrossSellRules', shownIn: ['crossSell'], useCaseCount: 2 },
            { key: 'brandCrossSellRules', shownIn: ['crossSell'], useCaseCount: 2 },
        ]
    },
    {
        key: 'groupFineTune',
        icon: 'instantMix',
        ruleTypes: [
            { key: 'similaritySettings', shownIn: [], useCaseCount: 2, isSettings: true },
        ]
    }
];
