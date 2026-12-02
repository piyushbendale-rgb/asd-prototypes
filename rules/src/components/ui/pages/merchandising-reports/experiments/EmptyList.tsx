import React from 'react';
import { useTranslation } from '@/store';
import RefreshIcon from '@mui/icons-material/Refresh';
import Icons from '@/components/ui/common/elements/Icons';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Box } from '@/components/ui/pages/merchandising-reports/experiments/styles/AuthExpiry.style';

const EmptyList: React.FC<
    {
        type: 'CURRENT' | 'PAST'
    }

> = (
    {
        type
    }
) => {
        const { translations } = useTranslation();

        return (
            <EmptyListBox data-automationtestid='listbox'>
                <Icons.BarChart />
                <Box>
                    <Typography>
                        {type === 'CURRENT'
                            ? translations.experimentsReport!.currentCampaignsEmptyListTitle
                            : translations.experimentsReport!.pastCampaignsEmptyListTitle
                        }
                    </Typography>
                    <Typography>
                        {type === 'CURRENT'
                            ? translations.experimentsReport!.currentCampaignsEmptySubtitle
                            : translations.experimentsReport!.pastCampaignsEmptySubtitle}
                    </Typography>
                </Box>
                {type && <Button
                    startIcon={<RefreshIcon />}
                    variant="outlined"
                    href={'/visual-merchandising/campaigns'}
                    target={'_self'}
                    data-automationtestid='go-to-campaigns-page-button'
                >
                    {translations.experimentsReport!.currentCampaignsButtonText}
                </Button>}
            </EmptyListBox>
        );
    };

export default EmptyList;
