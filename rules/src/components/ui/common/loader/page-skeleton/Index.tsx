import React from 'react';
import BoxSkeleton from '@/components/ui/common/loader/page-skeleton/BoxSkeleton';
import TableSkeleton from '@/components/ui/common/loader/page-skeleton/TableSkeleton';
import * as skeletonType from '@/components/ui/common/loader/page-skeleton/constants';
import ReportingSkeleton from '@/components/ui/common/loader/page-skeleton/ReportingSkeleton';
import AdminTableSkeleton from '@/components/ui/common/loader/page-skeleton/AdminTableSkeleton';
import ExperimentSkeleton from '@/components/ui/common/loader/page-skeleton//ExperimentSkeleton';
import TabFormViewSkeleton from '@/components/ui/common/loader/page-skeleton/TabFormViewSkeleton';
import ProductListSkeleton from '@/components/ui/common/loader/page-skeleton/ProductListSkeleton';
import MarketingPageSkeleton from '@/components/ui/common/loader/page-skeleton/MarketingPageSkeleton';
import TableWithSearchSkeleton from '@/components/ui/common/loader/page-skeleton/TableWithSearchSkeleton';
import ProductListExperimentSkeleton from '@/components/ui/common/loader/page-skeleton/ProductListExperimentSkeleton';

const PageSkeleton: React.FC<
    {
        loading: boolean;
        children?: React.ReactNode;
        type: string
    }
> = (
    {
        loading,
        children,
        type
    }
) => {
        const {
            BOX_SKELETON,
            TABLE_SKELETON,
            REPORTING_SKELETON,
            ADMIN_TABLE_SKELETON,
            PRODUCT_LIST_SKELETON,
            TAB_FORM_VIEW_SKELETON,
            MARKETING_PAGE_SKELETON,
            EXPERIMENT_TABLE_SKELETON,
            TABLE_WITH_SEARCH_SKELETON,
            PRODUCT_LIST_EXPERIMENT_SKELETON
        } = skeletonType;

        if (!loading) return <>{children}</>;

        switch (type) {
            case BOX_SKELETON:
                return <BoxSkeleton />;
            case TABLE_SKELETON:
                return <TableSkeleton />;
            case TABLE_WITH_SEARCH_SKELETON:
                return <TableWithSearchSkeleton />;
            case ADMIN_TABLE_SKELETON:
                return <AdminTableSkeleton />;
            case MARKETING_PAGE_SKELETON:
                return <MarketingPageSkeleton />;
            case PRODUCT_LIST_SKELETON:
                return <ProductListSkeleton />;
            case PRODUCT_LIST_EXPERIMENT_SKELETON:
                return <ProductListExperimentSkeleton />;
            case REPORTING_SKELETON:
                return <ReportingSkeleton />;
            case EXPERIMENT_TABLE_SKELETON:
                return <ExperimentSkeleton />;
            case TAB_FORM_VIEW_SKELETON:
                return <TabFormViewSkeleton />;
            default:
                return null;
        }
    };

export { skeletonType };
export default PageSkeleton;
