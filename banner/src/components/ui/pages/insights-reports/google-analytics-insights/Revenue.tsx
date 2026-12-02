import React from 'react';
import theme from '@/components/theme';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { RootState, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import GoogleAnalyticsInsightsImpactType from '@/enums/google-analytics-insights-impact-type';
import { CircleContainer, CardContainer, Title, ChartBlock, SearchData, ChartData, RateContainer, RateData, SearchImpact } from '@/components/ui/pages/insights-reports/google-analytics-insights/styles/Visits.style';

const Revenue = () => {
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { googleAnalyticsInsightProcessed } = useAppSelector((state: RootState) => state.insightsState);
    const COLORS = [`${theme.palette.primary.light}`, `${theme.palette.athos.custom08}`];
    const ImpactIcon =
        googleAnalyticsInsightProcessed?.conversionRateImpactType === GoogleAnalyticsInsightsImpactType.MORE
            ? Icons.ArrowUpwardOutlined
            : googleAnalyticsInsightProcessed?.conversionRateImpactType === GoogleAnalyticsInsightsImpactType.LESS
                ? Icons.ArrowDownwardOutlined
                : Icons.RemoveOutlined;

    return (
        <CardContainer>
            <Title><Icons.PaymentsOutlined />{translations.googleAnalyticsInsightsReport!.revenueLabel}</Title>
            <ChartBlock>
                <ChartData>
                    <CircleContainer>
                        <ResponsiveContainer width='100%' height='100%'>
                            <PieChart>
                                <Pie
                                    data={[
                                        { name: translations.googleAnalyticsInsightsReport!.withSearchLabel, value: googleAnalyticsInsightProcessed?.revenueWithSearch },
                                        { name: translations.googleAnalyticsInsightsReport!.withoutSearchLabel, value: googleAnalyticsInsightProcessed?.revenueWithoutSearch }
                                    ]}
                                    dataKey='value'
                                    nameKey='name'
                                    cx='50%'
                                    cy='50%'
                                    innerRadius={35}
                                    outerRadius={60}
                                >
                                    {[googleAnalyticsInsightProcessed?.revenueWithSearch, googleAnalyticsInsightProcessed?.revenueWithoutSearch].map((_, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </CircleContainer>
                    <Box>
                        <strong>{Math.round(googleAnalyticsInsightProcessed?.revenueImpactPercent ?? 0)}&#37;</strong> {translations.googleAnalyticsInsightsReport!.revenueSearchLabel}
                    </Box>
                </ChartData>
                <SearchData>
                    <Box>
                        <Typography>
                            {selectedWebsite?.currencySymbol} {Math.round(googleAnalyticsInsightProcessed?.revenueWithSearch ?? 0).toLocaleString()}
                        </Typography>
                        <Typography>{translations.googleAnalyticsInsightsReport!.withSearchLabel}</Typography>
                    </Box>
                    <Box>
                        <Typography>
                            {selectedWebsite?.currencySymbol} {Math.round(googleAnalyticsInsightProcessed?.revenueWithoutSearch ?? 0).toLocaleString()}
                        </Typography>
                        <Typography>{translations.googleAnalyticsInsightsReport!.withoutSearchLabel}</Typography>
                    </Box>
                </SearchData>
            </ChartBlock>
            <RateContainer>
                <Typography>{translations.googleAnalyticsInsightsReport!.conversionRateLabel}</Typography>
                <RateData>
                    <Box>
                        <Box>
                            <Typography>
                                {googleAnalyticsInsightProcessed?.conversionRateWithSearch.toFixed(2) ?? 0}&#37;
                            </Typography>
                            <Typography>{translations.googleAnalyticsInsightsReport!.withSearchLabel}</Typography>
                        </Box>
                        <Box>
                            <Typography>
                                {googleAnalyticsInsightProcessed?.conversionRateWithoutSearch.toFixed(2) ?? 0}&#37;
                            </Typography>
                            <Typography>{translations.googleAnalyticsInsightsReport!.withoutSearchLabel}</Typography>
                        </Box>
                    </Box>
                    <SearchImpact highLowStatus={googleAnalyticsInsightProcessed?.conversionRateImpactType}>
                        <Box>
                            <ImpactIcon />
                            <Typography>{googleAnalyticsInsightProcessed?.conversionRateImpactMultiplier.toFixed(1) ?? 0}&times;</Typography>
                            <Typography>
                                {translations.googleAnalyticsInsightsReport!.searchImpactLabel}
                            </Typography>
                        </Box>
                    </SearchImpact>
                </RateData>
            </RateContainer>
        </CardContainer >
    );
};

export default Revenue;
