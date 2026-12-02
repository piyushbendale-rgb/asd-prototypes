import React, { useState } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import { Checkbox, Collapse } from '@mui/material';
import { RootState, useAppSelector } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { Facet, FacetValue } from '@/models/SearchProducts';
import Box from '@/components/ui/common/elements/layout/Box';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { Button, Popover, FilterHeader, FilterItem } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/styles/Common.style';

const ProductFilterBox: React.FC<
    {
        filters: { [field: string]: FacetValue[] }
        updateFilters: (_filters: { [field: string]: FacetValue[] }) => void;
    }
> = (
    {
        filters,
        updateFilters
    }
) => {

        const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
        const findProductList = useSyncExternalWindowStore('campaign-findProductList');
        const [expandedFacetKey, setExpandedFacetKey] = useState<string | null>(null);
        const { uiLockState } = useAppSelector((state: RootState) => state.campaignEditorState);

        const applicableFacets = findProductList?.facets
            ?.map((facet: Facet) => {
                const facetCopy = cloneDeep(facet);
                const selectedFacet = filters[facetCopy.field];

                if (facetCopy.type === 'hierarchy' && selectedFacet) {
                    const levels = selectedFacet[0]?.value?.split(facetCopy.hierarchyDelimiter) ?? [];

                    for (let i = levels.length; i > 0; i--) {
                        facetCopy.values.unshift({
                            value: levels.slice(0, i).join(facetCopy.hierarchyDelimiter),
                            label: levels[i - 1],
                            active: i === levels.length
                        });
                    };

                    facetCopy.values.forEach((value: any) => {
                        value.level = value.value.split(facetCopy.hierarchyDelimiter).length;
                    });

                    facetCopy.values.unshift({
                        value: '',
                        label: 'All',
                        active: false,
                        level: 0
                    });
                }
                return facetCopy;
            })
            .filter((facet: Facet) => (facet.values || []).length > 0);

        const applicableFacetsMap = applicableFacets?.reduce((acc, facet: any) => {
            acc[facet.field] = facet.values;
            return acc;
        }, {} as { [facet: string]: Array<FacetValue> }) ?? {};

        const handleFilterUpdate = (facet: Facet, facetValue: FacetValue, checked: boolean) => {
            if (checked) {
                const filtersCopy: { [field: string]: FacetValue[] } = cloneDeep(filters);
                if (facetValue.value === '') //hierarchy facet condition when selected 'All'
                    delete filtersCopy[facet.field];
                else if (facetValue.type === 'range') //facet type range with low and high
                    filtersCopy[facet.field] = [facetValue];
                else {
                    filtersCopy[facet.field] = filtersCopy[facet.field] || [];
                    if (facet.type === 'hierarchy' || facet.multiple === 'single') {
                        filtersCopy[facet.field] = [];
                    }
                    filtersCopy[facet.field].push(facetValue);
                }
                updateFilters(filtersCopy);
            }
            else {
                updateFilters({
                    ...filters,
                    [facet.field]: filters[facet.field].filter(({ value, low, high }: FacetValue) =>
                        !(value === facetValue.value) || !(low === facetValue.low && high === facetValue.high))
                });
            }
        };

        return (
            <>
                <Box sx={
                    !applicableFacets?.length
                        ? { cursor: 'not-allowed' }
                        : {}
                }>
                    <Button
                        variant='text'
                        disabled={!applicableFacets?.length}
                        tabIndex={uiLockState[CampaignEditorSettingsTypes.PRODUCTS] ? -1 : 0}
                        onClick={(event: any) => setAnchorEl(event.currentTarget)}
                    >
                        <Icons.FilterAltOutlined />
                    </Button>
                </Box>

                <Popover
                    open={Boolean(anchorEl)}
                    anchorEl={anchorEl}
                    onClose={() => setAnchorEl(null)}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                    PaperProps={{
                        onMouseLeave: () => setAnchorEl(null)
                    }}
                >
                    {
                        applicableFacets?.map(facet => {
                            const nestedItems = applicableFacetsMap[facet.field] ?? [];
                            const isExpanded = expandedFacetKey === facet.field;

                            return (
                                <Box key={facet.field}>
                                    <FilterHeader
                                        nestedItems={nestedItems.length > 0}
                                        onClick={() => {
                                            if (nestedItems.length > 0) {
                                                setExpandedFacetKey((prev) => (prev === facet.field ? null : facet.field));
                                            }
                                        }}
                                    >
                                        {facet.label}
                                        {nestedItems.length > 0 && (
                                            isExpanded ? <ExpandLess /> : <ExpandMore />
                                        )}
                                    </FilterHeader>

                                    {
                                        nestedItems.length > 0 && (
                                            <Collapse in={isExpanded} unmountOnExit>
                                                {
                                                    nestedItems.map(facetValue => {
                                                        const isChecked = !!filters[facet.field]?.some(sel => sel.value === facetValue.value);

                                                        return (
                                                            <FilterItem
                                                                key={facetValue.value}
                                                                onClick={() => {
                                                                    handleFilterUpdate(facet, facetValue, !isChecked);
                                                                }}
                                                            >
                                                                <Checkbox
                                                                    size='small'
                                                                    onChange={() => {
                                                                        handleFilterUpdate(facet, facetValue, !isChecked);
                                                                    }}
                                                                    checked={isChecked}
                                                                />
                                                                <Typography>{facetValue.label}</Typography>
                                                            </FilterItem>
                                                        );
                                                    }
                                                    )
                                                }
                                            </Collapse>
                                        )
                                    }
                                </Box>
                            );
                        }
                        )
                    }
                </Popover >
            </>
        );
    };

export default ProductFilterBox;
