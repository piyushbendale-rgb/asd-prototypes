export const MARKETING_PROVIDERS = {
    'dotdigital': 'dotdigital',
    'klaviyo': 'klaviyo',
    'yotpo': 'yotpo',
    'cordial': 'cordial',
    'omnisend': 'omnisend'
};

export const defaultPrecision = 'all';
export const defaultBreakPoint = '600px';
export const defaultDesktopRecsPerRow = 4;
export const defaultDesktopNumberOfRows = 1;
export const defaultDesktopCellPadding = '0px';
export const defaultMobileRecsPerRow = 2;
export const defaultMobileNumberOfRows = 2;
export const defaultMobileCellPadding = '0px';
export const defaultBoostConfig = {
    'rules': []
};

export const defaultLayoutSettings = {
    mobileBreakPoint: defaultBreakPoint,
    desktop: {
        recsPerRow: defaultDesktopRecsPerRow,
        numRows: defaultDesktopNumberOfRows,
        cellPadding: defaultDesktopCellPadding
    },
    mobile: {
        recsPerRow: defaultMobileRecsPerRow,
        numRows: defaultMobileNumberOfRows,
        cellPadding: defaultMobileCellPadding
    }
};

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

export const MAX_BOOSTS_COUNT = 20;

// Each step's key doubles as its FormData field name, so a step is
// "complete" once values[stepKey] is set.
export const StepKey = {
    PROVIDER: 'emailServiceProvider',
    CAMPAIGN_TYPE: 'emailType',
    RECOMMENDATION_TYPE: 'recType',
    TRENDING_TYPE: 'trendingType'
} as const;

// The recommendation type step branches: most recTypes end the wizard there,
// but Trending needs one more step to pick its sub-type.
export const getStepPath = (recType: string, recTypes: Record<string, string>): string[] => {
    const basePath = [StepKey.PROVIDER, StepKey.CAMPAIGN_TYPE, StepKey.RECOMMENDATION_TYPE];

    if (recType === recTypes.TRENDING) return [...basePath, StepKey.TRENDING_TYPE];

    return basePath;
};
