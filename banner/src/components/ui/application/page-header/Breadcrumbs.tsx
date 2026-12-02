// PROTOTYPE: modified from management-console@01ecf895d — no back arrow when the breadcrumbs say hideBackButton;
// 12px crumbs with a chevron separator, both regular weight, to match the Recommendation Rules prototype's header.
import React from 'react';
import ArrowForwardIos from '@mui/icons-material/ArrowForwardIos';
import { useRouter } from 'next/router';
import { RootState, useAppSelector } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Typography from '@/components/ui/common/elements/layout/Typography';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import BreadcrumbsSkeleton from '@/components/ui/application/page-header/BreadcrumbsSkeleton';
import { Items, Container } from '@/components/ui/application/page-header/styles/Breadcrumbs.style';

const Breadcrumbs = () => {
    const { breadcrumbs: { state, segments, backwardNavigation, hideBackButton } } = useAppSelector((state: RootState) => state.pageState);
    const router = useRouter();
    const navigateBack = () => backwardNavigation 
        ? router.push(backwardNavigation.url, undefined, { ...backwardNavigation?.transitionOptions }) 
            : router.back();

    return (
        <BreadcrumbsSkeleton loading={state === 'LOADING'}>
            <Container>
                {!hideBackButton && (
                    <IconButton size="small" onClick={navigateBack}>
                        <Icons.ArrowBack />
                    </IconButton>
                )}
                <Items aria-label="breadcrumb" separator={<ArrowForwardIos />}>
                    <Typography sx={{ fontWeight: '400' }}>
                        {segments?.[0] ?? ''}
                    </Typography>
                    <Typography sx={{ fontWeight: '400' }}>
                        {segments?.[1] ?? ''}
                    </Typography>
                </Items>
            </Container>
        </BreadcrumbsSkeleton>
    );
};

export default Breadcrumbs;
