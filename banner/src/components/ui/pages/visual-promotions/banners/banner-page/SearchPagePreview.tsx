import React from 'react';
import { useTranslation } from '@/store';
import { BannerContent, BannerInlineSize, BannerPlacement, DEFAULT_INLINE_SIZE } from '@/models/Banner';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import ContentPreview from '@/components/ui/pages/visual-promotions/banners/ContentPreview';
import { Device } from '@/components/ui/pages/visual-promotions/banners/banner-page/types';
import {
    Facet, Grid, Page, PageBody, ProductCard, Results, Sidebar, Slot, SlotLabel, StoreBar, StoreTitle
} from '@/components/ui/pages/visual-promotions/banners/banner-page/styles/SearchPagePreview.style';

const PRODUCTS = 8;

// A search results page drawn as a skeleton, with the banner in the placement chosen under Where It Fits, so the
// merchant sees where it lands and how big it is. Desktop: store bar, Primary, results title, Secondary, then
// filters (Left) beside the product grid (Inline covers its columns × rows of tiles), then Footer. Mobile: one column; the filters
// fold away, so Left shows above the results.
const SearchPagePreview: React.FC<
    {
        content: BannerContent;
        placement: BannerPlacement | null;
        inlineSize?: BannerInlineSize;
        device: Device;
    }
> = (
    {
        content,
        placement,
        inlineSize = DEFAULT_INLINE_SIZE,
        device
    }
) => {
        const { translations } = useTranslation();
        const t = translations.banners!;
        const mobile = device === 'mobile';

        const slot = (here: BannerPlacement) => placement === here && (
            <Slot placement={here} device={device} inlineSize={inlineSize} data-automationtestid={`preview-slot-${here}`}>
                <SlotLabel>{t[`placement-${here}`]}</SlotLabel>
                <ContentPreview content={content} device={device} fill />
            </Slot>
        );

        const bar = (width: number | string, height = 10) => (
            <Skeleton variant='rounded' animation={false} width={width} height={height} />
        );

        const products = Array.from({ length: mobile ? 4 : PRODUCTS }, (_, i) => (
            <ProductCard key={i}>
                <Skeleton variant='rounded' animation={false} sx={{ width: '100%', height: 'auto', aspectRatio: '1' }} />
                {bar('80%')}
                {bar('40%')}
            </ProductCard>
        ));
        // Inline sits among the results after the first two tiles; the grid packs the rest around it.
        if (placement === 'inline') products.splice(2, 0, <React.Fragment key='inline'>{slot('inline')}</React.Fragment>);

        const facets = Array.from({ length: mobile ? 0 : 4 }, (_, i) => (
            <Facet key={i}>
                {bar('60%', 12)}
                {bar('85%')}
                {bar('70%')}
                {bar('75%')}
            </Facet>
        ));

        return (
            <Page device={device} aria-hidden='true' data-automationtestid={`preview-page-${device}`}>
                <StoreBar>
                    {bar(mobile ? 56 : 88, 18)}
                    <Skeleton variant='rounded' animation={false} height={mobile ? 28 : 32} sx={{ flex: 1 }} />
                    <Skeleton variant='circular' animation={false} width={24} height={24} />
                    {!mobile && <Skeleton variant='circular' animation={false} width={24} height={24} />}
                </StoreBar>
                {slot('header')}
                <StoreTitle>
                    {bar(mobile ? 140 : 220, 16)}
                    {bar(mobile ? 80 : 120)}
                </StoreTitle>
                {slot('banner')}
                <PageBody device={device}>
                    {mobile ? slot('left') : (
                        <Sidebar>
                            {slot('left')}
                            {facets}
                        </Sidebar>
                    )}
                    <Results>
                        <Grid device={device}>{products}</Grid>
                    </Results>
                </PageBody>
                {slot('footer')}
            </Page>
        );
    };

export default SearchPagePreview;
