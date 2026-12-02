import React from 'react';
import theme from '@/components/theme';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { RootState, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import GoogleAnalyticsInsightsImpactType from '@/enums/google-analytics-insights-impact-type';
import { CircleContainer, CardContainer, Title, ChartBlock, SearchData, ChartData, RateContainer, RateData, SearchImpact } from '@/components/ui/pages/insights-reports/google-analytics-insights/styles/Visits.style';

const Visits = () => {
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { googleAnalyticsInsightProcessed } = useAppSelector((state: RootState) => state.insightsState);
    const COLORS = [`${theme.palette.primary.light}`, `${theme.palette.athos.custom08}`];
    const ImpactIcon = googleAnalyticsInsightProcessed?.averageOrderValueImpactType === GoogleAnalyticsInsightsImpactType.MORE
        ? Icons.ArrowUpwardOutlined
        : googleAnalyticsInsightProcessed?.averageOrderValueImpactType === GoogleAnalyticsInsightsImpactType.LESS
            ? Icons.ArrowDownwardOutlined
            : Icons.RemoveOutlined;

    return (
        <CardContainer>
            <Title><Icons.RemoveRedEyeOutlined />{translations.googleAnalyticsInsightsReport!.visitsLabel}</Title>
            <ChartBlock>
                <ChartData>
                    <CircleContainer>
                        <ResponsiveContainer width='100%' height='100%'>
                            <PieChart>
                                <Pie
                                    data={[
                                        { name: translations.googleAnalyticsInsightsReport!.withSearchLabel, value: googleAnalyticsInsightProcessed?.visitsWithSearch },
                                        { name: translations.googleAnalyticsInsightsReport!.withoutSearchLabel, value: googleAnalyticsInsightProcessed?.visitsWithoutSearch },
                                    ]}
                                    dataKey='value'
                                    nameKey='name'
                                    cx='50%'
                                    cy='50%'
                                    innerRadius={35}
                                    outerRadius={60}
                                >
                                    {[googleAnalyticsInsightProcessed?.visitsWithSearch, googleAnalyticsInsightProcessed?.visitsWithoutSearch].map((_, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </CircleContainer>
                    <Box>
                        <strong>{Math.round(googleAnalyticsInsightProcessed?.visitsImpactPercent ?? 0)}&#37;</strong> {translations.googleAnalyticsInsightsReport!.visitsSearchLabel}
                    </Box>
                </ChartData>
                <SearchData>
                    <Box>
                        <Typography>{googleAnalyticsInsightProcessed?.visitsWithSearch.toLocaleString() ?? 0}</Typography>
                        <Typography>{translations.googleAnalyticsInsightsReport!.withSearchLabel}</Typography>
                    </Box>
                    <Box>
                        <Typography>{googleAnalyticsInsightProcessed?.visitsWithoutSearch.toLocaleString() ?? 0}</Typography>
                        <Typography>{translations.googleAnalyticsInsightsReport!.withoutSearchLabel}</Typography>
                    </Box>
                </SearchData>
            </ChartBlock>
            <RateContainer>
                <Typography>{translations.googleAnalyticsInsightsReport!.averageOrderValueLabel}</Typography>
                <RateData>
                    <Box>
                        <Box>
                            <Typography>{selectedWebsite?.currencySymbol} {googleAnalyticsInsightProcessed?.averageOrderValueWithSearch.toFixed(2) ?? 0}</Typography>
                            <Typography>{translations.googleAnalyticsInsightsReport!.withSearchLabel}</Typography>
                        </Box>
                        <Box>
                            <Typography>{selectedWebsite?.currencySymbol} {googleAnalyticsInsightProcessed?.averageOrderValueWithoutSearch.toFixed(2) ?? 0}</Typography>
                            <Typography>{translations.googleAnalyticsInsightsReport!.withoutSearchLabel}</Typography>
                        </Box>
                    </Box>
                    <SearchImpact highLowStatus={googleAnalyticsInsightProcessed?.averageOrderValueImpactType}>
                        <Box>
                            <ImpactIcon />
                            <Typography>{googleAnalyticsInsightProcessed?.averageOrderValueImpactMultiplier.toFixed(1) ?? 0}&times;</Typography>
                            <Typography>{translations.googleAnalyticsInsightsReport!.searchImpactLabel}</Typography>
                        </Box>
                    </SearchImpact>
                </RateData>
            </RateContainer>
        </CardContainer>
    );
};

export default Visits;
