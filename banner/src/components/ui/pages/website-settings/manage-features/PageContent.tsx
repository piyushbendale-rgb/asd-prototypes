import { useFeaturePermissions } from '@/store';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import Features from '@/components/ui/pages/website-settings/manage-features/Features';
import ManageFeaturesSkeleton from '@/components/ui/pages/website-settings/manage-features/ManageFeaturesSkeleton';
import { PageContentContainer } from '@/components/ui/pages/website-settings/manage-features/styles/PageContent.style';

const PageContent = () => {
    const { isLoading } = useFeaturePermissions();

    return (
        <PageContentLayout>
            <ManageFeaturesSkeleton loading={isLoading}>
                <PageContentContainer>
                    <Features />
                </PageContentContainer>
            </ManageFeaturesSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
