import React from 'react';
import Grid from '@/components/ui/common/elements/layout/Grid';
import PageContent from '@/components/ui/pages/on-site/PageContent';
import PageHeader from '@/components/ui/application/page-header/Index';

const Personalization = () => {
    return (
        <Grid
            container
            spacing={1}
            sx={{ width: '100%', m: 0 }}>
            <PageHeader />
            <PageContent />
        </Grid>
    );
};

export default Personalization;
