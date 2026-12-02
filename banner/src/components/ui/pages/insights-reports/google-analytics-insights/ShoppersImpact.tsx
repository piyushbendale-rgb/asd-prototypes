import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import GoogleAnalyticsInsightsImpactType from '@/enums/google-analytics-insights-impact-type';
import { CardContainer, Title, RateContainer, SearchImpact } from '@/components/ui/pages/insights-reports/google-analytics-insights/styles/ShoppersImpact.style';

const ShoppersImpact = () => {
    const { translations } = useTranslation();
    const { googleAnalyticsInsightProcessed } = useAppSelector((state: RootState) => state.insightsState);

    const ImpactIcon =
        googleAnalyticsInsightProcessed?.valuableRateImpactType === GoogleAnalyticsInsightsImpactType.MORE
            ? Icons.ArrowUpwardOutlined
            : googleAnalyticsInsightProcessed?.valuableRateImpactType === GoogleAnalyticsInsightsImpactType.LESS
                ? Icons.ArrowDownwardOutlined
                : Icons.RemoveOutlined;

    return (
        <CardContainer>
            <Title>{translations.googleAnalyticsInsightsReport!.shoppersWhoUseSearchTitle}</Title>
            <RateContainer>
                <Typography>
                    <strong>{googleAnalyticsInsightProcessed?.conversionRateImpactMultiplier.toFixed(1) ?? 0}&times;</strong> {translations.googleAnalyticsInsightsReport!.LikelyLabel.replace('__IMPACTTEXT__', `${googleAnalyticsInsightProcessed?.conversionRateImpactType ?? ''}`)}
                </Typography>
                <Typography>
                    <strong>{googleAnalyticsInsightProcessed?.averageOrderValueImpactMultiplier.toFixed(1) ?? 0}&times;</strong> {translations.googleAnalyticsInsightsReport!.spentLabel.replace('__IMPACTTEXT__', `${googleAnalyticsInsightProcessed?.averageOrderValueImpactType ?? ''}`)}
                </Typography>
                <SearchImpact highLowStatus={googleAnalyticsInsightProcessed?.valuableRateImpactType}>
                    <ImpactIcon />
                    <Typography>{googleAnalyticsInsightProcessed?.valuableRateValue.toFixed(1) ?? 0}&times;</Typography>
                    <Typography>{googleAnalyticsInsightProcessed?.valuableRateImpactType} {translations.googleAnalyticsInsightsReport!.ValuableLabel}</Typography>
                </SearchImpact>
            </RateContainer>
        </CardContainer>
    );
};

export default ShoppersImpact;
