import PreviewAlerts from '@/components/ui/pages/search-preview/page-content/preview-alerts/Index';
import SearchExperiments from '@/components/ui/pages/search-preview/page-content/SearchExperiments';
import ProductFilters from '@/components/ui/pages/search-preview/page-content/product-filters/Index';
import { PageContentLayout } from '@/components/ui/pages/search-preview/page-content/styles/Index.style';
import ProductListSection from '@/components/ui/pages/search-preview/page-content/product-list-section/Index';

const PageContent = () => {
    return (
        <PageContentLayout>
            <ProductFilters />
            <SearchExperiments />
            <PreviewAlerts />
            <ProductListSection />
        </PageContentLayout>
    );
};

export default PageContent;
