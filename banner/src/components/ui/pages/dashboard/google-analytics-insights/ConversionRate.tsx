import React from 'react';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell } from 'recharts';
import { Title, List, ListItem, BarChartWrapper } from '@/components/ui/pages/dashboard/google-analytics-insights/styles/Index.style';

const ConversionRate = () => {
    const { translations } = useTranslation();
    const { googleAnalyticsInsightProcessed } = useAppSelector((state: RootState) => state.insightsState);

    return (
        <Box sx={{ borderLeft: `1px solid ${theme.palette.athos.custom08}` }}>
            <Title>{translations.dashboard!.conversionRateLabel}</Title>
            <BarChartWrapper>
                <ResponsiveContainer width='50%' height={224}>
                    <BarChart data={[
                        { name: translations.dashboard!.withSearchLabel, value: googleAnalyticsInsightProcessed?.conversionRateWithSearch },
                        { name: translations.dashboard!.withoutSearchLabel, value: googleAnalyticsInsightProcessed?.conversionRateWithoutSearch },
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
                        {googleAnalyticsInsightProcessed?.conversionRateWithSearch.toFixed(2) ?? 0}&#37;
                    </Typography>
                </ListItem>

                <ListItem>
                    <Typography>
                        <span style={{ background: theme.palette.athos.custom08 }} />
                        {translations.dashboard!.withoutSearchLabel}
                    </Typography>
                    <Typography>
                        {googleAnalyticsInsightProcessed?.conversionRateWithoutSearch.toFixed(2) ?? 0}&#37;
                    </Typography>
                </ListItem>
            </List>
        </Box >
    );
};

export default ConversionRate;
