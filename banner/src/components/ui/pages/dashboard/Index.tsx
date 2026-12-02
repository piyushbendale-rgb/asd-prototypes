import React from 'react';
import Grid from '@/components/ui/common/elements/layout/Grid';
import PageContent from '@/components/ui/pages/dashboard/PageContent';
import PageHeader from '@/components/ui/application/page-header/Index';

const Dashboard = () => {
    return (
        <Grid
            container
            sx={{ width: '100%', m: 0 }}>
            <PageHeader />
            <PageContent />
        </Grid>
    );
};

export default Dashboard;
