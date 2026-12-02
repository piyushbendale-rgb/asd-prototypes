import React from 'react';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CustomCircleLoader from '@/components/ui/common/custom-circle-loader/Index';
import { Container, Header, Content, ContentInner } from '@/components/ui/pages/dashboard/styles/SearchPerformanceCard.style';

const SearchPerformanceCard: React.FC = () => {
    const { translations, locale } = useTranslation();
    const { searchPerformanceByDay, gooleAnalyticsInsightsCircularLoading } = useAppSelector((state: RootState) => state.insightsState);

    return (
        <Container>
            <Header>
                {translations.dashboard!.searchPerformanceHeader}
            </Header>
            <Content>
                <CustomCircleLoader isLoading={gooleAnalyticsInsightsCircularLoading} />
                <ContentInner>
                    <Box>
                        <Box>
                            <Typography>
                                {searchPerformanceByDay?.totalUniqueSearches?.toLocaleString(locale) ?? '0'}
                            </Typography>
                            <Link href={'/search-reports/searches'}>
                                <Icons.ArrowOutwardOutlined />
                            </Link>
                        </Box>
                        <Typography>
                            {translations.dashboard!.totalUniqueSeaches}
                        </Typography>
                    </Box>
                    <Box>
                        <Box>
                            <Typography>
                                {searchPerformanceByDay?.totalZeroResults.toLocaleString(locale) ?? '0'}
                            </Typography>
                            <Link href={'/search-reports/zero-result-searches'}>
                                <Icons.ArrowOutwardOutlined />
                            </Link>
                        </Box>
                        <Typography>
                            {translations.dashboard!.zeroResultSearches}
                        </Typography>
                    </Box>
                </ContentInner>
            </Content>
        </Container >
    );
};

export default SearchPerformanceCard;
