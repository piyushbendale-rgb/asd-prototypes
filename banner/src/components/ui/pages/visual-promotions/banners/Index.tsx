import React from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import Grid from '@/components/ui/common/elements/layout/Grid';
import PageHeader from '@/components/ui/application/page-header/Index';
import PageContent from '@/components/ui/pages/visual-promotions/banners/PageContent';
import HeaderActions from '@/components/ui/pages/visual-promotions/banners/HeaderActions';

// Same shell as the Badges page (badges/Index), with the knowledge base link and Add New Banner beside the title.
const Banners: React.FC<{}> = () => {
    return (
        <Box>
            <Grid
                container
                spacing={1}
                sx={{ width: '100%', m: 0 }}>
                <PageHeader actions={<HeaderActions />} />
                <PageContent />
            </Grid>
        </Box>
    );
};

export default Banners;
