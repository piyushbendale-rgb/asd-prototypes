import React from 'react';
import { useTranslation } from '@/store';
import { CampaignType } from '@/enums/campaigns-type';
import Icons from '@/components/ui/common/elements/Icons';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import AddNewCampaign from '@/components/ui/pages/visual-merchandising/campaigns/AddNewCampaign';
import { Box } from '@/components/ui/pages/visual-merchandising/campaigns/styles/EmptyList.style';

const EmptyList: React.FC<
    {
        type: CampaignType;
    }
> = (
    {
        type,
    }
) => {
        const { translations } = useTranslation();

        return (
            <EmptyListBox data-automationtestid='emptylistbox'>
                <Icons.ComputerAdd />
                <Box>
                    <Typography>
                        {translations.campaign!.emptyMerchandisingListTitle}
                    </Typography>
                    <Typography>
                        {
                            type === CampaignType.TARGETED_CAMPAIGNS
                                ? translations.campaign!.emptyMerchandisingListSubtitle
                                : translations.campaign!.emptyMerchandisingGlobalCampaignListSubtitle
                        }
                    </Typography>
                </Box>
                <AddNewCampaign type={type} />
            </EmptyListBox >
        );
    };

export default EmptyList;
