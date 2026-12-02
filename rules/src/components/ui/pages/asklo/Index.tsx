import React from 'react';
import Grid from '@/components/ui/common/elements/layout/Grid';
import PageContent from '@/components/ui/pages/asklo/PageContent';
import PageHeader from '@/components/ui/application/page-header/Index';

const Asklo = () => {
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

export default Asklo;
