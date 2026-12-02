import React from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { setFormAction } from '@/store/query-replacement/action';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Box } from '@/components/ui/pages/search-optimizations/query-replacement/styles/EmptyList.style';

const EmptyList: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    return (
        <EmptyListBox data-automationtestid='emptylistbox'>
            <Icons.ComputerAdd />
            <Box>
                <Typography>
                    {translations.queryReplacements!.emptyQueryReplacementListTitle}
                </Typography>
                <Typography>
                    {translations.queryReplacements!.emptyQueryReplacementListSubtitle}
                </Typography>
            </Box>
            <Button
                startIcon={<Icons.Add />}
                variant="outlined"
                onClick={() => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }))}
                data-automationtestid='emptylistbox-addbutton'
            >
                {translations.queryReplacements!.addFilterButtonLabel}
            </Button>
        </EmptyListBox >
    );
};

export default EmptyList;
