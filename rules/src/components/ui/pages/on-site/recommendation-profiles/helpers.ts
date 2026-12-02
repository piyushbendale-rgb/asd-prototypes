export const getPrecisionMarks = (recType: string) => {
    if (recType === 'search-cross-sell') {
        return [
            {
                value: 0,
                apiValue: 'no-fill',
                name: 'cross-sell',
            },
            {
                value: 100,
                apiValue: 'all',
                name: 'trending',
            }
        ];
    }
    return recType === 'bundle' ?
        [
            {
                value: 0,
                apiValue: 'curated',
                name: 'curated',
            },
            {
                value: 50,
                apiValue: 'no-fill',
                name: 'cross-sell'
            },
            {
                value: 100,
                apiValue: 'genomic',
                name: 'similar'
            },
        ]
        : [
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
