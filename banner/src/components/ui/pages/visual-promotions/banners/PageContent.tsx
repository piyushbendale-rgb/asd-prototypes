import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Banner } from '@/models/Banner';
import { emitEvent } from '@/hooks/useEventBus';
import useUrlParamHandler from '@/hooks/useUrlParamHandler';
import { MAX_BANNERS } from '@/store/banners/slice';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import { handleSuccessAction } from '@/store/responseHandling/action';
import { getBannerStatsAction, reloadBannersAction, setTableStateAction } from '@/store/banners/action';
import Box from '@/components/ui/common/elements/layout/Box';
import MaxLimitBanner from '@/components/ui/common/max-limit-banner/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import PreviewDialog from '@/components/ui/pages/visual-promotions/banners/PreviewDialog';
import EmptyList from '@/components/ui/pages/visual-promotions/banners/EmptyList';
import BannersList from '@/components/ui/pages/visual-promotions/banners/BannersList';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { BannerStatsPeriod, BannerStatus } from '@/models/Banner';
import PeriodFilter from '@/components/ui/pages/visual-promotions/banners/PeriodFilter';
import PerformanceDrawer from '@/components/ui/pages/visual-promotions/banners/PerformanceDrawer';
import useListMetric from '@/components/ui/pages/visual-promotions/banners/useListMetric';
import SearchField from '@/components/ui/pages/visual-promotions/banners/SearchField';
import StatusFilter, { StatusFilterValue } from '@/components/ui/pages/visual-promotions/banners/StatusFilter';
import { PageToolbar, ToolbarEnd } from '@/components/ui/pages/visual-promotions/banners/styles/PageContent.style';

// Mounted once the list has loaded (the hooks' deps then keep one size).
//  - ?created=<id> / ?updated=<id>: back from the banner page after a save. Says so and highlights the row; the
//    snackbar is raised here because moving between pages resets the store.
//  - ?editid=<id>: old links to the edit dialog now open the Edit Banner page.
const FromLink: React.FC<{ banners: Array<Banner> }> = ({ banners }) => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    const showSaved = (message: string) => (id: string) => {
        if (banners.some((b: Banner) => String(b.id) === id)) appDispatch(setTableStateAction(Number(id)));
        appDispatch(handleSuccessAction({ messages: [message] }));
        emitEvent('URL_QUERY_REMOVE', ['created', 'updated']);
    };

    useUrlParamHandler({ param: 'created', deps: [banners], onMatch: showSaved(translations.banners!.createSnackbarSuccessLabel) });
    useUrlParamHandler({ param: 'updated', deps: [banners], onMatch: showSaved(translations.banners!.editSnackbarSuccessLabel) });
    useUrlParamHandler({
        param: 'editid',
        deps: [banners],
        onMatch: (id) => router.replace({ pathname: '/visual-promotions/banners/edit', query: { id } }),
    });
    return null;
};

// Limit banner, the toolbar (search and status on the left; the Performance period on the right), then
// the table or the empty state. Add New Banner sits in the page header (HeaderActions).
const PageContent: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { isLoading, banners, statsPeriod } = useAppSelector((state: RootState) => state.bannersState);
    const [metric, setMetric] = useListMetric();
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState<StatusFilterValue>('all');

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId) appDispatch(reloadBannersAction());
    }, [appDispatch, selectedWebsite]);

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading} type={skeletonType.ADMIN_TABLE_SKELETON}>
                <>
                    <Box sx={{ marginInline: '24px', mb: '20px', width: '100%' }}>
                        <MaxLimitBanner
                            message={translations.banners!.maxBannersLimitReached}
                            maxLimit={MAX_BANNERS}
                            currentRecordsCount={banners.length}
                        />
                    </Box>
                    {banners.length > 0 && (
                        <PageToolbar>
                            <SearchField value={query} placeholder={translations.banners!.searchPlaceholder} onChange={setQuery} />
                            <StatusFilter value={status} onChange={setStatus} />
                            <ToolbarEnd>
                                <PeriodFilter
                                    value={statsPeriod}
                                    onChange={(period: BannerStatsPeriod) => appDispatch(getBannerStatsAction(period))}
                                />
                            </ToolbarEnd>
                        </PageToolbar>
                    )}
                    {banners.length > 0
                        ? <BannersList
                            query={query}
                            status={status === 'all' ? null : status as BannerStatus}
                            metric={metric}
                            onMetricChange={setMetric}
                        />
                        : <EmptyList />
                    }
                    <PreviewDialog />
                    <PerformanceDrawer metric={metric} />
                    {!isLoading && <FromLink banners={banners} />}
                </>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
