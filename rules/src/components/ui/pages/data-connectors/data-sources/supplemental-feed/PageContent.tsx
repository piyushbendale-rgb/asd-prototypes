import delay from 'lodash/delay';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { ProductFilter } from '@/models/ProductFilter';
import { handleErrorAction } from '@/store/responseHandling/action';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { getProductFiltersAction, setCurrentProductFilterAction } from '@/store/product-filters/action';
import SupplementalFeedForm from '@/components/ui/pages/data-connectors/data-sources/supplemental-feed/SupplementalFeedForm';

const PageContent: React.FC = () => {
    const selectedWebsite = useSelectedWebsite();
    const appDispatch = useAppDispatch();
    const { isLoading, productFilters } = useAppSelector((state: RootState) => state.productFiltersState);
    const router = useRouter();
    const { translations } = useTranslation();

    useEffect(() => {
        if (selectedWebsite.siteId) {
            appDispatch(getProductFiltersAction());
        }
    }, [appDispatch, selectedWebsite, translations.dataSources]);

    useEffect(() => {
        const recordModifierId = Number(router.query.id);

        if (recordModifierId && productFilters.length > 0) {
            const productFilter = productFilters.find((record: ProductFilter) => record.id === recordModifierId);

            if (!productFilter) {
                appDispatch(handleErrorAction({
                    error: new Error(translations.supplementalFeed!.errorProductFilterNotFound),
                    showSnackbar: true
                }));

                delay(() => {
                    router.push('/data-connectors/data-sources');
                }, 300);

                return;
            }
            appDispatch(setCurrentProductFilterAction(productFilter));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [appDispatch, productFilters, router]);

    return (
        <PageSkeleton loading={isLoading} type={skeletonType.TAB_FORM_VIEW_SKELETON}>
            <SupplementalFeedForm />
        </PageSkeleton>
    );
};

export default PageContent;
