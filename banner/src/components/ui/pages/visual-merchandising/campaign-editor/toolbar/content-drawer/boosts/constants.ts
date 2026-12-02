export const BoostSortByOptions:
    {
        [key: string]: string;
    }
    = {
    '=': 'isEqual',
    '!=': 'isNotEqual',
    '': 'isSorted',
    '<': 'isLessThan',
    '>': 'isMoreThan',
    'contains': 'contains'
};

export const MAX_BOOSTS_COUNT = 20;
