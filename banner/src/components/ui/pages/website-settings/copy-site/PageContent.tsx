import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import TrackJob from '@/components/ui/pages/website-settings/copy-site/TrackJob';
import CopyWebsiteCard from '@/components/ui/pages/website-settings/copy-site/CopyWebsiteCard';
import MigrateWebsiteCard from '@/components/ui/pages/website-settings/copy-site/MigrateWebsiteCard';
import { Container } from '@/components/ui/pages/website-settings/copy-site/styles/PageContent.style';
import MerchandisingImportCard from '@/components/ui/pages/website-settings/copy-site/MerchandisingImportCard';

const DataSources: React.FC = () => {
    return (
        <PageContentLayout>
            <Container>
                <CopyWebsiteCard />
                <MigrateWebsiteCard />
                <MerchandisingImportCard />
            </Container>
            <TrackJob />
        </PageContentLayout>
    );
};

export default DataSources;
