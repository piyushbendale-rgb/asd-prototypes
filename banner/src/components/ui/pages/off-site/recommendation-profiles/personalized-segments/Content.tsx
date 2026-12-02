import React from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import FeaturePermissionName from '@/enums/feature-permission-name';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { RootState, useAppSelector, useFeaturePermissions, useTranslation } from '@/store';
import { TableTitle } from '@/components/ui/pages/off-site/recommendation-profiles/styles/PageContent.style';
import EmptyList from '@/components/ui/pages/off-site/recommendation-profiles/personalized-segments/EmptyList';
import ProviderStatus from '@/components/ui/pages/off-site/recommendation-profiles/personalized-segments/ProviderStatus';
import { MarketingContainer } from '@/components/ui/pages/off-site/recommendation-profiles/personalized-segments/styles/Content.style';
import SegmentAnalyticsDataList from '@/components/ui/pages/off-site/recommendation-profiles/personalized-segments/SegmentAnalyticsDataList';
import MarketingDisableFeaturePage from '@/components/ui/pages/off-site/recommendation-profiles/personalized-segments/MarketingDisableFeaturePage';
import { Container } from '@/components/ui/pages/off-site/recommendation-profiles/personalized-segments/styles/PersonalizedSegmentsTabContent.style';

const PersonalizedSegmentsTabContent: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const { marketingProviderSegmentStats } = useAppSelector((state: RootState) => state.personalizedSegmentsState);
    const { featurePermissions } = useFeaturePermissions();

    return (
        <PageContentLayout>
            {!featurePermissions[FeaturePermissionName.PERSONALIZED_SEGMENTS]
                ? <MarketingContainer>
                    <MarketingDisableFeaturePage />
                </MarketingContainer>
                : <Box sx={{ width: '100%' }}>
                    {
                        marketingProviderSegmentStats?.length === 0
                            ? <EmptyList />
                            : <>
                                <TableTitle>{translations.marketingAutomation!.personalizedSegmentsTitle}</TableTitle>
                                {marketingProviderSegmentStats?.map((marketingProviderSegmentStatsValue) => (
                                    <Container key={marketingProviderSegmentStatsValue.platform}>
                                        <ProviderStatus marketingProviderSegmentStatsValue={marketingProviderSegmentStatsValue} />
                                        <Box data-automationtestid={'list'}>
                                            <SegmentAnalyticsDataList platform={marketingProviderSegmentStatsValue.platform} stats={marketingProviderSegmentStatsValue?.stats ?? []} />
                                        </Box>
                                    </Container>
                                ))}
                            </>
                    }
                </Box>
            }
        </PageContentLayout>
    );
};

export default PersonalizedSegmentsTabContent;
