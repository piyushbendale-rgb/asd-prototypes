import React from 'react';
import Grid from '@/components/ui/common/elements/layout/Grid';
import PageHeader from '@/components/ui/application/page-header/Index';
import PageContent from '@/components/ui/pages/display-settings/filtering/PageContent';

const Filtering = () => {
    return (
        <div>
            <Grid
                container
                spacing={1}
                sx={{ width: '100%', m: 0 }}>
                <PageHeader />
                <PageContent />
            </Grid>
        </div>
    );
};

export default Filtering;
