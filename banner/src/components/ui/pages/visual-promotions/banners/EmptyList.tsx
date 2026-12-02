import React from 'react';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useOpenBanner from '@/components/ui/pages/visual-promotions/banners/useOpenBanner';
import { Box } from '@/components/ui/pages/visual-promotions/banners/styles/EmptyList.style';

// Same as the Badges empty list (badges/EmptyList).
const EmptyList: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const openBanner = useOpenBanner();

    return (
        <EmptyListBox>
            <Icons.ComputerAdd />
            <Box>
                <Typography>
                    {translations.banners!.emptyListTitle}
                </Typography>
                <Typography>
                    {translations.banners!.emptyListSubtitle}
                </Typography>
            </Box>
            <Button
                startIcon={<Icons.Add />}
                variant="outlined"
                onClick={() => openBanner(null, 'create')}
                data-automationtestid='emptylistbox-addbutton'>
                {translations.banners!.addBannerButtonLabel}
            </Button>
        </EmptyListBox>
    );
};

export default EmptyList;
