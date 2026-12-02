import React from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation, } from '@/store';
import { Title, List } from '@/components/ui/pages/insights-reports/google-analytics-insights/styles/SearchSummary.style';

const SearchSummary = () => {
    const { translations } = useTranslation();
    const { authUser } = useAppSelector((state: RootState) => state.authState);
    const { googleAnalyticsInsightProcessed } = useAppSelector((state: RootState) => state.insightsState);
    const formatPercent = (val?: number) => Math.round(val ?? 0).toLocaleString();
    const formatX = (val?: number) => Number(val ?? 0).toFixed(1);

    return (
        <Box>
            <Title>
                {translations.googleAnalyticsInsightsReport!.shoppersLabel.replace('__USERNAME__', `${authUser?.firstName}`)}
                <span>
                    {translations.googleAnalyticsInsightsReport!.useSearchLabel.replace('__SEARCH__', `${formatPercent(googleAnalyticsInsightProcessed?.impactPercentVisits)}`)}
                </span>
            </Title>
            <List>
                <ul>
                    <li>{translations.googleAnalyticsInsightsReport!.thatText}
                        <span>
                            {formatPercent(googleAnalyticsInsightProcessed?.impactPercentVisits)}&#37;
                        </span>
                        {translations.googleAnalyticsInsightsReport!.responsibleText}
                        <span>
                            {Math.round(googleAnalyticsInsightProcessed?.ordersImpactPercent ?? 0)}&#37;
                        </span>
                        {translations.googleAnalyticsInsightsReport!.ordersText}
                        <span>
                            {formatPercent(googleAnalyticsInsightProcessed?.impactPercentRevenue)}&#37;
                        </span>
                        {translations.googleAnalyticsInsightsReport!.revenueText}
                    </li>
                    <li>{translations.googleAnalyticsInsightsReport!.customersText}
                        <span>
                            {formatX(googleAnalyticsInsightProcessed?.conversionRateImpactMultiplier)} {translations.googleAnalyticsInsightsReport!.timesLikelyText.replace('__IMPACTTEXT__', `${googleAnalyticsInsightProcessed?.conversionRateImpactType ?? ''}`)}
                        </span>
                        {translations.googleAnalyticsInsightsReport!.purchaseText}
                        <span>
                            {formatX(googleAnalyticsInsightProcessed?.impactMultiplierAOV)}{translations.googleAnalyticsInsightsReport!.timesText.replace('__IMPACTTEXT__', `${googleAnalyticsInsightProcessed?.revenuePerVisitImpactType ?? ''}`)}
                        </span>
                        {translations.googleAnalyticsInsightsReport!.shoppersText}</li>
                    <li>{translations.googleAnalyticsInsightsReport!.shoppersUseText}
                        <span>
                            {formatX(googleAnalyticsInsightProcessed?.valuableRateValue)}{translations.googleAnalyticsInsightsReport!.timesValuableText.replace('__IMPACTTEXT__', `${googleAnalyticsInsightProcessed?.valuableRateImpactType ?? ''}`)}
                        </span>
                        {translations.googleAnalyticsInsightsReport!.shoppersNotUseSearch}</li>
                </ul>
            </List>
        </Box>
    );
};

export default SearchSummary;
