import React from 'react';
import { useRouter } from 'next/router';
import { updateUrlParams } from '@/utils/url';
import { setPaginationAction } from '@/store/search-preview/action';
import { useAppSelector, RootState, useAppDispatch } from '@/store';
import RoundedPagination from '@/components/ui/common/elements/navigation/Pagination/RoundedPagination';
import ProductPaginationSkeleton from '@/components/ui/pages/search-preview/page-content/product-filters/ProductPaginationSkeleton';

const ProductPagination = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { previewProducts: { pagination }, isLoading } = useAppSelector((state: RootState) => state.searchPreviewState);

    const handlePageChange = (_: any, newPage: number) => {
        appDispatch(setPaginationAction(newPage));
        router.push({
            pathname: router.pathname,
            query: updateUrlParams({ ...(newPage !== 0 ? { page: `${newPage}` } : {}) }, [{ param: 'page' }]),
        }, undefined, { shallow: true });
    };

    return (
        <ProductPaginationSkeleton loading={isLoading}>
            {pagination?.totalResults > 0
                && pagination?.begin <= pagination?.totalResults &&
                <RoundedPagination
                    page={pagination.currentPage}
                    onChange={handlePageChange}
                    count={pagination.totalPages}
                />
            }
        </ProductPaginationSkeleton>
    );
};

export default ProductPagination;
