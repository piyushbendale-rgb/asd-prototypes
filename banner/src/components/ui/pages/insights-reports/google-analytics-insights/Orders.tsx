import React from 'react';
import theme from '@/components/theme';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';;
import Typography from '@/components/ui/common/elements/layout/Typography';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { RootState, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import GoogleAnalyticsInsightsImpactType from '@/enums/google-analytics-insights-impact-type';
import { CircleContainer, CardContainer, Title, ChartBlock, SearchData, ChartData, RateContainer, RateData, SearchImpact } from '@/components/ui/pages/insights-reports/google-analytics-insights/styles/Visits.style';

const Orders = () => {
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { googleAnalyticsInsightProcessed } = useAppSelector((state: RootState) => state.insightsState);
    const COLORS = [`${theme.palette.primary.light}`, `${theme.palette.athos.custom08}`];
    const ImpactIcon =
        googleAnalyticsInsightProcessed?.revenuePerVisitImpactType === GoogleAnalyticsInsightsImpactType.MORE
            ? Icons.ArrowUpwardOutlined
            : googleAnalyticsInsightProcessed?.revenuePerVisitImpactType === GoogleAnalyticsInsightsImpactType.LESS
                ? Icons.ArrowDownwardOutlined
                : Icons.RemoveOutlined;

    return (
        <CardContainer>
            <Title><Icons.ShoppingBagOutlined />{translations.googleAnalyticsInsightsReport!.ordersLabel}</Title>
            <ChartBlock>
                <ChartData>
                    <CircleContainer>
                        <ResponsiveContainer width='100%' height='100%'>
                            <PieChart>
                                <Pie
                                    data={[
                                        { name: translations.googleAnalyticsInsightsReport!.withSearchLabel, value: googleAnalyticsInsightProcessed?.ordersWithSearch },
                                        { name: translations.googleAnalyticsInsightsReport!.withoutSearchLabel, value: googleAnalyticsInsightProcessed?.ordersWithoutSearch }
                                    ]}
                                    dataKey='value'
                                    nameKey='name'
                                    cx='50%'
                                    cy='50%'
                                    innerRadius={35}
                                    outerRadius={60}
                                >
                                    {[googleAnalyticsInsightProcessed?.ordersWithSearch, googleAnalyticsInsightProcessed?.ordersWithoutSearch].map((_, index) => (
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
                        <strong>{Math.round(googleAnalyticsInsightProcessed?.ordersImpactPercent || 0)}%</strong> {translations.googleAnalyticsInsightsReport!.ordersSearchLabel}
                    </Box>
                </ChartData>
                <SearchData>
                    <Box>
                        <Typography>{Number(googleAnalyticsInsightProcessed?.ordersWithSearch || 0).toLocaleString()}</Typography>
                        <Typography>{translations.googleAnalyticsInsightsReport!.withSearchLabel}</Typography>
                    </Box>
                    <Box>
                        <Typography>{Number(googleAnalyticsInsightProcessed?.ordersWithoutSearch || 0).toLocaleString()}</Typography>
                        <Typography>{translations.googleAnalyticsInsightsReport!.withoutSearchLabel}</Typography>
                    </Box>
                </SearchData>
            </ChartBlock>
            <RateContainer>
                <Typography>{translations.googleAnalyticsInsightsReport!.revenuePerVisitLabel}</Typography>
                <RateData>
                    <Box>
                        <Box>
                            <Typography>
                                {selectedWebsite?.currencySymbol} {Number(googleAnalyticsInsightProcessed?.revenuePerVisitWithSearch || 0).toFixed(2)}
                            </Typography>
                            <Typography>{translations.googleAnalyticsInsightsReport!.withSearchLabel}</Typography>
                        </Box>
                        <Box>
                            <Typography>
                                {selectedWebsite?.currencySymbol} {Number(googleAnalyticsInsightProcessed?.revenuePerVisitWithoutSearch || 0).toFixed(2)}
                            </Typography>
                            <Typography>{translations.googleAnalyticsInsightsReport!.withoutSearchLabel}</Typography>
                        </Box>
                    </Box>
                    <SearchImpact highLowStatus={googleAnalyticsInsightProcessed?.revenuePerVisitImpactType}>
                        <Box>
                            <ImpactIcon />
                            <Typography>
                                {Number(googleAnalyticsInsightProcessed?.revenuePerVisitImpactMultiplier || 0).toFixed(1)}&times;
                            </Typography>
                            <Typography>{translations.googleAnalyticsInsightsReport!.searchImpactLabel}</Typography>
                        </Box>
                    </SearchImpact>
                </RateData>
            </RateContainer>
        </CardContainer>
    );
};

export default Orders;
