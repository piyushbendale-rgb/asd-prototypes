import React from 'react';
import { GlobalStyles } from '@mui/material';
import PageHeader from '@/components/ui/application/page-header/Index';
import PageContent from '@/components/ui/pages/data-configurations/field-settings/PageContent';
import { Grid } from '@/components/ui/pages/data-configurations/field-settings/styles/Index.style';

const FieldSettings = () => {
    return (
        <>
            <GlobalStyles styles={{
                body: { overflowY: 'hidden' },
                '.MuiSnackbar-root': {
                    bottom: '2px !important',
                },
            }} />
            <Grid container spacing={1}>
                <PageHeader />
                <PageContent />
            </Grid>
        </>
    );
};

export default FieldSettings;
