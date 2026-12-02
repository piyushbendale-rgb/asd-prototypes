import React from 'react';
import theme from '@/components/theme';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import { CampaignStatus as StatusType } from '@/enums/campaign-status';
import { CampaignPublishStatus } from '@/enums/campaigns-publish-status';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { StatusChip } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/styles/CampaignStatus.style';
import { SectionSubtitle, SectionTitle, Status } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/styles/ToolbarContent.style';

const CampaignStatus: React.FC<{}> = () => {
    const { publishStatus, campaignStatus } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { translations } = useTranslation();

    let toolTipMessage = null;
    let statusMessage = '';

    // Handle publishStatus tooltip
    switch (publishStatus) {
        case CampaignPublishStatus.ERROR:
            toolTipMessage = translations.campaignEditor!.campaignTooltipStatusError;
            break;
        case CampaignPublishStatus.TAKING_TOO_LONG:
            toolTipMessage = translations.campaignEditor!.campaignTooltipStatusPendingError;
            break;
        default:
            toolTipMessage = '';
    }

    // Handle campaignStatus and override tooltip if needed
    switch (campaignStatus) {
        case StatusType.LIVE:
            statusMessage = translations.campaignEditor!.campaignStatusLive;
            toolTipMessage = '';
            break;
        case StatusType.SCHEDULED:
            statusMessage = translations.campaignEditor!.campaignStatusScheduled;
            toolTipMessage = '';
            break;
        case StatusType.SAVED:
            statusMessage = translations.campaignEditor!.campaignStatusSaved;
            // keep tooltipMessage from publishStatus
            break;
        case StatusType.DRAFT:
            statusMessage = translations.campaignEditor!.campaignStatusDraft;
            toolTipMessage = '';
            break;
        case StatusType.ENDED:
            statusMessage = translations.campaignEditor!.campaignStatusEnded;
            break;
        case StatusType.OVERRIDDEN:
            statusMessage = translations.campaignEditor!.campaignStatusOverridden;
            break;
        default:
            statusMessage = '';
            toolTipMessage = '';
    }

    return (
        <Status display="flex" flexDirection="column" gap={1} active={publishStatus === CampaignPublishStatus.PUBLISHED}>
            <Box display="flex" alignItems="center" gap={2}>
                <SectionTitle>{translations.campaignEditor!.campaignStatusLabel}</SectionTitle>
                {
                    toolTipMessage
                    && <Tooltip title={toolTipMessage}>
                        <Icons.InfoOutlined sx={{ width: '20px', height: '20px', color: theme.palette.primary.main }} />
                    </Tooltip>
                }
                <StatusChip
                    label={statusMessage}
                    campaignStatus={campaignStatus}
                />
            </Box>
            <SectionSubtitle>{translations.campaignEditor!.campaignStatusNote}</SectionSubtitle>
        </Status>
    );
};

export default CampaignStatus;
