import React from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import Grid from '@/components/ui/common/elements/layout/Grid';
import PageHeader from '@/components/ui/application/page-header/Index';
import PageContent from '@/components/ui/pages/off-site/recommendation-profiles/PageContent';

const MarketingAutomation: React.FC<{}> = () => {
    return (
        <Box>
            <Grid
                container
                spacing={1}
                sx={{ width: '100%', m: 0 }}>
                <PageHeader />
                <PageContent />
            </Grid>
        </Box>
    );
};

export default MarketingAutomation;
