import FilteringType from '@/enums/filetring-type';

//TODO: In future translations for this data should be coming from api
export const facetCollapsed: { [key: string]: string } = {
    true: 'Yes',
    false: 'No'
};

export const fieldType: { [key: string]: string } = {
    integer: 'integer',
    float: 'float',
};

export const filterTypeOptions: { [key: string]: FilteringType } = {
    '1': FilteringType.PINNED,
    '-1': FilteringType.SMART_SORT
};

export const facetSortOptions: {
    [key: string]: {
        key: string;
        value: string;
    }
} = {
    '': { key: '', value: 'Default: Count' },
    alpha: { key: 'alpha', value: 'Alphabetical' },
    count: { key: 'count', value: 'Count' },
    alpha_desc: { key: 'alpha_desc', value: 'Reverse Alphabetical' },
    apparel_sz: { key: 'apparel_sz', value: 'Clothing Sizes' },
    grade: { key: 'grade', value: 'Grade (K-12)' },
    custom: { key: 'custom', value: 'Custom (Advanced)' },
};

export const facetLimitOptions: { [key: string]: string } = {
    '1': '1',
    '2': '2',
    '3': '3',
    '4': '4',
    '5': '5',
    '6': '6',
    '7': '7',
    '8': '8',
    '9': '9',
    '10': '10',
    '15': '15',
    '20': '20',
    '25': '25',
    '50': '50',
    '100': '100',
    '-1': 'Unlimited'
};

export const facetMultipleChoices: { [key: string]: string } = {
    'multiple-union': 'Default: Select Multiple - OR',
    'single': 'Select One',
    'multiple-intersect': 'Select Multiple - AND'
};

export const facetWidgetTypes: { [key: string]: string } = {
    list: 'List',
    grid: 'Grid',
    palette: 'Palette',
    slider: 'Slider',
    hierarchy: 'Hierarchy'
};

export const facetPresets: {
    [key: string]: {
        key: string;
        value: string;
    }
} = {
    '$%01.2f - $%01.2f': { key: '$%01.2f - $%01.2f', value: '$25.35 - $48.50' },
    '%d - %d': { key: '%d - %d', value: '12 - 25' },
    '%01.2f - %01.2f': { key: '%01.2f - %01.2f', value: '13.50 - 18.75' },
    '%01.1f - %01.1f': { key: '%01.1f - %01.1f', value: '8.5 - 12.5' },
    'custom': { key: 'custom', value: 'Custom' }
};

export const facetRanges: { value: string, displayValue: string }[] = [
    {
        value: '[* TO 10]',
        displayValue: 'Less than $10'
    },
    {
        value: '[10 TO 20]',
        displayValue: '$10 to $20'
    },
    {
        value: '[20 TO 40]',
        displayValue: '$20 to $40'
    },
    {
        value: '[40 TO 60]',
        displayValue: '$40 to $60'
    },
    {
        value: '[60 TO 80]',
        displayValue: '$60 to $80'
    },
    {
        value: '[80 TO 100]',
        displayValue: '$80 to $100'
    },
    {
        value: '[100 TO 150]',
        displayValue: '$100 to $150'
    },
    {
        value: '[150 TO 200]',
        displayValue: '$150 to $200'
    },
    {
        value: '[200 TO 300]',
        displayValue: '$200 to $300'
    },
    {
        value: '[300 TO 400]',
        displayValue: '$300 to $400'
    },
    {
        value: '[400 TO 500]',
        displayValue: '$400 to $500'
    },
    {
        value: '[500 TO 750]',
        displayValue: '$500 to $750'
    },
    {
        value: '[750 TO 1000]',
        displayValue: '$750 to $1000'
    },
    {
        value: '[1000 TO 1500]',
        displayValue: '$1000 to $1500'
    },
    {
        value: '[1500 TO 2000]',
        displayValue: '$1500 to $2000'
    },
    {
        value: '[2000 TO *]',
        displayValue: 'More than $2000'
    }
];

export const facetHierarchyDelimiters: string[] = ['/', '>', '~', ':', ',', '#'];

export const unlimitedMaxValue: string = '-1';

export const dynamicSortingOrder: { [key: string]: string } = {
    densityDesc: 'Product Count',
    labelAsc: 'Alphabetical (A-Z)',
    labelDesc: 'Alphabetical (Z-A)'
};

export const prefixDefaultFacetLimit = 'Default:';
