import delay from 'lodash/delay';
import debounce from 'lodash/debounce';
import { isEmpty } from '@/utils/object';
import React, { useEffect, useMemo } from 'react';
import { setWindowItem } from '@/store/windowStore';
import Link from '@/components/ui/common/link/Index';
import { emitEvent, useEventBus } from '@/hooks/useEventBus';
import AppShell from '@/components/ui/common/appshell/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import { getSessionStorageItem } from '@/utils/sessionStorage';
import ACMiniLogo from '@/assets/images/logos/ac-mini-logo.svg';
import { handleErrorAction } from '@/store/responseHandling/action';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { EditorInitializationType } from '@/store/campaign-editor/slice';
import StaticAlertBar from '@/components/ui/common/static-alert-bar/Index';
import CssBaseLine from '@/components/ui/common/elements/utils/CssBaseLine';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { fetchProductListAction } from '@/store/campaign-editor/product-action';
import OverlayScreenLoader from '@/components/ui/common/overlay-screen-loader/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import Toolbar from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/Index';
import Products from '@/components/ui/pages/visual-merchandising/campaign-editor/products/Index';
import { recheckAllowedFeaturesAction, setCampaignEditorDialogAction } from '@/store/campaign-editor/action';
import SaveCampaignButton from '@/components/ui/pages/visual-merchandising/campaign-editor/SaveCampaignButton';
import EndExperimentButton from '@/components/ui/pages/visual-merchandising/campaign-editor/EndExperimentButton';
import { initCampaignEditorAction, setEditorInitializedAction } from '@/store/campaign-editor/editor-init-action';
import ExitConfirmationAlertDialog from '@/components/ui/pages/visual-merchandising/campaign-editor/ExitConfirmationAlertDialog';
import { RootState, useAppDispatch, useAppSelector, useFeaturePermissions, useFields, useSearchConfigurations, useTranslation } from '@/store';

const PageContent: React.FC<{}> = () => {
    const {
        parentCampaignEditorState,
        isSaving,
        campaignProcessingState,
        contentDrawerOpen,
        allowedFeatures,
        isRestrictedFeature,
        editorDialogState,
        editorInitialized
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { campaigns } = useAppSelector((state: RootState) => state.campaignsState);
    const { experiments } = useAppSelector((state: RootState) => state.experimentsState);
    const { selectedWebsite, isLoading } = useAppSelector((state: RootState) => state.websitesState);
    const { featurePermissions, isLoading: isFeaturePermissionLoading } = useFeaturePermissions();
    const { isLoading: isSearchConfigurationsLoading } = useSearchConfigurations();
    const campaignsMap = useSyncExternalWindowStore('campaignsMap');
    const { isLoading: isFieldsLoading } = useFields();
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    function editorInitType(
        isEditingCampaign?: string | boolean,
        query?: string,
        filterField?: string,
        filterValue?: string
    ) {
        let campaignEditorInitializationType: EditorInitializationType = 'NORMAL_CREATE';

        if (getSessionStorageItem('CopiedCampaign')) {
            campaignEditorInitializationType = 'COPIED_CREATE';
        } else if (query) {
            campaignEditorInitializationType = 'QUERIED_CREATE';
        } else if (filterField && filterValue) {
            campaignEditorInitializationType = 'CATEGORY_CREATE';
        } else if (isEditingCampaign) {
            campaignEditorInitializationType = 'EDIT';
        }
        return campaignEditorInitializationType;
    }

    function handleEditURL(campaignId: number) {
        const isValidCampaignId = campaigns?.some((id: number) => id === campaignId);
        const parentCampaignId = campaignsMap?.[campaignId]?.abParentCampaignId;

        if (parentCampaignId) campaignId = parentCampaignId;

        // Update the URL if a child campaign is being passed so we can replace it with parent ID without refresh
        if (parentCampaignId) emitEvent('URL_QUERY_SET', { key: 'edit', value: parentCampaignId.toString() });

        // If campaign ID is invalid then close the editor
        if (!isValidCampaignId) {
            delay(() => {
                appDispatch(
                    handleErrorAction({
                        error: new Error(translations.campaignEditor!.notFoundDialogSnackbarErrorLabel),
                        showSnackbar: true,
                    })
                );
                appDispatch(setCampaignEditorDialogAction({ type: 'CLOSE_EDITOR_DIALOG' }));
            }, 1000);
            return null;
        }

        return parentCampaignId || campaignId;
    }

    function handleVariationURL(campaignId: number, variationId: number) {
        const campaignOfVariation = Object.values(campaignsMap ?? {}).find(
            (campaign) => campaign.id === variationId
        );
        campaignId = campaignOfVariation?.abParentCampaignId ?? 0;

        if (campaignId) {
            emitEvent('URL_QUERY_SET', { key: 'edit', value: campaignId.toString() });
        } else {
            appDispatch(setCampaignEditorDialogAction({ type: 'CLOSE_EDITOR_DIALOG' }));
        }
    }

    function handleNormalCreateURL() {
        if (parentCampaignEditorState.triggerType === '') {
            delay(() => {
                appDispatch(
                    handleErrorAction({
                        error: new Error(translations.campaignEditor!.notFoundDialogSnackbarErrorLabel),
                        showSnackbar: true,
                    })
                );
                appDispatch(setCampaignEditorDialogAction({ type: 'CLOSE_EDITOR_DIALOG' }));
            }, 1000);
        }
    }

    const shouldCheckAllowedFeatures = !isEmpty(allowedFeatures);

    useEffect(() => {
        if (
            campaigns
            && !editorInitialized
            && !isFeaturePermissionLoading
            && !isFieldsLoading
            && !isSearchConfigurationsLoading
            && editorDialogState.openDialog
        ) {
            const handleEditorInitialization = async () => {
                const searchParams = new URLSearchParams(window.location.search);
                const editVal = searchParams.get('edit');
                const queryVal = searchParams.get('query') || '';
                const varIdVal = searchParams.get('variationId');
                const fField = searchParams.get('filterField') || '';
                const fValue = searchParams.get('filterValue') || '';


                const isEditingCampaign = !!editVal;
                let campaignId = Number(editVal);
                const query = queryVal;
                const variationId = Number(varIdVal);
                const filterField = fField;
                const filterValue = fValue;
                const categoryCreateFields = { filterField, filterValue };

                const campaignEditorInitializationType = editorInitType(isEditingCampaign, query, filterField, filterValue);

                // TODO: Cleaned excess url currently emit event gets blocked by a race condition. all url will be cleaned in save campaign
                if (campaignEditorInitializationType === 'EDIT') {
                    const editCampaignId = handleEditURL(campaignId);
                    if (!editCampaignId) return;
                    if (editCampaignId) campaignId = editCampaignId;
                }

                if (campaignEditorInitializationType === 'NORMAL_CREATE') {
                    handleNormalCreateURL();
                }

                if (variationId) handleVariationURL(campaignId, variationId);

                appDispatch(setEditorInitializedAction(true));
                appDispatch(initCampaignEditorAction(campaignEditorInitializationType, query, campaignId, variationId, categoryCreateFields));

            };
            handleEditorInitialization();
        }

        if (
            editorInitialized
            && shouldCheckAllowedFeatures
            && editorDialogState.openDialog
        ) {
            appDispatch(recheckAllowedFeaturesAction());
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        appDispatch,
        campaigns,
        isFieldsLoading,
        isSearchConfigurationsLoading,
        experiments,
        editorInitialized,
        translations,
        featurePermissions,
        shouldCheckAllowedFeatures,
        editorDialogState.openDialog
    ]);

    const debouncedFetch = useMemo(
        () =>
            debounce(() => {
                appDispatch(fetchProductListAction());
            }, 500),
        [appDispatch]
    );

    useEventBus(['SYNC_PRODUCTS'], () => debouncedFetch());

    useEffect(() => {
        return () => {
            debouncedFetch.cancel();
        };
    }, [debouncedFetch]);

    const handleCloseEditor = (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        setWindowItem('campaignEditorExitDialogOpen', true);
    };

    return (
        <Box>
            <CssBaseLine />
            <AppShell
                topLeftIcon={
                    <Link
                        href='#'
                        onClick={(e: { preventDefault: () => void; }) => handleCloseEditor(e)}
                    >
                        <ACMiniLogo />
                    </Link>
                }
                title={
                    isLoading
                        ? <Skeleton width={200} height={18} variant="text" />
                        : selectedWebsite.name
                }
                subtitle={
                    !allowedFeatures
                        || isEmpty(allowedFeatures)
                        || isLoading
                        ? <Skeleton width={248} height={40} variant="text" />
                        : parentCampaignEditorState?.title === ''
                            ? translations.campaignEditor!.untitledCampaignTitle
                            : parentCampaignEditorState?.title
                }
                toolbarWidth={384}
                isResponsive={true}
                contentDrawerOpen={contentDrawerOpen}
                actionButtons={
                    <>
                        <Box sx={{ display: 'flex' }}>
                            <ExitConfirmationAlertDialog />
                            <SaveCampaignButton />
                            <EndExperimentButton />
                        </Box>
                    </>
                }
            >
                <Toolbar />
                <PageSkeleton
                    loading={parentCampaignEditorState.triggers.length === 0}
                    type={skeletonType.PRODUCT_LIST_EXPERIMENT_SKELETON}
                >
                    <Products />
                </PageSkeleton>
                <StaticAlertBar open={isRestrictedFeature} message={translations.campaignEditor!.featureRestrictedCampaign} />
                <OverlayScreenLoader
                    isOpen={isSaving}
                    percentage={campaignProcessingState.percentage}
                    progressText={translations.campaignEditor!.campaignSaveProgressText} />
            </AppShell >
        </Box >
    );
};

export default PageContent;
