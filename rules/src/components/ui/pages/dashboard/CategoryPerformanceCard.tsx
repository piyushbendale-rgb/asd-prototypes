import React from 'react';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CustomCircleLoader from '@/components/ui/common/custom-circle-loader/Index';
import { RootState, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { Container, Header, Content, Wrapper } from '@/components/ui/pages/dashboard/styles/CategoryPerformanceCard.style';

const CategoryPerformanceCard: React.FC = () => {
    const selectedWebsite = useSelectedWebsite();
    const { translations, locale } = useTranslation();
    const { categoryPerformanceByDay, gooleAnalyticsInsightsCircularLoading } = useAppSelector((state: RootState) => state.insightsState);

    const metrics = [
        {
            value: categoryPerformanceByDay?.totalCollections.toLocaleString(locale) ?? '0',
            label: translations.dashboard!.categoryTotalCollection,
            icon: 'CollectionsBookmarkOutlined'
        },
        {
            value: ((categoryPerformanceByDay?.clickThroughRate ?? 0) * 100).toFixed(2) + '%',
            label: translations.dashboard!.categoryAvgCTR,
            icon: 'TouchAppOutlined'
        },
        {
            value: categoryPerformanceByDay?.totalPageViews.toLocaleString(locale) ?? '0',
            label: translations.dashboard!.categoryTotalPageViews,
            icon: 'RemoveRedEyeOutlined'
        },
        {
            value: (categoryPerformanceByDay?.totalRevenue?.toLocaleString(locale, {
                style: 'currency',
                currency: selectedWebsite.currencyCode || 'USD'
            }) ?? '0'),
            label: translations.dashboard!.categoryTotalRevenue,
            icon: 'ShoppingCartOutlined'
        },
    ];

    return (
        <Container>
            <Header>
                <Typography>
                    {translations.dashboard!.categoryPerformanceHeader}
                </Typography>
                <Link
                    target='_self'
                    href={'/merchandising-reports/category'}>
                    <Icons.ArrowOutwardOutlined />
                </Link>
            </Header>
            <Wrapper>
                <CustomCircleLoader isLoading={gooleAnalyticsInsightsCircularLoading} />
                {metrics.map((metric, index) => {
                    const IconComponent = Icons[metric.icon];
                    return (
                        <Content key={index}>
                            <Box>
                                <Typography>{metric.value}</Typography>
                                {IconComponent && <IconComponent />}
                            </Box>
                            <Typography>{metric.label}</Typography>
                        </Content>
                    );
                })}
            </Wrapper>
        </Container>
    );
};

export default CategoryPerformanceCard;
