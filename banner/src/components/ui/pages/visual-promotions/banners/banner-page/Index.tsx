import React from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import Grid from '@/components/ui/common/elements/layout/Grid';
import PageHeader from '@/components/ui/application/page-header/Index';
import PageContent from '@/components/ui/pages/visual-promotions/banners/banner-page/PageContent';
import BannerStepper from '@/components/ui/pages/visual-promotions/banners/banner-page/BannerStepper';
import { BannerPageProvider } from '@/components/ui/pages/visual-promotions/banners/banner-page/BannerPageContext';

// Same shell as the list page (banners/Index): the page header carries the breadcrumbs back to Banners. The stepper
// sits right under it, with Cancel, Back, Next and Create / Save Banner.
const BannerPage: React.FC<{ mode: 'create' | 'edit' }> = ({ mode }) => {
    return (
        <BannerPageProvider>
            <Box>
                <Grid
                    container
                    spacing={1}
                    sx={{ width: '100%', m: 0 }}>
                    <PageHeader />
                    <BannerStepper mode={mode} />
                    <PageContent mode={mode} />
                </Grid>
            </Box>
        </BannerPageProvider>
    );
};

export default BannerPage;
