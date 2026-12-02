import React from 'react';
import { useTranslation, useAppDispatch } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { setFormAction } from '@/store/background-filter/action';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Box } from '@/components/ui/pages/search-optimizations/background-configurations/background-filters/styles/EmptyList.style';

const EmptyList: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    return (
        <EmptyListBox data-automationtestid='emptylistbox'>
            <Icons.ComputerAdd />
            <Box>
                <Typography>
                    {translations.backgroundConfigurations!.emptyFilterListTitle}
                </Typography>
                <Typography>
                    {translations.backgroundConfigurations!.emptyFilterListSubtitle}
                </Typography>
            </Box>
            <Button
                startIcon={<Icons.Add />}
                variant="outlined"
                onClick={() => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }))}
                data-automationtestid='emptylistbox-addbutton'
            >
                {translations.backgroundConfigurations!.addFilterButtonLabel}
            </Button>
        </EmptyListBox>
    );
};

export default EmptyList;
