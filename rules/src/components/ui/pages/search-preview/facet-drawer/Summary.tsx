import React from 'react';
import { useRouter } from 'next/router';
import { updateUrlParams } from '@/utils/url';
import { Filter } from '@/models/PreviewProducts';
import Icons from '@/components/ui/common/elements/Icons';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import { setSelectedFacetsAction } from '@/store/search-preview/action';
import { ChipBox, ChipItem } from '@/components/ui/pages/search-preview/facet-drawer/styles/Summary.style';

const Summary = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { previewProducts: { filterSummary }, selectedFacets, isLoading } = useAppSelector((state: RootState) => state.searchPreviewState);

    const deleteFacet = (summary: Filter) => {
        const { [summary.field]: _facetValues, ...otherSelectedFacets } = selectedFacets;
        const facetValue = typeof summary.value === 'string' ? [summary.value]
            : [summary.value.rangeLow, summary.value.rangeHigh];
            
        router.push({
            pathname: router.pathname,
            query: updateUrlParams({}, [
                ...(_facetValues[0].type === 'multi' ?
                    [
                        { param: `filter.${summary.field}.low`, value: `${facetValue[0]}` },
                        { param: `filter.${summary.field}.high`, value: `${facetValue[1]}` },
                        { param: 'page' }
                    ] :
                    [
                        { param: `filter.${summary.field}`, value: `${facetValue[0]}` },
                        { param: 'page' }
                    ])])
        }, undefined, { shallow: true });

        appDispatch(setSelectedFacetsAction({
            ...otherSelectedFacets,
            [summary.field]: _facetValues.filter(value => value.value !== JSON.stringify(facetValue))
        }));
    };

    return (
        <>
            {filterSummary?.length > 0 &&
                <ChipBox>
                    {React.Children.toArray(filterSummary?.map((summary) => (
                        <ChipItem
                            disabled={isLoading}
                            label={summary.label}
                            onDelete={() => deleteFacet(summary)}
                            deleteIcon={<Icons.Close />} />
                    )))}
                </ChipBox>
            }
        </>
    );
};

export default Summary;
