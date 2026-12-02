import React from 'react';
import dayjs from 'dayjs';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { GoogleAnalyticsDailyRevenue } from '@/models/GoogleAnalyticsDailyRevenue';
import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip, YAxis } from 'recharts';
import { RootState, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { Title, BarChartWrapper } from '@/components/ui/pages/dashboard/google-analytics-insights/styles/Index.style';

const TotalSearchRevenue = () => {
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { googleAnalyticsDailyRevenue } = useAppSelector((state: RootState) => state.insightsState);

    return (
        <Box>
            <Title>{translations.dashboard!.dailyRevenueLabel}</Title>
            <BarChartWrapper sx={{ height: '261px', mt: '10px' }}>
                <ResponsiveContainer>
                    <BarChart data={
                        googleAnalyticsDailyRevenue?.map((item: GoogleAnalyticsDailyRevenue) => ({
                            date: dayjs(item.date, 'YYYYMMDD').format('MM-DD'),
                            revenue: Number(item.purchaseRevenue)
                        }))}
                    >
                        <YAxis
                            tick={{ fontSize: 8 }}
                            tickFormatter={(value: number) => `${selectedWebsite?.currencyCode}${value.toLocaleString()}`}
                        />
                        <XAxis
                            dataKey='date'
                            interval={'preserveStartEnd'}
                            tick={{ fontSize: 8 }}
                        />
                        <Tooltip
                            formatter={(value: number) => `${selectedWebsite?.currencySymbol + value.toLocaleString()}`}
                            labelFormatter={(label: string) => dayjs(label, 'MM DD').format('MMMM D YYYY')}
                        />
                        <Bar
                            dataKey='revenue'
                            fill={theme.palette.primary.light}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </BarChartWrapper>
        </Box>
    );
};

export default TotalSearchRevenue;
