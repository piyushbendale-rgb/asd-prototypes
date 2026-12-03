import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { emitEvent } from '@/hooks/useEventBus';
import useUrlParamHandler from '@/hooks/useUrlParamHandler';
import { MAX_BANNERS } from '@/store/banners/slice';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import { handleSuccessAction } from '@/store/responseHandling/action';
import { reloadBannersAction, setTableStateAction } from '@/store/banners/action';
import { Banner, BannerStatus } from '@/models/Banner';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import ButtonGroup from '@/components/ui/common/elements/input/ButtonGroup';
import MaxLimitBanner from '@/components/ui/common/max-limit-banner/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import PreviewDialog from '@/components/ui/pages/visual-promotions/banners/PreviewDialog';
import EmptyList from '@/components/ui/pages/visual-promotions/banners/EmptyList';
import BannersList, { ListView } from '@/components/ui/pages/visual-promotions/banners/BannersList';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import PerformanceSummary from '@/components/ui/pages/visual-promotions/banners/PerformanceSummary';
import SearchField from '@/components/ui/pages/visual-promotions/banners/SearchField';
import StatusFilter, { StatusFilterValue } from '@/components/ui/pages/visual-promotions/banners/StatusFilter';
import { ListCanvas, PageToolbar, TableCard } from '@/components/ui/pages/visual-promotions/banners/styles/PageContent.style';
import { ViewToggle } from '@/components/ui/pages/visual-promotions/banners/styles/Performance.style';

// Remembered per browser: a viewer's own preference, not shared.
const VIEW_KEY = 'banners-list-view';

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

// On a grey canvas: the limit banner, the Performance summary card (every banner over the chosen period), then the toolbar (search, status, the
// Setup / Performance toggle at the far right) and the table in a second white card, or the empty state. Add New Banner sits in the
// page header (HeaderActions).
const PageContent: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const t = translations.banners!;
    const selectedWebsite = useSelectedWebsite();
    const { isLoading, banners } = useAppSelector((state: RootState) => state.bannersState);
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState<StatusFilterValue>('all');
    const [view, setView] = useState<ListView>('performance');

    useUrlQueryUpdate();

    useEffect(() => {
        if (selectedWebsite.siteId) appDispatch(reloadBannersAction());
    }, [appDispatch, selectedWebsite]);

    // Starts on Performance (so the server and first client render match), then the viewer's last choice.
    useEffect(() => {
        try {
            const saved = window.localStorage.getItem(VIEW_KEY);
            if (saved === 'setup' || saved === 'performance') setView(saved);
        } catch {
            // Storage blocked: keep the default.
        }
    }, []);

    const changeView = (next: ListView) => {
        setView(next);
        try {
            window.localStorage.setItem(VIEW_KEY, next);
        } catch {
            // Not remembered; still applies until reload.
        }
    };


    const statusFilter = status === 'all' ? null : status as BannerStatus;

    const viewButton = (value: ListView, label: string, icon?: React.ReactNode) => (
        <Button
            variant='outlined'
            aria-pressed={view === value}
            startIcon={icon}
            onClick={() => changeView(value)}
            data-automationtestid={`banner-view-${value}`}
        >
            {label}
        </Button>
    );

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading} type={skeletonType.ADMIN_TABLE_SKELETON}>
                <ListCanvas>
                    {/* Only at the limit, so it adds no gap otherwise. */}
                    {banners.length >= MAX_BANNERS && (
                        <Box sx={{ marginInline: '24px', mb: '24px', width: 'calc(100% - 48px)' }}>
                            <MaxLimitBanner
                                message={t.maxBannersLimitReached}
                                maxLimit={MAX_BANNERS}
                                currentRecordsCount={banners.length}
                            />
                        </Box>
                    )}
                    {banners.length > 0 && <PerformanceSummary />}
                    {banners.length > 0 && (
                        <TableCard>
                            <PageToolbar>
                                <SearchField value={query} placeholder={t.searchPlaceholder} onChange={setQuery} />
                                <StatusFilter value={status} onChange={setStatus} />
                                <ViewToggle>
                                    <ButtonGroup aria-label={t.listViewLabel}>
                                        {viewButton('setup', t.listViewSetup)}
                                        {viewButton('performance', t.listViewPerformance, <Icons.ShowChart />)}
                                    </ButtonGroup>
                                </ViewToggle>
                            </PageToolbar>
                            <BannersList query={query} status={statusFilter} view={view} />
                        </TableCard>
                    )}
                    {banners.length === 0 && <EmptyList />}
                    <PreviewDialog />
                    {!isLoading && <FromLink banners={banners} />}
                </ListCanvas>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
