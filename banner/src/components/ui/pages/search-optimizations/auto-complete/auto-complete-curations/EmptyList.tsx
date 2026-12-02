import React from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { setFormAction } from '@/store/auto-complete-curations/action';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Box } from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-curations/styles/EmptyList.style';

const EmptyList: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    return (
        <EmptyListBox>
            <Icons.ComputerAdd />
            <Box>
                <Typography>
                    {translations.autoComplete!.emptyAutoCompleteCurationsListTitle}
                </Typography>
                <Typography>
                    {translations.autoComplete!.emptyAutoCompleteCurationsListSubTitle}
                </Typography>
            </Box>
            <Button
                startIcon={<Icons.Add />}
                variant="outlined"
                onClick={() => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }))}
                data-automationtestid='emptylistbox-addbutton'
            >
                {translations.autoComplete!.addCustomPopularSearchButtonLabel}
            </Button>
        </EmptyListBox>
    );
};

export default EmptyList;
