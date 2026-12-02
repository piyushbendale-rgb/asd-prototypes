import React from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import { RootState, useAppSelector, useTranslation } from '@/store';
import List from '@/components/ui/pages/search-preview/facet-drawer/List';
import Slider from '@/components/ui/pages/search-preview/facet-drawer/Slider';
import Summary from '@/components/ui/pages/search-preview/facet-drawer/Summary';
import ContentSkeleton from '@/components/ui/pages/search-preview/facet-drawer/ContentSkeleton';

const Content = () => {
    const { applicableFacets, isLoading } = useAppSelector((state: RootState) => state.searchPreviewState);
    const { translations } = useTranslation();

    return (
        <Box sx={{ p: '0 24px 120px' }}>
            <ContentSkeleton loading={isLoading}>
                <Summary />
                {applicableFacets?.length === 0
                    ? <NoData text={translations.searchPreview!.productFilterNoData} />
                    : React.Children.toArray(applicableFacets?.map((facet) => (
                        <>
                            {facet.type === 'slider' ? <Slider facet={facet} /> : <List facet={facet} />}
                        </>
                    )))}
            </ContentSkeleton>
        </Box>
    );
};

export default Content;
