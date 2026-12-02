import React from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { setFormAction } from '@/store/fields/filtering-action';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Box } from '@/components/ui/pages/display-settings/filtering/styles/EmptyList.style';

const EmptyList: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    const onClickAdd = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));

    return (
        <EmptyListBox data-automationtestid='emptylistbox'>
            <Icons.ComputerAdd />
            <Box>
                <Typography>
                    {translations.filtering!.emptyFilteringListTitle}
                </Typography>
                <Typography>
                    {translations.filtering!.emptyFilteringListSubtitle}
                </Typography>
            </Box>
            <Button
                startIcon={<Icons.Add />}
                variant="outlined"
                onClick={onClickAdd}
                data-automationtestid='emptylistbox-addbutton'>
                {translations.filtering!.addNewFilterButtonLabel}
            </Button>
        </EmptyListBox >
    );
};

export default EmptyList;
