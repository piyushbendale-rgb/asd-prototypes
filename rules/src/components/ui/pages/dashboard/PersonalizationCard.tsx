import React from 'react';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CustomCircleLoader from '@/components/ui/common/custom-circle-loader/Index';
import { RootState, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { Container, Header, Content, Wrapper } from '@/components/ui/pages/dashboard/styles/PersonalizationCard.style';

const PersonalizationCard: React.FC = () => {
    const selectedWebsite = useSelectedWebsite();
    const { translations, locale } = useTranslation();
    const { personalizationPerformanceByDay, gooleAnalyticsInsightsCircularLoading } = useAppSelector((state: RootState) => state.insightsState);

    const metrics = [
        {
            value: personalizationPerformanceByDay?.totalViews?.toLocaleString(locale) ?? '0',
            label: translations.dashboard!.personalizationTotalViewsText,
            icon: 'RemoveRedEyeOutlined'
        },
        {
            value: (personalizationPerformanceByDay?.impressionRate?.toFixed(2) ?? 0) + '%',
            label: translations.dashboard!.personalizationImpressionRateText,
            icon: 'GridViewOutlined'
        },
        {
            value: ((personalizationPerformanceByDay?.clickThroughRate ?? 0) * 100).toFixed(2) + '%',
            label: translations.dashboard!.personalizationClickThroughRateText,
            icon: 'AdsClickOutlined'
        },
        {
            value: (personalizationPerformanceByDay?.totalRevenue?.toLocaleString(locale, {
                style: 'currency',
                currency: selectedWebsite.currencyCode || 'USD'
            }) ?? '0'),
            label: translations.dashboard!.personalizationRevenueText,
            icon: 'ShoppingCartOutlined'
        },
    ];

    return (
        <Container>
            <Header>
                <Box>
                    <Typography>
                        {translations.dashboard!.personalizationTitle}
                    </Typography>
                    <Typography>
                        {translations.dashboard!.personalizationSubTitle}
                    </Typography>
                </Box>
                <Link
                    target='_self'
                    href={'/personalization-reports/product-recommendations'}
                >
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

export default PersonalizationCard;
