import React from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { setFormAction } from '@/store/email-recommendation-profiles/action';
import { Box } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/styles/EmptyList.style';

const EmptyList: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    return (
        <EmptyListBox data-automationtestid='emptylistbox'>
            <Icons.ComputerAdd />
            <Box>
                <Typography>
                    {translations.marketingAutomation!.emptyMessageRecommendationListTitle}
                </Typography>
                <Typography>
                    {translations.marketingAutomation!.emptyMessageRecommendationListSubtitle}
                </Typography>
            </Box>
            <Button
                startIcon={<Icons.Add />}
                variant='outlined'
                onClick={() => appDispatch(setFormAction({ type: 'OPEN_SELECT_FORM' }))}
                data-automationtestid='emptylistbox-addbutton'
            >
                {translations.marketingAutomation!.addNewProfileButtonLabel}
            </Button>
        </EmptyListBox>
    );
};

export default EmptyList;
