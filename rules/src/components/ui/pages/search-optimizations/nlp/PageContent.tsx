import FeaturePermissionName from '@/enums/feature-permission-name';
import { setFormAction } from '@/store/search-configurations/action';
import SearchConfigurationName from '@/enums/search-configuration-name';
import MarketingPage from '@/components/ui/common/marketing-page/Index';
import NlpForm from '@/components/ui/pages/search-optimizations/nlp/NlpForm';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import EnableDisabledNlp from '@/components/ui/pages/search-optimizations/nlp/EnableDisableNlp';
import { useAppDispatch, useTranslation, useFeaturePermissions, useSearchConfigurations } from '@/store';
import { Dialog, PageContentContainer } from '@/components/ui/pages/search-optimizations/nlp/styles/PageContent.style';

const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { featurePermissions } = useFeaturePermissions();
    const { searchConfigurations, isLoading, formState } = useSearchConfigurations();

    const closeForm = () => appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));

    return (
        <PageContentLayout>
            <PageSkeleton loading={isLoading} type={skeletonType.MARKETING_PAGE_SKELETON}>
                <PageContentContainer>
                    {
                        featurePermissions[FeaturePermissionName.NLP_SUMMARIZATION_ENABLED] !== true
                            ? <MarketingPage
                                headerTitle={translations.nlp!.nlpEnableBannerHeader}
                                headerIcon={'SparkleSecondaryMain'}
                                title={translations.nlp!.nlpEnableBannerTitle}
                                subtitle={translations.nlp!.nlpEnableBannerSubtitle}
                                CntCustomerSuccessText={translations.nlp!.contactCustomerSuccessText}
                                CustomerSuccessEmailID={translations.nlp!.contactCustomerSuccessEmailID}
                            >
                            </MarketingPage>
                            : <EnableDisabledNlp
                                isEnabled={
                                    Number(searchConfigurations?.[SearchConfigurationName.NLP_V1_SUMMARIZATION_ENABLED]?.value)
                                        ? true
                                        : false
                                }
                            />
                    }
                </PageContentContainer>
                <Dialog
                    open={formState.openDialog}
                    title={translations.nlp!.enableFormTitle}
                    onClose={closeForm}>
                    <NlpForm />
                </Dialog>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default PageContent;
