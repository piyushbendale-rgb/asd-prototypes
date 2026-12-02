import React from 'react';
import { useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { TabContentBox } from '@/components/ui/pages/search-optimizations/background-configurations/hard-sorts/styles/HardSorts.style';
import HardSortsForm from '@/components/ui/pages/search-optimizations/background-configurations/hard-sorts//HardSortsForm';

const HardSorts = () => {
    const { translations } = useTranslation();

    return (
        <PageContentLayout>
            <TabContentBox>
                <Box>
                    <Typography data-automationtestid='content-title'>
                        {translations.hardSorts!.hardSortsTabPanelHeaderLabel}
                    </Typography>
                    <Typography data-automationtestid='content-subtitle'>
                        {translations.hardSorts!.hardSortsTabPanelSubheaderLabel}
                    </Typography>
                </Box>
            </TabContentBox>
            <HardSortsForm />
        </PageContentLayout>
    );
};

export default HardSorts;

