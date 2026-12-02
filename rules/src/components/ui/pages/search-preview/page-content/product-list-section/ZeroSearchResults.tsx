import React from 'react';
import { useRouter } from 'next/router';
import Link from '@/components/ui/common/link/Index';
import SearchOff from '@/assets/images/search-off.svg';
import { setSearchQueryAction } from '@/store/search-preview/action';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { useAppDispatch, useAppSelector, useTranslation, RootState, useSelectedWebsite } from '@/store';
import { Container, Box, ContentBox } from '@/components/ui/pages/search-preview/page-content/product-list-section/styles/ZeroSearchResults.style';

const ZeroSearchResults = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const website = useSelectedWebsite();
    const { translations } = useTranslation();
    const { previewProducts } = useAppSelector((state: RootState) => state.searchPreviewState);

    const handleClick = () => {
        router.push({
            pathname: router.pathname,
            query: { siteId: website.siteId, q: encodeURIComponent(previewProducts.didYouMean.query) }
        }, undefined, { shallow: true });

        appDispatch(setSearchQueryAction(previewProducts.didYouMean.query));
    };

    return (
        <Container data-automationtestid='zeroSearchResultsBox'>
            <Box>
                <SearchOff />
                <ContentBox>
                    <Typography>
                        {translations.searchPreview!.zeroSearchResultLabel.replace('__query__', previewProducts?.searchQuery)}
                    </Typography>
                    {previewProducts?.didYouMean?.query &&
                        <Typography>
                            {translations.searchPreview!.didYouMeanLabel}
                            <span>&quot;<Link href='#' onClick={
                                (e) => {
                                    e.preventDefault();
                                    handleClick();
                                }}
                                label={`${previewProducts.didYouMean.query}`}
                            />&quot;</span>?
                        </Typography>}
                </ContentBox>
            </Box>
        </Container >
    );
};

export default ZeroSearchResults;
