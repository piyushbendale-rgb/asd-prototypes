import React from 'react';
import { useRouter } from 'next/router';
import { RootState, useAppSelector } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Typography from '@/components/ui/common/elements/layout/Typography';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import BreadcrumbsSkeleton from '@/components/ui/application/page-header/BreadcrumbsSkeleton';
import { Items, Container } from '@/components/ui/application/page-header/styles/Breadcrumbs.style';

const Breadcrumbs = () => {
    const { breadcrumbs: { state, segments, backwardNavigation } } = useAppSelector((state: RootState) => state.pageState);
    const router = useRouter();
    const navigateBack = () => backwardNavigation 
        ? router.push(backwardNavigation.url, undefined, { ...backwardNavigation?.transitionOptions }) 
            : router.back();

    return (
        <BreadcrumbsSkeleton loading={state === 'LOADING'}>
            <Container>
                <IconButton size="small" onClick={navigateBack}>
                    <Icons.ArrowBack />
                </IconButton>
                <Items aria-label="breadcrumb">
                    <Typography sx={{ fontWeight: '400' }}>
                        {segments?.[0] ?? ''}
                    </Typography>
                    <Typography sx={{ fontWeight: '600' }}>
                        {segments?.[1] ?? ''}
                    </Typography>
                </Items>
            </Container>
        </BreadcrumbsSkeleton>
    );
};

export default Breadcrumbs;
