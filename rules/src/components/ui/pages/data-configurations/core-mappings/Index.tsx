import Grid from '@/components/ui/common/elements/layout/Grid';
import PageHeader from '@/components/ui/application/page-header/Index';
import PageContent from '@/components/ui/pages/data-configurations/core-mappings/PageContent';

const HVMFieldConfigurations = () => {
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

export default HVMFieldConfigurations;
