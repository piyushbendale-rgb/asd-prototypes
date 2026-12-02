import React from 'react';
import { useRouter } from 'next/router';
import { isEmpty } from '@/utils/object';
import { updateUrlParams } from '@/utils/url';
import { SortingOption } from '@/models/PreviewProducts';
import { setSortByAction } from '@/store/search-preview/action';
import { useAppSelector, RootState, useAppDispatch } from '@/store';
import { StandardSelect, MenuItem } from '@/components/ui/pages/search-preview/page-content/product-filters/styles/SortOptionSelect.style';

const ProductSort = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { previewProducts: { sorting }, isLoading } = useAppSelector((state: RootState) => state.searchPreviewState);
    const selectedOption = sorting?.options?.find(option => option.active);
    const sortingOptions: { [key: string]: SortingOption } = sorting?.options?.reduce((acc, option,) => ({ ...acc, [`${option.field}_${option.direction}`]: option }), {});

    const handleSelect = (value: string) => {
        const selectedSortOption = sortingOptions[value];
        appDispatch(setSortByAction(selectedSortOption ?
            JSON.stringify([selectedSortOption.field, selectedSortOption.direction])
            : 'default'
        ));

        const paramsToRemove: { param: string, value?: string }[] = [], paramsToAdd: { [key: string]: string } = {};

        if (selectedOption) paramsToRemove.push({ param: `sort.${selectedOption.field}` });
        if (value !== 'default') paramsToAdd[`sort.${selectedSortOption.field}`] = selectedSortOption.direction;

        router.push({
            pathname: router.pathname,
            query: updateUrlParams(paramsToAdd, [...paramsToRemove, { param: 'page' }]),
        }, undefined, { shallow: true });
    };

    return (
        <>
            {!isEmpty(sortingOptions) &&
                <StandardSelect
                    size='small'
                    variant="outlined"
                    disabled={isLoading}
                    data-automationtestid='sort-dropdown'
                    value={selectedOption ? `${selectedOption.field}_${selectedOption.direction}` : 'default'}
                    onChange={(e: any) => (handleSelect(e.target.value))}
                    MenuProps={{
                        PaperProps: {
                            sx: {
                                maxHeight: 268,
                                width: 226
                            }
                        }
                    }}
                >
                    {React.Children.toArray(Object.keys(sortingOptions).map((key, i) => {
                        return (
                            <MenuItem
                                value={i === 0 && !sortingOptions[key].active ? 'default' : key}
                            >
                                {sortingOptions[key].label}
                            </MenuItem>
                        );
                    }))}
                </StandardSelect>
            }
        </>
    );
};

export default ProductSort;
