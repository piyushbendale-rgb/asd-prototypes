import { Translations } from '@/store/translations/translation-types';

export const getPrecisionMarks = (translations: Partial<Translations>, recType: string) => {
    return [
        {
            value: 0,
            apiValue: 'curated',
            name: 'curated',
        },
        {
            value: 33,
            apiValue: 'no-fill',
            name: recType === 'similar' ? 'similar' : 'cross-sell'
        },
        {
            value: 66,
            apiValue: 'genomic',
            name: recType === 'similar' ? 'cross-sell' : 'similar'
        },
        // TODO: To be brought back after EA, update value of other marks accordingly.
        // {
        //     value: 75,
        //     apiValue: 'smart-fill',
        //     name: 'smart-fill'
        // },
        {
            value: 100,
            apiValue: 'all',
            name: 'trending'
        },
    ];
};
