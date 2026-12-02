import React from 'react';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Title, List, ListItem, Wrapper, CenterPercentage } from '@/components/ui/pages/dashboard/google-analytics-insights/styles/Index.style';

const Session = () => {
    const { translations } = useTranslation();
    const { googleAnalyticsInsightProcessed } = useAppSelector((state: RootState) => state.insightsState);
    const COLORS = [`${theme.palette.primary.light}`, `${theme.palette.athos.custom08}`];

    return (
        <Box sx={{ borderRight: `1px solid ${theme.palette.athos.custom08}` }}>
            <Title>{translations.dashboard!.sessionsLabel}</Title>
            <Wrapper>
                <CenterPercentage>
                    {Number(googleAnalyticsInsightProcessed?.visitsImpactPercent ?? 0).toFixed(1)}&#37;
                </CenterPercentage>
                <ResponsiveContainer width='100%' height='100%'>
                    <PieChart>
                        <Pie
                            data={[
                                { name: translations.dashboard!.withSearchLabel, value: googleAnalyticsInsightProcessed?.visitsWithSearch },
                                { name: translations.dashboard!.withoutSearchLabel, value: googleAnalyticsInsightProcessed?.visitsWithoutSearch },
                            ]}
                            dataKey='value'
                            nameKey='name'
                            cx='50%'
                            cy='50%'
                            innerRadius={35}
                            outerRadius={60}
                        >
                            {[googleAnalyticsInsightProcessed?.visitsWithSearch,
                            googleAnalyticsInsightProcessed?.visitsWithoutSearch,].map((_, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </Wrapper>
            <List>
                <ListItem>
                    <Typography><span style={{ background: theme.palette.primary.light }}></span>{translations.dashboard!.withSearchLabel}</Typography>
                    <Typography>{googleAnalyticsInsightProcessed?.visitsWithSearch.toLocaleString() ?? 0}</Typography>
                </ListItem>
                <ListItem>
                    <Typography><span style={{ background: theme.palette.athos.custom08 }}></span>{translations.dashboard!.withoutSearchLabel}</Typography>
                    <Typography>{googleAnalyticsInsightProcessed?.visitsWithoutSearch.toLocaleString() ?? 0}</Typography>
                </ListItem>
            </List>
        </Box>
    );
};

export default Session;
