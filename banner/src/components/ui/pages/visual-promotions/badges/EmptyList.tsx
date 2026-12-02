import React from 'react';
import { setFormAction } from '@/store/badges/action';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Box } from '@/components/ui/pages/visual-promotions/badges/styles/EmptyList.style';

const EmptyList: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    const onClickAdd = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));

    return (
        <EmptyListBox data-automationtestid='emptylistbox'>
            <Icons.ComputerAdd />
            <Box>
                <Typography>
                    {translations.badges!.emptyBadgesListTitle}
                </Typography>
                <Typography>
                    {translations.badges!.emptyBadgesListSubtitle}
                </Typography>
            </Box>
            <Button
                startIcon={<Icons.Add />}
                variant="outlined"
                onClick={onClickAdd}
                data-automationtestid='emptylistbox-addbutton'>
                {translations.badges!.addBadgeButtonLabel}
            </Button>
        </EmptyListBox>
    );
};

export default EmptyList;
