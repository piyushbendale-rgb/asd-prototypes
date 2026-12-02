import React from 'react';
import { useTranslation } from '@/store';
import { capitalizeString } from '@/utils/string';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { PersonalizedSegmentStats } from '@/models/PersonalizedSegmentStats';
import { FlexBox, Wrapper, ToolTipBox, PlatformBox, StatusBox } from '@/components/ui/pages/off-site/recommendation-profiles/personalized-segments/styles/PersonalizedSegmentsTabContent.style';

const ProviderStatus: React.FC<
    {
        marketingProviderSegmentStatsValue: PersonalizedSegmentStats
    }
> = (
    {
        marketingProviderSegmentStatsValue
    }
) => {
        const { translations } = useTranslation();
        return (
            <Wrapper>
                <FlexBox>
                    <PlatformBox>
                        <Typography>{translations.marketingAutomation!.platformLabel}</Typography>
                        <Typography>{capitalizeString(marketingProviderSegmentStatsValue?.platform || '')}</Typography>
                    </PlatformBox>
                    <StatusBox>
                        <Box>
                            <Typography>{translations.marketingAutomation!.statusLabel}</Typography>
                            <ToolTipBox>
                                <Tooltip
                                    placement='top'
                                    title={
                                        marketingProviderSegmentStatsValue?.status.isConnected
                                            ? translations.marketingAutomation!.providerStatusTooltipForConnectedTo.replace('__providerName__', capitalizeString(marketingProviderSegmentStatsValue.platform))
                                            : translations.marketingAutomation!.providerStatusTooltipForDisconnectedFrom.replace('__providerName__', capitalizeString(marketingProviderSegmentStatsValue.platform))
                                    }
                                >
                                    <Icons.SettingsInputAntenna color={marketingProviderSegmentStatsValue?.status.isConnected ? 'inherit' : 'disabled'} />
                                </Tooltip>
                                <Tooltip
                                    placement='top'
                                    title={
                                        marketingProviderSegmentStatsValue?.status.hasPlatformCustomerData
                                            ? translations.marketingAutomation!.mappingStatusTooltipForConnectedTo
                                            : translations.marketingAutomation!.mappingStatusTooltipForDisconnectedFrom
                                    }
                                >
                                    <Icons.AccountTreeOutlined color={marketingProviderSegmentStatsValue?.status.hasPlatformCustomerData ? 'inherit' : 'disabled'} />
                                </Tooltip>
                                <Tooltip
                                    placement='top'
                                    title={
                                        marketingProviderSegmentStatsValue?.status.hasBeaconLoginEvents
                                            ? translations.marketingAutomation!.loginEventStatusTooltipForConnectedTo
                                            : translations.marketingAutomation!.loginEventStatusTooltipForDisconnectedFrom
                                    }
                                >
                                    <Icons.AccountCircleOutlined color={marketingProviderSegmentStatsValue?.status.hasBeaconLoginEvents ? 'inherit' : 'disabled'} />
                                </Tooltip>
                                <Tooltip
                                    placement='top'
                                    title={
                                        marketingProviderSegmentStatsValue?.status.segmentDataUploaded
                                            ? translations.marketingAutomation!.uploadStatusTooltipForConnectedTo
                                            : translations.marketingAutomation!.uploadStatusTooltipForDisconnectedFrom
                                    }
                                >
                                    <Icons.WifiTethering color={marketingProviderSegmentStatsValue?.status.segmentDataUploaded ? 'inherit' : 'disabled'} />
                                </Tooltip>
                            </ToolTipBox>
                        </Box>
                    </StatusBox>
                </FlexBox>
            </Wrapper>
        );
    };

export default ProviderStatus;
