export const defaultPrecision = 'all';
export const defaultBundlePrecision = 'no-fill';

export const filterRuleInitialValue = {
    'field': '',
    'operator': '',
    'operand': []
};

export const stringFieldOperators = [
    '=',
    '!=',
];

export const numericFieldOpeators = [
    '=',
    '!=',
    '>',
    '<',
    'between'
];


export const BoostSortByOptions: { [key: string]: string } = {
    '=': 'isEqual',
    '!=': 'isNotEqual',
    '': 'isSorted',
    '<': 'isLessThan',
    '>': 'isMoreThan'
};

export const BoostSortByOptionsDynamic: { [key: string]: string } = {
    '': 'isSorted',
};

export const MAX_BOOSTS_COUNT = 20;

// Each step's key doubles as its FormData field name, so a step is
// "complete" once values[stepKey] is set.
export const StepKey = {
    PLACEMENT: 'placement',
    RECOMMENDATION_TYPE: 'recType',
    CUSTOM_TYPE: 'customType',
    TRENDING_TYPE: 'trendingType'
} as const;

// The recommendation type step branches: most recTypes end the wizard there,
// but Custom and Trending each need one more step to pick their sub-type.
export const getStepPath = (recType: string, recTypes: Record<string, string>): string[] => {
    const basePath = [StepKey.PLACEMENT, StepKey.RECOMMENDATION_TYPE];

    if (recType === recTypes.CUSTOM) return [...basePath, StepKey.CUSTOM_TYPE];
    if (recType === recTypes.TRENDING) return [...basePath, StepKey.TRENDING_TYPE];

    return basePath;
};

export const defaultBoostConfig = {
    'rules': []
};
