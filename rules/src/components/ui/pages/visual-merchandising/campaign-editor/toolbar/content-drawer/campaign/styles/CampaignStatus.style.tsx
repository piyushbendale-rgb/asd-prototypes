import theme from '@/components/theme';
import { styled } from '@mui/material';
import { CampaignStatus } from '@/enums/campaign-status';
import Chip from '@/components/ui/common/elements/data-display/Chip';

const withOpacity = (hex: string, opacity: number) => {
    const alpha = Math.round(opacity * 255).toString(16).padStart(2, '0');
    return `${hex}${alpha}`;
};

const statusBaseColors: Record<CampaignStatus, string> = {
    [CampaignStatus.LIVE]: theme.palette.cyan.accent4,
    [CampaignStatus.SCHEDULED]: theme.palette.blue.main,
    [CampaignStatus.SAVED]: theme.palette.blue.main,
    [CampaignStatus.DRAFT]: theme.palette.orange.dark3,
    [CampaignStatus.OVERRIDDEN]: theme.palette.blue.dark3, //TODO: Add color for overridden
    [CampaignStatus.ENDED]: '#DADADA', //TODO: Color not available in palette
};

const statusOpacities: Partial<Record<CampaignStatus, number>> = {
    [CampaignStatus.LIVE]: 0.3,
    [CampaignStatus.SCHEDULED]: 0.3,
    [CampaignStatus.SAVED]: 0.3,
    [CampaignStatus.DRAFT]: 0.5,
    [CampaignStatus.OVERRIDDEN]: 0.5,  //TODO: Add color for overridden
    [CampaignStatus.ENDED]: 1,
};

export const StatusChip = styled(Chip,
    {
        shouldForwardProp: (prop) => prop !== 'campaignStatus',
    }
)<
    {
        campaignStatus: CampaignStatus;
    }
>(
    (
        {
            campaignStatus
        }
    ) => {
        const base = statusBaseColors[campaignStatus];
        const opacity = statusOpacities[campaignStatus] ?? 1;
        const bgColor = withOpacity(base, opacity);

        return {
            '&.MuiChip-colorDefault': {
                backgroundColor: bgColor,
                color: theme.palette.primary.main,
            },
        };
    }
);
