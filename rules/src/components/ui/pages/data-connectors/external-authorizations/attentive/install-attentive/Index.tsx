import React from 'react';
import Grid from '@/components/ui/common/elements/layout/Grid';
import PageContent from '@/components/ui/pages/data-connectors/external-authorizations/attentive/install-attentive/PageContent';

const InstallAttentive: React.FC = () => {
    return (
        <Grid
            container
            spacing={1}
            sx={{ width: '100%', m: 0 }}>
            <PageContent />
        </Grid>
    );
};

export default InstallAttentive;
