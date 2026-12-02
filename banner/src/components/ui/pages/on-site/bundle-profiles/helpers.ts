export const getPrecisionMarks = () => {
    return [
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
    ];
};
