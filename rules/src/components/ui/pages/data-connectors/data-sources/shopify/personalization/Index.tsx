import React from 'react';
import Grid from '@/components/ui/common/elements/layout/Grid';
import PageContent from '@/components/ui/pages/data-connectors/data-sources/shopify/personalization/PageContent';

const Personalization: React.FC = () => {
    return (
        <Grid
            container
            spacing={1}
            sx={{ width: '100%', m: 0 }}>
            <PageContent />
        </Grid>
    );
};

export default Personalization;
