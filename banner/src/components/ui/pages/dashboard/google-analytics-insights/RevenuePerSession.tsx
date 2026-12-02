import React from 'react';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell } from 'recharts';
import { RootState, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { Title, List, ListItem, BarChartWrapper } from '@/components/ui/pages/dashboard/google-analytics-insights/styles/Index.style';

const RevenuePerSession = () => {
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const { googleAnalyticsInsightProcessed } = useAppSelector((state: RootState) => state.insightsState);

    return (
        <Box>
            <Title>{translations.dashboard!.revenuePerSessionLabel}</Title>
            <BarChartWrapper>
                <ResponsiveContainer width='50%' height={224}>
                    <BarChart data={[
                        { name: translations.dashboard!.withSearchLabel, value: googleAnalyticsInsightProcessed?.revenuePerVisitWithSearch },
                        { name: translations.dashboard!.withoutSearchLabel, value: googleAnalyticsInsightProcessed?.revenuePerVisitWithoutSearch },
                    ]}>
                        <XAxis dataKey='name' hide />
                        <Bar dataKey='value'>
                            <Cell fill={theme.palette.primary.light} />
                            <Cell fill={theme.palette.athos.custom08} />
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </BarChartWrapper>

            <List>
                <ListItem>
                    <Typography>
                        <span style={{ background: theme.palette.primary.light }} />
                        {translations.dashboard!.withSearchLabel}
                    </Typography>
                    <Typography>
                        {selectedWebsite?.currencyCode} {Number(googleAnalyticsInsightProcessed?.revenuePerVisitWithSearch ?? 0).toFixed(2)}
                    </Typography>
                </ListItem>

                <ListItem>
                    <Typography>
                        <span style={{ background: theme.palette.athos.custom08 }} />
                        {translations.dashboard!.withoutSearchLabel}
                    </Typography>
                    <Typography>
                        {selectedWebsite?.currencyCode} {Number(googleAnalyticsInsightProcessed?.revenuePerVisitWithoutSearch ?? 0).toFixed(2)}
                    </Typography>
                </ListItem>
            </List>
        </Box >
    );
};

export default RevenuePerSession;
