import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { toggleFacetDrawerAction } from '@/store/search-preview/action';
import Typography from '@/components/ui/common/elements/layout/Typography';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import Summary from '@/components/ui/pages/search-preview/facet-drawer/Summary';
import { useAppSelector, RootState, useAppDispatch, useTranslation } from '@/store';
import ProductSearchBar from '@/components/ui/pages/search-preview/page-content/product-filters/SearchBar';
import ProductSort from '@/components/ui/pages/search-preview/page-content/product-filters/SortOptionSelect';
import ProductPagination from '@/components/ui/pages/search-preview/page-content/product-filters/ProductPagination';
import FilterButtonSkeleton from '@/components/ui/pages/search-preview/page-content/product-filters/FilterButtonSkeleton';
import { Section, FilterBox, ProductCountBox } from '@/components/ui/pages/search-preview/page-content/product-filters/styles/Index.style';

const ProductFilters = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { previewProducts, selectedFacets, isLoading } = useAppSelector((state: RootState) => state.searchPreviewState);
    const filterFacetsCount = Object.values(selectedFacets).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);

    return (
        <Box>
            <FilterBox>
                <ProductSearchBar />
                <Button
                    onClick={() => appDispatch(toggleFacetDrawerAction(true))}
                >
                    <Icons.FilterList />
                    <Typography>
                        {translations.searchPreview!.productFacetButtonLabel}{' '}
                        <FilterButtonSkeleton loading={isLoading}>
                            {filterFacetsCount !== 0 ? `( ${filterFacetsCount} )` : ''}
                        </FilterButtonSkeleton>
                    </Typography>
                </Button>
                <Summary />
            </FilterBox>

            {previewProducts?.pagination?.totalResults > 0 &&
                <Section>
                    <ProductSort />
                    <Typography sx={{ display: 'flex', justifyContent: 'center' }}>
                        {previewProducts.searchQuery === ''
                            ? translations.searchPreview!.productCountLabel
                                .replace('__count__', `${previewProducts.pagination.totalResults}`)
                            : <ProductCountBox>
                                {translations.searchPreview!.productCountWithQueryLabel}
                                <EllipsisTooltip>
                                    {previewProducts?.query?.corrected ?? previewProducts.searchQuery}
                                </EllipsisTooltip>
                                {translations.searchPreview!.productCountWithQueryCountLabel
                                    .replace('__count__', `${previewProducts.pagination.totalResults}`)}
                            </ProductCountBox>
                        }
                    </Typography>
                    <ProductPagination />
                </Section>
            }
        </Box>
    );
};

export default ProductFilters;
