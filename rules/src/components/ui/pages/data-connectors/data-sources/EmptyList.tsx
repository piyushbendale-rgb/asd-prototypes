import React from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { toggleOpenDataSourceDialogAction } from '@/store/feeds/action';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Box } from '@/components/ui/pages/data-connectors/data-sources/style/EmptyList.style';

const EmptyList = () => {
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    return (
        <EmptyListBox data-automationtestid='emptylistbox'>
            <Icons.ComputerAdd />
            <Box>
                <Typography>
                    {translations.dataSources!.emptyDataSourceTitle}
                </Typography>
                <Typography>
                    {translations.dataSources!.emptyDataSourceSubtitle}
                </Typography >
            </Box>
            <Button
                startIcon={<Icons.Add />}
                variant="outlined"
                onClick={() => appDispatch(toggleOpenDataSourceDialogAction(true))}
                data-automationtestid='emptylistbox-addbutton'
            >
                {translations.dataSources!.dataSourceEmptyPageAddButton}
            </Button>
        </EmptyListBox >
    );
};

export default EmptyList;
