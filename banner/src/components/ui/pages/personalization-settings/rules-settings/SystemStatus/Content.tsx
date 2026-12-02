import dayjs from 'dayjs';
import React from 'react';
import utc from 'dayjs/plugin/utc';
import { Typography } from '@mui/material';
import { useAppSelector, useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import OverallStats from '@/components/ui/pages/personalization-settings/rules-settings/SystemStatus/OverallStats';
import BoostedProductsStatsList from '@/components/ui/pages/personalization-settings/rules-settings/SystemStatus/BoostedProductsStatsList';
import SalesStatusUpdateContent from '@/components/ui/pages/personalization-settings/rules-settings/SystemStatus/SalesStatusUpdateContent';
import ExcludedProductsStatsList from '@/components/ui/pages/personalization-settings/rules-settings/SystemStatus/ExcludedProductsStatsList';
import InactiveProductsStatsList from '@/components/ui/pages/personalization-settings/rules-settings/SystemStatus/InactiveProductsStatsList';
import ContextualGroupingsStatsList from '@/components/ui/pages/personalization-settings/rules-settings/SystemStatus/ContextualGroupingsStatsList';
import { Heading, Section, StatusLabel, Container, CardSection } from '@/components/ui/pages/personalization-settings/rules-settings/SystemStatus/styles/Content.style';
dayjs.extend(utc);

const SystemStatusContent: React.FC<
    {
        showHighlighted: boolean
    }
> = (
    {
        showHighlighted
    }
) => {
        const { generatorStatusValues, status: { systemStatus, overallStats } } = useAppSelector(state => state.boostAdminState);
        const { translations } = useTranslation();
        const showAdditionalMessage = systemStatus?.statusMessage && ![generatorStatusValues.COMPLETED, generatorStatusValues.QUEUED_FOR_CANCELLATION].includes(systemStatus.status);

        return (
            <>
                <Section>
                    <Heading>{translations.personalizationSettings!.currentStatusSectionHeading}</Heading>
                    <StatusLabel highlighted={showHighlighted}>
                        {translations.personalizationSettings!.currentStatusLabel}
                        <span>
                            {translations.personalizationSettings!['currentStatus_' + systemStatus?.status]}
                            {showAdditionalMessage && `: ${systemStatus?.statusMessage}`}
                        </span>
                    </StatusLabel>
                    <StatusLabel>
                        {translations.personalizationSettings!.lastUpdatedLabel}
                        <span>
                            {systemStatus?.lastUpdatedAt ? dayjs(systemStatus.lastUpdatedAt).local().format('MMM DD, YYYY, hh:mm A') : 'N/A'}
                        </span>
                    </StatusLabel>
                </Section>
                <Section>
                    <SalesStatusUpdateContent />
                </Section>
                <Section>
                    <Heading>{translations.personalizationSettings!.overallStatsTableHeading}</Heading>
                    <Container>
                        <Box>
                            {overallStats?.slice(0, 5).map(stat => (
                                <CardSection key={stat.name}>
                                    <Typography>
                                        {stat.stat}
                                    </Typography>
                                    <Typography>
                                        {translations.personalizationSettings!['overallStatsLabel' + stat.name]}
                                    </Typography>
                                </CardSection>
                            ))}
                        </Box>
                        <OverallStats overallStats={overallStats} />
                    </Container>
                </Section>
                <Box>
                    <BoostedProductsStatsList />
                    <ContextualGroupingsStatsList />
                    <ExcludedProductsStatsList />
                    <InactiveProductsStatsList />
                </Box>
            </>
        );
    };

export default SystemStatusContent;
