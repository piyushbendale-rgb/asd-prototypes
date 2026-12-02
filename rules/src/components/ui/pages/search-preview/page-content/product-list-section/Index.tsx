import React from 'react';
import { useAppSelector, RootState } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import Banners from '@/components/ui/pages/search-preview/page-content/product-list-section/Banners';
import ProductList from '@/components/ui/pages/search-preview/page-content/product-list-section/ProductList';
import SearchDetailsModal from '@/components/ui/pages/search-preview/page-content/search-details-modal/Index';
import ProductPagination from '@/components/ui/pages/search-preview/page-content/product-filters/ProductPagination';
import { Container } from '@/components/ui/pages/search-preview/page-content/product-list-section/styles/Index.style';
import ZeroSearchResults from '@/components/ui/pages/search-preview/page-content/product-list-section/ZeroSearchResults';

const ProductListSection = () => {
    const { previewProducts: { results, pagination, synonymData, merchandising }, isLoading } = useAppSelector((state: RootState) => state.searchPreviewState);
    const { experiments } = useAppSelector((state: RootState) => state.experimentsState);
    const shouldShowExperimentLoading = merchandising?.experiments?.length > 0 ? !experiments : false;

    return (
        <>
            {
                !isLoading
                && results?.length === 0
                && synonymData?.query !== ''
                && <ZeroSearchResults />
            }

            <PageSkeleton loading={isLoading || shouldShowExperimentLoading} type={skeletonType.PRODUCT_LIST_SKELETON}>
                <Banners content={merchandising?.content?.['header'] ?? []} type='header' />
                <Banners content={merchandising?.content?.['banner'] ?? []} type='banner' />
                <Container>
                    <Banners content={merchandising?.content?.['left'] ?? []} type='left' />
                    {pagination?.totalResults > 0 && <ProductList />}
                </Container>
                <Banners content={merchandising?.content?.['footer'] ?? []} type='footer' />
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <ProductPagination />
                </Box>
            </PageSkeleton>
            <SearchDetailsModal />
        </>
    );
};

export default ProductListSection;
