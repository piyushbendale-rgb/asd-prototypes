import React from 'react';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Box } from '@/components/ui/pages/data-sync/styles/EmptyList.style';

const EmptyList: React.FC<{}> = () => {
    const { translations } = useTranslation();

    return (
        <EmptyListBox data-automationtestid='emptylistbox'>
            <Icons.ComputerAdd />
            <Box>
                <Typography>
                    {translations.dataSync!.emptyFilterListTitle}
                </Typography>
                <Typography>
                    {translations.dataSync!.emptyFilterListSubtitle}
                </Typography>
            </Box>
        </EmptyListBox>
    );
};

export default EmptyList;
