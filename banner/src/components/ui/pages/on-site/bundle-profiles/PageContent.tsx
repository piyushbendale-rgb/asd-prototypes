import React, { useEffect } from 'react';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import useUrlQueryUpdate from '@/hooks/useUrlQueryUpdate';
import useUrlParamHandler from '@/hooks/useUrlParamHandler';
import Box from '@/components/ui/common/elements/layout/Box';
import FeaturePermissionName from '@/enums/feature-permission-name';
import Button from '@/components/ui/common/elements/input/Button/Index';
import EmptyList from '@/components/ui/pages/on-site/bundle-profiles/EmptyList';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import PageTitleHeader from '@/components/ui/pages/on-site/bundle-profiles/PageTitleHeader';
import { getRecommendedProductsAction } from '@/store/bundle-recommendation-products/action';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import RecommendationForm from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import RecommendationsList from '@/components/ui/pages/on-site/bundle-profiles/RecommendationsList';
import { resetBundleRecommendationEditorStateAction } from '@/store/bundle-recommendation-editor/action';
import MarketingDisableFeaturePage from '@/components/ui/pages/on-site/bundle-profiles/MarketingDisableFeaturePage';
import ProfileTypeSelectDialog from '@/components/ui/pages/on-site/bundle-profiles/profile-type-select-dialog/Index';
import { getPersonalizationCategoriesAction, getPersonalizationSettingsBrandsAction } from '@/store/boost-admin/action';
import { useTranslation, useSelectedWebsite, useAppDispatch, RootState, useAppSelector, useFeaturePermissions } from '@/store';
import { Dialog, PageButtonContainer, MarketingContainer, TableTitle } from '@/components/ui/pages/on-site/bundle-profiles/styles/PageContent.style';
import { getRecommendationsAction, getSiteRecommendationTemplatesAction, setCurrentRecommendationAction, setFormAction, toggleIsLoadingAction } from '@/store/bundle-recommendation-profiles/action';

const PageContent: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const appDispatch = useAppDispatch();
    const { isLoading: isFeaturePermissionLoading } = useAppSelector((state: RootState) => state.featurePermissionsState);
    const { featurePermissions } = useFeaturePermissions();
    const { profileEditorFormState, isLoading, recommendations, recTypes } = useAppSelector((state: RootState) => state.bundleRecommendationProfilesState);
    const isPageLoading = isLoading || isFeaturePermissionLoading;
    const { editorHeaderValues } = useAppSelector((state: RootState) => state.bundleRecommendationEditorState);

    useUrlQueryUpdate();

    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_SELECT_FORM' }));

    const handleCloseForm = () => {
        if (profileEditorFormState.edited) {
            appDispatch(setFormAction({ type: 'OPEN_PROFILE_EDITOR_FORM_DISCARD_DIALOG' }));
        } else {
            appDispatch(resetBundleRecommendationEditorStateAction());
            appDispatch(setFormAction({ type: 'CLOSE_PROFILE_EDITOR_FORM' }));
        }
    };
    useEffect(() => {
        async function initializePage() {
            appDispatch(getRecommendationsAction());
            appDispatch(getSiteRecommendationTemplatesAction());
            appDispatch(getPersonalizationCategoriesAction());
            appDispatch(getPersonalizationSettingsBrandsAction());
        };
        if (selectedWebsite.siteId && !isFeaturePermissionLoading) {
            if (featurePermissions[FeaturePermissionName.BUNDLE_RECOMMENDATIONS]) {
                initializePage();
            } else {
                appDispatch(toggleIsLoadingAction(false));
            }
        }
    }, [appDispatch, selectedWebsite, isFeaturePermissionLoading, featurePermissions]);

    useUrlParamHandler({
        param: 'editid',
        deps: [recommendations].length > 0 && !isLoading ? [recommendations] : [],
        onMatch: (id) => {
            const currentRecommendation = recommendations.find(
                (recommendation: any) => recommendation.id === Number(id)
            );
            if (currentRecommendation) {
                appDispatch(setCurrentRecommendationAction(currentRecommendation));
                if (currentRecommendation.recType === recTypes.TRENDING_BUNDLE && currentRecommendation.trendingType === 'site') {
                    appDispatch(getRecommendedProductsAction(currentRecommendation));
                }
                appDispatch(setFormAction({ type: 'OPEN_EDIT_PROFILE_EDITOR' }));
            }
        },
    });

    return (
        <PageContentLayout>
            <PageSkeleton loading={isPageLoading} type={skeletonType.ADMIN_TABLE_SKELETON}>
                {!featurePermissions[FeaturePermissionName.BUNDLE_RECOMMENDATIONS]
                    ? <MarketingContainer>
                        <MarketingDisableFeaturePage />
                    </MarketingContainer>
                    : <>
                        <Box sx={{ width: '100%' }}>
                            <PageButtonContainer>
                                <TableTitle sx={{ p: 0 }}>{translations.bundleProfiles!.tableTitle}</TableTitle>
                                <Button
                                    variant='contained'
                                    startIcon={<Icons.Add />}
                                    onClick={openCreateForm}
                                    data-automationtestid='addbutton'
                                >
                                    {translations.bundleProfiles!.addNewProfileButtonLabel}
                                </Button>
                            </PageButtonContainer>
                            <Box data-automationtestid={'list'} sx={{ px: '24px' }}>
                                {recommendations.length > 0 ? (
                                    <RecommendationsList />
                                ) : (
                                    <EmptyList />
                                )}
                            </Box>
                            <Dialog
                                open={profileEditorFormState.open}
                                titleContent={profileEditorFormState.open && <PageTitleHeader />}
                                title={editorHeaderValues?.label || (profileEditorFormState.mode === 'create'
                                    ? translations.bundleProfiles!.createFormCreateTitle
                                    : translations.bundleProfiles!.createFormEditTitle)
                                }
                                onClose={handleCloseForm}
                                TransitionProps={{
                                    onExited: () => {
                                        if (!profileEditorFormState.edited) {
                                            emitEvent('URL_QUERY_REMOVE', ['editid']);
                                            appDispatch(resetBundleRecommendationEditorStateAction());
                                        }
                                    }
                                }}
                            >
                                <RecommendationForm />
                            </Dialog>
                            <ProfileTypeSelectDialog />
                        </Box>
                    </>
                }
            </PageSkeleton>
        </PageContentLayout >
    );
};

export default PageContent;
