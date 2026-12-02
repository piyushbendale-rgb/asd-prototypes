import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { Banner } from '@/models/Banner';
import { MAX_BANNERS } from '@/store/banners/slice';
import { reloadBannersAction } from '@/store/banners/action';
import Box from '@/components/ui/common/elements/layout/Box';
import Icons from '@/components/ui/common/elements/Icons';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MaxLimitBanner from '@/components/ui/common/max-limit-banner/Index';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import BannerPageForm, { BANNERS_PATH } from '@/components/ui/pages/visual-promotions/banners/banner-page/BannerPageForm';
import { Container, NotFound } from '@/components/ui/pages/visual-promotions/banners/banner-page/styles/BannerPage.style';

// Loads the banners (the edit page needs the one in ?id=, the create page needs the count for the 50 limit),
// then shows the form, the limit banner, or "not found" for an id that doesn't exist.
const PageContent: React.FC<{ mode: 'create' | 'edit' }> = ({ mode }) => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { isLoading, banners } = useAppSelector((state: RootState) => state.bannersState);
    const t = translations.banners!;

    useEffect(() => {
        if (selectedWebsite.siteId) appDispatch(reloadBannersAction());
    }, [appDispatch, selectedWebsite]);

    const banner = mode === 'edit'
        ? banners.find((b: Banner) => String(b.id) === String(router.query.id)) ?? null
        : null;
    const limitReached = mode === 'create' && banners.length >= MAX_BANNERS;

    const content = () => {
        if (mode === 'edit' && !banner) {
            return (
                <Container>
                    <NotFound>
                        <NoDataBox text={t.editNotFoundText} />
                        <Button
                            variant="outlined"
                            startIcon={<Icons.ArrowBack />}
                            onClick={() => router.push(BANNERS_PATH)}
                            data-automationtestid='notfound-backbutton'
                        >
                            {t.editNotFoundButtonLabel}
                        </Button>
                    </NotFound>
                </Container>
            );
        }
        return (
            <>
                {limitReached && (
                    <Box sx={{ m: '20px 24px 0' }}>
                        <MaxLimitBanner
                            message={t.maxBannersLimitReached}
                            maxLimit={MAX_BANNERS}
                            currentRecordsCount={banners.length}
                        />
                    </Box>
                )}
                {/* Keyed so the form starts again from the saved banner if the site changes. */}
                <BannerPageForm key={`${selectedWebsite.siteId}-${banner?.id ?? 'new'}`} banner={banner} disabled={limitReached} />
            </>
        );
    };

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading || !router.isReady} type={skeletonType.TAB_FORM_VIEW_SKELETON}>
                {content()}
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
