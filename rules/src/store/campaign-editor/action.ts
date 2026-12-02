import dayjs from 'dayjs';
import omit from 'lodash/omit';
import isEqual from 'lodash/isEqual';
import { isEmpty } from '@/utils/object';
import { AppThunk, RootState } from '@/store';
import { emitEvent } from '@/hooks/useEventBus';
import { Experiment } from '@/models/Experiment';
import { AxiosError } from '@/services/api/http/types';
import { CampaignStatus } from '@/enums/campaign-status';
import { getFieldStatsAction } from '@/store/fields/action';
import { getProductById } from '@/services/api/product-list';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import { setSessionStorageItem } from '@/utils/sessionStorage';
import { getFieldSortsAction } from '@/store/field-sorts/action';
import FeaturePermissionName from '@/enums/feature-permission-name';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import { ExperimentalFlagType } from '@/enums/experimental-flag-type';
import { delayWithSignal, resolveBatchDelayMs } from '@/utils/generic';
import SearchConfigurationName from '@/enums/search-configuration-name';
import { CampaignPublishStatus } from '@/enums/campaigns-publish-status';
import { getCampaignFoldersAction } from '@/store/campaign-folders/action';
import { AddedProducts, Campaign, RemoveProducts } from '@/models/Campaign';
import { checkConflict, getForId, publish } from '@/services/api/campaigns';
import { deleteWindowItem, getWindowItem, setWindowItem } from '@/store/windowStore';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { getUnpinningRulesProductsAction } from '@/store/campaign-search-products/action';
import { createCampaignAction, getCampaignByIdsAction, updateCampaignAction } from '@/store/campaigns/action';
import { fetchPreviewProductListAction, fetchProductListAction } from '@/store/campaign-editor/product-action';
import { resetCampaignEditorStateAction, setEditorInitializedAction } from '@/store/campaign-editor/editor-init-action';
import { getInheritableBoostsHash, normalizeCampaignExperimentData, prepareUiLockState } from '@/store/campaign-editor/helper-action';
import { createExperimentsAction, getExperimentForIdAction, terminateExperimentAction, updateExperimentsAction } from '@/store/experiments/action';
import { setCurrentExperimentAction, setExperimentChangeStateAction, setExperimentStateAction, updateCurrentExperimentAction } from '@/store/campaign-editor/experiment-action';
import { BannerFormAction, CampaignConflictErrorsState, CampaignConflictsState, CampaignContextSelectFormData, CampaignEditorSectionErrorState, CampaignFeatures, CampaignProcessingAction, CampaignTabValidation, CheckConflictType, ChildCampaignEditorFormState, CopyFormAction, EditorDialogAction, ExperimentState, FormAction, LockMode, setActiveContextTab, setActiveSearchContext, setActiveSection, setAllowedFeatures, setBannerFormState, setCampaignConflictsState, setCampaignContextSelectFormData, setCampaignEditorErrorState, setCampaignProcessingState, setCampaignPublishStatus, setCampaignStatus, setCampaignTypeSelectFormState, setChildCampaignEditorForm, setChildCampaignEditorFormState, setCopyFormState, setMultiSiteCopyFormState, setCurrentCampaignIndex, setEditorDialogState, setEditorRedirectBlocked, setIsRedirects, setIsRestrictedFeature, setIsSavingState, setParentCampaignEditorFormState, setPublishCheckCount, setTabValidationState, setUILockState, setUILockTypeState, setValidateAllFieldsState, setIsLoadingState, EditorOperationType } from '@/store/campaign-editor/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const toggleIsSavingAction = (isSaving: boolean) =>
    (dispatch: any) => dispatch(setIsSavingState(isSaving));

export const setIsRestrictedFeatureAction = (isRestrictedFeature: boolean) =>
    (dispatch: any) => dispatch(setIsRestrictedFeature(isRestrictedFeature));

export const setActiveSectionAction = (section?: CampaignEditorSettingsTypes | null) =>
    (dispatch: any, getState: any) => {
        const { campaignEditorState: { allowedFeatures } } = getState();
        const tabs = Object.values(CampaignEditorSettingsTypes);
        const tabFromUrl = new URLSearchParams(window.location.search).get('tool-menu');
        const indexFromUrl = tabs.indexOf(tabFromUrl as CampaignEditorSettingsTypes);
        const finalValue = section === null ? null : section ?? (indexFromUrl !== -1 && allowedFeatures[tabs[indexFromUrl]] ? tabs[indexFromUrl] : tabs[0]);
        dispatch(setActiveSection(finalValue));
        emitEvent('URL_QUERY_SET', { key: 'tool-menu', value: finalValue });
    };

export const setCampaignEditorDialogAction = (editorDialogAction: EditorDialogAction) =>
    (dispatch: any) => dispatch(setEditorDialogState(editorDialogAction));

export const setActiveContextTabAction = (tab: number) =>
    (dispatch: any) => dispatch(setActiveContextTab(tab));

export const setCampaignProcessingStateAction = (processingState: CampaignProcessingAction) =>
    (dispatch: any) => dispatch(setCampaignProcessingState(processingState));

export const setIsRedirectsAction = (isRedirects: boolean) =>
    (dispatch: any, getState: any) => {
        const { campaignEditorState: { publishStatus, campaignStatus } } = getState();
        dispatch(setIsRedirects(isRedirects));
        // If publish status is PUBLISHED and isRedirects is true then we need to update Overridden status
        if (publishStatus === CampaignPublishStatus.PUBLISHED && isRedirects && campaignStatus === CampaignStatus.LIVE) {
            dispatch(setCampaignStatus(CampaignStatus.OVERRIDDEN));
        }
    };

export const setCopyFormAction = (formAction: CopyFormAction) =>
    (dispatch: any) => dispatch(setCopyFormState(formAction));

export const setMultiSiteCopyFormAction = (formAction: CopyFormAction) =>
    (dispatch: any) => dispatch(setMultiSiteCopyFormState(formAction));

export const setBannerFormStateAction = (formAction: BannerFormAction) =>
    (dispatch: any) => dispatch(setBannerFormState(formAction));

export const setCampaignEditorErrorStateAction = (campaignErrors: CampaignEditorSectionErrorState) =>
    (dispatch: any) => dispatch(setCampaignEditorErrorState(campaignErrors));

export const setCampaignTypeSelectFormAction = (formAction: FormAction) =>
    (dispatch: any) => dispatch(setCampaignTypeSelectFormState(formAction));

export const setCampaignContextSelectFormDataAction = (formData: CampaignContextSelectFormData) =>
    (dispatch: any) => dispatch(setCampaignContextSelectFormData(formData));

export const setValidateAllFieldsStateAction = (validate: boolean) =>
    (dispatch: any) => dispatch(setValidateAllFieldsState(validate));

export const setPublishCheckCountAction = (count: number) =>
    (dispatch: any) => dispatch(setPublishCheckCount(count));

export const setActiveSearchContextAction = (searchContext: number) =>
    async (dispatch: any) => {
        await dispatch(setActiveSearchContext(searchContext));
        dispatch(fetchProductListAction());
    };

export const setEditorRedirectBlockedAction = (blocked: boolean) =>
    (dispatch: any) => dispatch(setEditorRedirectBlocked(blocked));

export const shouldRestoreOrRemoveProductsAction = () =>
    (dispatch: any, getState: any) => {
        const {
            campaignEditorState: {
                parentCampaignEditorState: {
                    addedProducts,
                    addedProductIdsToSlotIndexMap,
                    triggers
                }
            }
        } = getState();

        const totalFilters = triggers
            .flatMap((trigger: { data: { filters: Campaign['triggers'][number]['data']['filters'] }; }) =>
                trigger.data.filters
            ).length;
        const totalPages = triggers.length;
        const storedInWindow = getWindowItem('campaign-addedProducts');
        const isContains = triggers.find((trigger: Campaign['triggers'][number]) => trigger?.data?.queries?.[0]?.type === 'contains');
        // Case 1: Save products and clear them if filters + multiple pages
        if ((totalPages > 1 && totalFilters > 0 && !storedInWindow) || isContains) {
            // Store current products for potential restore
            setWindowItem('campaign-addedProducts', addedProducts);
            setWindowItem('campaign-addedProductIdsToSlotIndexMap', addedProductIdsToSlotIndexMap);

            const clearedProducts = {
                addedProducts: [],
                addedProductIdsToSlotIndexMap: {}
            };

            const isAlreadyCleared = addedProducts.length === 0 && Object.keys(addedProductIdsToSlotIndexMap).length === 0;

            if (!isAlreadyCleared) {
                dispatch(setParentCampaignEditorFormStateAction('MISCELLANOUS', clearedProducts));
            }

            return;
        }

        // Case 2: Restore products from window if back to 1 page or no filters
        if (totalFilters === 0 || totalPages === 1) {
            const fromWindowAddedProducts = getWindowItem('campaign-addedProducts');
            const fromWindowAddedProductIdsToSlotIndexMap = getWindowItem('campaign-addedProductIdsToSlotIndexMap');

            const restoredProducts = {
                addedProducts: fromWindowAddedProducts ?? addedProducts,
                addedProductIdsToSlotIndexMap: fromWindowAddedProductIdsToSlotIndexMap ?? addedProductIdsToSlotIndexMap
            };

            const isSameAddedProducts = isEqual(addedProducts, restoredProducts.addedProducts)
                && isEqual(addedProductIdsToSlotIndexMap, restoredProducts.addedProductIdsToSlotIndexMap);

            if (!isSameAddedProducts) {
                dispatch(setParentCampaignEditorFormStateAction('MISCELLANOUS', restoredProducts));
            }

            deleteWindowItem('campaign-addedProducts');
            deleteWindowItem('campaign-addedProductIdsToSlotIndexMap');

            return;
        }
    };

export const setCampaignStatusAction = (publishStatus: CampaignPublishStatus) =>
    (dispatch: any, getState: any) => {
        const { campaignEditorState: { parentCampaignEditorState, isRedirects } } = getState();

        const now = dayjs.utc();
        const startAt = parentCampaignEditorState.startAt ? dayjs.utc(parentCampaignEditorState.startAt) : null;
        const endAt = parentCampaignEditorState.endAt ? dayjs.utc(parentCampaignEditorState.endAt) : null;

        const isCurrent = (!startAt || startAt.isSameOrBefore(now)) && (!endAt || endAt.isSameOrAfter(now));

        const isExpired = !!endAt && now.isAfter(endAt);
        const isScheduled = !!startAt && now.isBefore(startAt);
        // Default State on init
        let status = CampaignStatus.SAVED;

        // If its expired then its ended
        if (isExpired) {
            status = CampaignStatus.ENDED;
        }

        // if campaign is published then check again. If its a redirect then show overridden status only after publish
        if (publishStatus === CampaignPublishStatus.PUBLISHED) {
            if (isRedirects) {
                status = CampaignStatus.OVERRIDDEN;
            } else if (isCurrent) {
                status = CampaignStatus.LIVE;
            } else if (isScheduled) {
                status = CampaignStatus.SCHEDULED;
            }
        }

        dispatch(setCampaignStatus(status));
    };

export const setParentCampaignEditorFormStateAction = (operation: EditorOperationType, formState: Partial<Campaign>, shouldFetchProductList = false) => {
    return async (dispatch: any, getState: any) => {
        const { campaignEditorState: { parentCampaignEditorState } } = getState();

        const mergedFormState = {
            ...parentCampaignEditorState,
            ...formState,
            // Keep the slot inheritance hash in sync with any boost change
            ...(formState.boosts ? { boostsHash: getInheritableBoostsHash(formState.boosts) } : {})
        };
        // If any change is detected for the first time; remove cursor as that doesn't come under formState
        const isSame = isEqual(
            omit(parentCampaignEditorState, ['cursor']),
            omit(mergedFormState, ['cursor'])
        );

        if (!isSame) {
            dispatch(setEditorRedirectBlockedAction(true));
            dispatch(setCampaignStatus(CampaignStatus.DRAFT));
        };

        await dispatch(setParentCampaignEditorFormState(mergedFormState));
        dispatch(setAllowedFeaturesAction());

        const shouldResetProductDetails = operation === 'CONTEXT';
        if (shouldFetchProductList) dispatch(fetchProductListAction(shouldResetProductDetails));
    };
};

export const setChildCampaignEditorFormAction = (_operation: EditorOperationType, formState: Partial<ChildCampaignEditorFormState[0]>, shouldFetchProductList = false) => {
    return async (dispatch: any, getState: any) => {
        const { campaignEditorState: { currentCampaignIndex, childCampaignEditorFormState } } = getState();

        await dispatch(setChildCampaignEditorFormState({
            ...childCampaignEditorFormState[currentCampaignIndex],
            ...formState,
            // Keep the slot inheritance hash in sync with any boost change
            ...(formState.boosts ? { boostsHash: getInheritableBoostsHash(formState.boosts) } : {})
        }));
        dispatch(setAllowedFeaturesAction());
        if (shouldFetchProductList) dispatch(fetchProductListAction());
    };
};

export const setAllChildCampaignEditorFormAction = (formState: ChildCampaignEditorFormState) => {
    return (dispatch: any) => {
        dispatch(setChildCampaignEditorForm(formState));
        dispatch(setAllowedFeaturesAction());
    };
};

export const setTabValidationStateAction = (tabKey: keyof CampaignTabValidation, value: boolean) => {
    return (dispatch: any, getState: any) => {
        const { campaignEditorState: { tabValidationState, campaignConflicts, experimentLiveState, currentCampaignIndex } } = getState();
        const isParentTab =
            tabKey === 'campaign' ||
            tabKey === 'context' ||
            tabKey === 'experiments';

        if (isParentTab || experimentLiveState === 'EMPTY') {
            // Don't let a form field change clear the campaign error while a conflict exists.
            // The conflict error stays until getCampaignConflictsAction explicitly resolves it.
            if (
                campaignConflicts.conflict &&
                tabKey === 'campaign' &&
                tabValidationState.parentCampaign.campaign
            ) {
                return;
            }

            dispatch(
                setTabValidationState({
                    ...tabValidationState,
                    parentCampaign: {
                        ...tabValidationState.parentCampaign,
                        [tabKey]: value,
                    },
                })
            );

            return;
        }

        const childCampaigns = [...tabValidationState.childCampaigns];

        childCampaigns[currentCampaignIndex] = {
            ...(childCampaigns[currentCampaignIndex] ?? {
                ...tabValidationState.parentCampaign,
                campaign: false,
                context: false,
                personalization: false,
                boosts: false,
                filters: false,
                variants: false,
                experiments: false,
                banners: false,
                products: false,
                pins: false,
                slots: false,
            }),
            [tabKey]: value,
        };

        dispatch(
            setTabValidationState({
                ...tabValidationState,
                childCampaigns,
            })
        );
    };
};

export const setBulkTabValidationStateAction = (
    validationResults: Partial<CampaignTabValidation>[],
    hasExperiments: boolean
) => {
    return (dispatch: any, getState: any) => {
        const {
            campaignEditorState: { tabValidationState },
        } = getState();

        const emptyValidation: CampaignTabValidation = {
            ...tabValidationState.parentCampaign,
            campaign: false,
            context: false,
            personalization: false,
            boosts: false,
            filters: false,
            variants: false,
            experiments: false,
            banners: false,
            products: false,
            pins: false,
            slots: false,
        };

        const [parentValidation, ...childValidations] = validationResults;

        dispatch(
            setTabValidationState({
                ...tabValidationState,
                parentCampaign: {
                    ...emptyValidation,
                    ...parentValidation,
                },
                childCampaigns: hasExperiments
                    ? childValidations.map(validation => ({
                        ...emptyValidation,
                        ...validation,
                    }))
                    : [],
            })
        );
    };
};

export const setChildCampaignEditorFormByIndexAction = (index: number, formState: ChildCampaignEditorFormState[0]) => {
    return (dispatch: any, getState: any) => {
        const { campaignEditorState: { childCampaignEditorFormState } } = getState();
        const updatedCampaignsState = [...childCampaignEditorFormState];
        updatedCampaignsState[index] = formState;
        dispatch(setAllChildCampaignEditorFormAction(updatedCampaignsState));
        dispatch(setAllowedFeaturesAction());
    };
};

export const createCampaignObjectAction = (
    triggerType?: string,
    triggers?: any,
    boosts?: any,
    abExperimentFlag?: ExperimentalFlagType,
) => {
    return (dispatch: any, getState: () => RootState) => {
        const { searchConfigurationsState: { searchConfigurations } } = getState();
        const defaultTriggers = [{
            name: '',
            data: triggers ?? { queries: [], filters: [], locations: [], tags: [] }
        }];

        const updatedCampaignEditorFormState = {
            title: '',
            pinShift: true,
            enabled: true,
            personalized: searchConfigurations?.[SearchConfigurationName.PERSONALIZED_BY_DEFAULT]?.value === '1',
            startAt: null,
            endAt: null,
            updatedAt: dayjs().utc().format(),
            facetOrder: [],
            boosts: boosts ?? [],
            addedProducts: [],
            addedProductIdsToSlotIndexMap: {},
            removedProducts: [],
            removedProductIdsMap: {},
            boostsHash: getInheritableBoostsHash(boosts ?? []),
            unpinningRules: [],
            contents: [],
            contexts: [],
            productRules: [],
            abExperimentFlag: abExperimentFlag ?? '',
            abParentCampaignId: 0,
            triggerType: triggerType ?? '',
            triggers: defaultTriggers,
            slots: [],
            cursor: 0,
            publishStatus: null
        };

        const checkConflictState = {
            startAt: null,
            endAt: null,
            triggerType: triggerType ?? '',
            triggers: defaultTriggers,
        };

        dispatch(setParentCampaignEditorFormStateAction('MISCELLANOUS', updatedCampaignEditorFormState));
        dispatch(fetchMissingFieldStatsAction(updatedCampaignEditorFormState));
        dispatch(getFieldSortsAction());

        //TODO: remove this condition once we allow users to fill all information pre-opening editor
        if (triggerType !== CampaignTriggerType.LANDING) {
            dispatch(getCampaignConflictsAction(checkConflictState));
        }
        dispatch(fetchProductListAction());
    };
};

export const setDefaultUILockStateModeAction = (index: number) => {
    return (dispatch: any, getState: any) => {
        const { campaignEditorState: { experimentLiveState } } = getState();
        // Defaults to lock all for live, draft, and expired experiments
        let lockMode: LockMode = 'LOCK_ALL';

        if (['UNSAVED', 'PARTIAL', 'DRAFT'].includes(experimentLiveState)) {
            lockMode = index === 0 ? 'LOCK_ALL' : 'PARTIAL_LOCK';
        }

        if (experimentLiveState === 'EMPTY') lockMode = 'NO_LOCK';

        const updatedLocks = prepareUiLockState(lockMode);

        dispatch(setUILockState(updatedLocks));
        dispatch(setUILockTypeState(lockMode !== 'NO_LOCK' ? 'experiment' : null));
    };
};

export const setCurrentCampaignIndexAction = (index: number) => {
    return async (dispatch: any, getState: any) => {
        const { campaignEditorState: { experimentLiveState, previewCampaign, parentCampaignEditorState, childCampaignEditorFormState } } = getState();
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[index] : parentCampaignEditorState;

        await dispatch(setCurrentCampaignIndex(index));

        // Preview keeps its own lock and list; restart the list from page 1 for the new variation.
        if (previewCampaign) dispatch(fetchPreviewProductListAction(true));
        else {
            dispatch(setDefaultUILockStateModeAction(index));
            dispatch(fetchProductListAction());
            dispatch(getUnpinningRulesProductsAction(currentCampaign.addedProducts, currentCampaign.unpinningRules));
        }
    };
};

export const fetchMissingFieldStatsAction = (campaign: Campaign) => {
    return async (dispatch: any, getState: any) => {
        const { fieldsState: { fieldStats } } = getState();

        const triggers = campaign?.triggers ?? [];
        const boosts = campaign?.boosts ?? [];
        const contextsFilters = campaign?.contexts ?? [];
        const unpinningRules = campaign?.unpinningRules ?? [];
        const slots = campaign?.slots?.map(slot => slot.boosts) ?? [];

        const allFilters = [
            ...triggers.flatMap(trigger => trigger?.data?.filters || []),
            ...boosts.flatMap(boost => boost || []),
            ...contextsFilters.flatMap(context => context?.data?.filters || []),
            ...unpinningRules.flatMap(rule => rule || []),
            ...slots.flatMap(slot => slot || []).flatMap(boost => boost || []),
        ];

        const missingFields = allFilters.filter(
            (filter) => filter?.field && !fieldStats[filter.field]
        );

        if (missingFields.length > 0) {
            const promises = missingFields.map((filter) =>
                dispatch(getFieldStatsAction(filter.field))
            );
            await Promise.all(promises);
        }
    };
};

export const setAllowedFeaturesAction = () => {
    return (dispatch: any, getState: any) => {
        const {
            campaignEditorState: {
                parentCampaignEditorState,
                experimentLiveState,
                isRestrictedFeature
            },
            featurePermissionsState: {
                featurePermissions
            }
        } = getState();
        // If it's a restricted campaign, don't call allowedFeatures again. This will stop any UI changes, such as adding or removing components, after the initial check.
        if (!isRestrictedFeature) {
            const isExperimentRestricted = !featurePermissions[FeaturePermissionName.MERCHANDISING_AB_TESTING]
                && experimentLiveState !== 'EMPTY';

            const isLocationRestricted = !featurePermissions[FeaturePermissionName.GEOGRAPHIC_MERCHANDISING]
                && parentCampaignEditorState.triggers.some(
                    (trigger: { data: { locations: string | any[]; }; }) => trigger.data.locations.length > 0
                );

            const isSegmentRestricted = !featurePermissions[FeaturePermissionName.SEGMENT_MERCHANDISING]
                && parentCampaignEditorState.triggers.some((trigger: { data: { tags: any[]; }; }) =>
                    trigger.data.tags.some((tag: { tag: string | string[]; }) => tag.tag.includes('segment'))
                );

            const isInlineContentRestricted = !featurePermissions[FeaturePermissionName.MERCHANDISING_INLINE_CONTENT]
                && parentCampaignEditorState.contents.some(
                    (content: { placement: string; }) => content.placement === 'inline'
                );

            const isLandingPageRestricted = !featurePermissions[FeaturePermissionName.MERCHANDISING_LANDING_PAGE]
                && parentCampaignEditorState.triggerType === 'landing-page';

            const isPersonalizationRestricted = !featurePermissions[FeaturePermissionName.PERSONALIZED_SEARCH]
                && parentCampaignEditorState.personalized;

            const isSlottedRestricted = !featurePermissions[FeaturePermissionName.SLOTTED_MERCHANDISING]
                && (parentCampaignEditorState.slots?.length ?? 0) > 0;

            const QUERY_TYPE = 'queries';
            const FILTER_TYPE = 'filters';

            type TagsFeaturesType = Record<string, (CampaignTriggerType | string | null)[]>;

            // Main settings (tabs)
            const EditorNavigationFeatures: TagsFeaturesType = {
                // Only being used at our end to enable main sections
                campaign: [
                    QUERY_TYPE,
                    FILTER_TYPE,
                    CampaignTriggerType.TAG,
                    CampaignTriggerType.GLOBAL,
                    CampaignTriggerType.LANDING,
                    CampaignTriggerType.LOCATION,
                    CampaignTriggerType.SEARCHCONTAINS,
                ],

                // Banners Navigation
                banners: [
                    QUERY_TYPE,
                    FILTER_TYPE,
                    CampaignTriggerType.TAG,
                    CampaignTriggerType.GLOBAL,
                    CampaignTriggerType.LANDING,
                    CampaignTriggerType.LOCATION,
                    CampaignTriggerType.SEARCHCONTAINS,
                ],

                // Personalization Navigation
                personalization: isPersonalizationRestricted || featurePermissions[FeaturePermissionName.PERSONALIZED_SEARCH] ? [
                    QUERY_TYPE,
                    FILTER_TYPE,
                    CampaignTriggerType.TAG,
                    CampaignTriggerType.LANDING,
                    CampaignTriggerType.LOCATION,
                    CampaignTriggerType.SEARCHCONTAINS,
                ] : [],

                // Boosts Navigation
                boosts: [
                    QUERY_TYPE,
                    FILTER_TYPE,
                    CampaignTriggerType.TAG,
                    CampaignTriggerType.GLOBAL,
                    CampaignTriggerType.LANDING,
                    CampaignTriggerType.LOCATION,
                    CampaignTriggerType.SEARCHCONTAINS,
                ],

                // SLots Navigation
                slots: isSlottedRestricted || featurePermissions[FeaturePermissionName.SLOTTED_MERCHANDISING] ? [
                    QUERY_TYPE,
                    FILTER_TYPE,
                    CampaignTriggerType.TAG,
                    CampaignTriggerType.LANDING,
                    CampaignTriggerType.LOCATION,
                    CampaignTriggerType.SEARCHCONTAINS,
                ] : [],

                // Filters Navigation
                filters: [
                    FILTER_TYPE,
                    CampaignTriggerType.MIXED,
                    CampaignTriggerType.SEARCH,
                    CampaignTriggerType.FILTER,
                    CampaignTriggerType.SEARCHCONTAINS,
                ],

                // Products Navigation
                products: [
                    QUERY_TYPE,
                    FILTER_TYPE,
                    CampaignTriggerType.LANDING,
                ],

                // Pins Navigation
                pins: [
                    QUERY_TYPE,
                    FILTER_TYPE,
                    CampaignTriggerType.LANDING,
                ],

                // Permission check for feature TAB. For new campaign don't show experiment tab
                experiments: (
                    isExperimentRestricted || featurePermissions[FeaturePermissionName.MERCHANDISING_AB_TESTING]
                )
                    ? [
                        QUERY_TYPE,
                        FILTER_TYPE,
                        CampaignTriggerType.TAG,
                        CampaignTriggerType.LANDING,
                        CampaignTriggerType.LOCATION,
                        CampaignTriggerType.SEARCHCONTAINS,]
                    : [],
            };

            // Inline/secondary features (sub-tabs, contextual editors)
            const EditorScopedFeatures: TagsFeaturesType = {
                // Context -> Pages Tab
                pages: [QUERY_TYPE, FILTER_TYPE],

                // Campaign -> Campaign Scenario -> Context
                context: [
                    QUERY_TYPE,
                    FILTER_TYPE,
                    CampaignTriggerType.TAG,
                    CampaignTriggerType.LANDING,
                    CampaignTriggerType.LOCATION,
                ],

                // Product -> Remove Product Tab
                'remove-products': [
                    QUERY_TYPE,
                    FILTER_TYPE
                ],

                // Context - Tag Tab
                'edit-lp-tag': [CampaignTriggerType.LANDING],

                // Context - Find Products
                'edit-lp-query': [CampaignTriggerType.LANDING],

                // Product -> Bulk Import Tab
                'bulk-import': [
                    QUERY_TYPE,
                    CampaignTriggerType.LANDING,
                ],

                // Context - Segment Tab
                'edit-tag': [
                    QUERY_TYPE,
                    FILTER_TYPE,
                    CampaignTriggerType.TAG
                ],

                // Feature Permissions based on feature name
                segment: isSegmentRestricted || featurePermissions[FeaturePermissionName.SEGMENT_MERCHANDISING] ?
                    [CampaignTriggerType.TAG] : [],

                'edit-location': isLocationRestricted || featurePermissions[FeaturePermissionName.GEOGRAPHIC_MERCHANDISING] ? [
                    QUERY_TYPE,
                    FILTER_TYPE,
                    CampaignTriggerType.TAG
                ] : [],

                'landing-page': isLandingPageRestricted || featurePermissions[FeaturePermissionName.MERCHANDISING_LANDING_PAGE] ? [CampaignTriggerType.LANDING] : [],

                location: [CampaignTriggerType.LOCATION],

                'inline-content': isInlineContentRestricted || featurePermissions[FeaturePermissionName.MERCHANDISING_INLINE_CONTENT] ? [
                    QUERY_TYPE,
                    FILTER_TYPE,
                    CampaignTriggerType.LANDING,
                    CampaignTriggerType.SEARCHCONTAINS,
                    CampaignTriggerType.TAG,
                    CampaignTriggerType.GLOBAL,
                    CampaignTriggerType.LOCATION,
                ] : [],
            };


            const CampaignEditorFeatures: TagsFeaturesType = {
                ...EditorNavigationFeatures,
                ...EditorScopedFeatures,
            };

            const activeTriggers: string[] = parentCampaignEditorState?.triggers.flatMap(
                ({ data }: { data: Campaign['triggers'][0]['data'] }) => {
                    const triggers = [];
                    if (data.queries.length > 0) triggers.push('queries');
                    if (data.filters.length > 0) triggers.push('filters');
                    return triggers;
                }
            ) ?? [];

            const triggerMapping: Record<CampaignTriggerType, string> = {
                [CampaignTriggerType.SEARCH]: QUERY_TYPE,
                [CampaignTriggerType.FILTER]: FILTER_TYPE,
                [CampaignTriggerType.BLANK]: CampaignTriggerType.BLANK,
                [CampaignTriggerType.SEARCHCONTAINS]: CampaignTriggerType.SEARCHCONTAINS,
                [CampaignTriggerType.MIXED]: CampaignTriggerType.MIXED,
                [CampaignTriggerType.LANDING]: CampaignTriggerType.LANDING,
                [CampaignTriggerType.GLOBAL]: CampaignTriggerType.GLOBAL,
                [CampaignTriggerType.TAG]: CampaignTriggerType.TAG,
                [CampaignTriggerType.LOCATION]: CampaignTriggerType.LOCATION
            };
            const triggerType = triggerMapping[parentCampaignEditorState?.triggerType as CampaignTriggerType];
            const currentTriggerType = [...activeTriggers, triggerType];

            const searchContainsConfig: { [key: string]: boolean } = {
                'pages': true,
                'campaign': true,
                'schedule': true,
                'banners': true,
                'edit-tag': true,
                'context': true,
                'boosts': true,
                'variants': true,
                'inline-content': true,
            };

            const allowedFeatures = Object.keys(CampaignFeatures).reduce<Record<string, boolean>>((acc, feature) => {
                // Set Default To False
                acc[feature] = false;

                if (parentCampaignEditorState?.triggers.some(
                    (trigger: { data: { queries: Campaign['triggers'][0]['data']['queries']; }; }) =>
                        trigger.data.queries.some((query: { type: string; }) =>
                            query.type === 'contains'
                        )
                )
                ) {
                    acc[feature] = searchContainsConfig[feature] || false;
                } else if (CampaignEditorFeatures[feature]) {
                    currentTriggerType.map((triggerType) => {
                        if (CampaignEditorFeatures[feature].includes(triggerType) && feature !== 'filters') {
                            acc[feature] = true;
                        }
                    });

                    if (feature === 'filters'
                        && CampaignEditorFeatures[feature].includes(triggerType)
                        && parentCampaignEditorState?.triggers.some(
                            (trigger: { data: { filters: Campaign['triggers'][0]['data']['filters']; }; }) =>
                                trigger.data.filters.length > 0
                        )
                    ) {
                        acc[feature] = true;
                    }

                    if (feature === 'products'
                        && parentCampaignEditorState?.triggers.length >= 2
                        && currentTriggerType.includes(CampaignEditorSettingsTypes.FILTERS)) {
                        acc[feature] = false;
                    }

                    if (feature === 'pins'
                        && parentCampaignEditorState?.triggers.length >= 2
                        && currentTriggerType.includes(CampaignEditorSettingsTypes.FILTERS)) {
                        acc[feature] = false;
                    }

                } else {
                    acc[feature] = false;
                }

                return acc;
            }, {});

            const isRestricted = isExperimentRestricted ||
                isLocationRestricted ||
                isSegmentRestricted ||
                isInlineContentRestricted ||
                isLandingPageRestricted ||
                isPersonalizationRestricted ||
                isSlottedRestricted;

            dispatch(setAllowedFeatures(allowedFeatures));
            dispatch(setIsRestrictedFeatureAction(isRestricted));
        }
    };
};

// Feature permissions changed while the editor is open (toggled in another tab). The restriction lock in
// setAllowedFeaturesAction only freezes the UI against the permissions it was evaluated with, so lift it
// and re-evaluate, then re-pick the active section in case the current one is no longer allowed.
export const recheckAllowedFeaturesAction = (): AppThunk =>
    (dispatch) => {
        dispatch(setIsRestrictedFeatureAction(false));
        dispatch(setAllowedFeaturesAction());
        dispatch(setActiveSectionAction());
    };

export const getPublishStatusAction = (campaignId: number): AppThunk => {
    return async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
        let published = false;
        try {
            for (let i = 0; i < 5; i++) {
                const { campaignEditorState: { editorInitialized } } = getState();
                if (!editorInitialized) break;

                const response = await getForId(siteId, campaignId);

                if (response.status === 200) {
                    const status = response.data?.publishStatus?.status ?? CampaignPublishStatus.UNPUBLISHED;
                    dispatch(setCampaignPublishStatus(status as CampaignPublishStatus));

                    if (status === CampaignPublishStatus.PUBLISHED) {
                        dispatch(setCampaignStatusAction(status));
                        published = true;
                        break;
                    }
                }

                await delay(5000);
            }
            if (!published) dispatch(setCampaignPublishStatus(CampaignPublishStatus.TAKING_TOO_LONG));
        } catch (error) {
            dispatch(handleErrorAction({ error: error as Error, throwError: true }));
        }
    };
};

export const saveCampaignAction = (): AppThunk => {
    return async (dispatch: any, getState: any) => {
        const {
            translationState: { translations },
            campaignEditorState: {
                parentCampaignEditorState,
                childCampaignEditorFormState,
                experimentLiveState,
                experimentOperationState,
                currentCampaignIndex,
                currentExperiment
            },
            campaignsState: { firstGlobalCampaign }
        } = getState();

        const campaignsMap = getWindowItem('campaignsMap');

        try {
            dispatch(toggleIsSavingAction(true));
            const { parentCampaign, childCampaigns, experiment } = normalizeCampaignExperimentData(
                parentCampaignEditorState,
                childCampaignEditorFormState,
                currentExperiment as Experiment,
                campaignsMap?.[firstGlobalCampaign ?? 0]?.boosts ?? []
            );
            // If the experiment is new ('EMPTY' or 'UNSAVED'), handle the creation or update of the parent campaign.
            // It either updates the existing parent campaign or creates a new one. 
            // If successful, it updates the form state and links the campaign ID to the experiment and parent campaign.
            if (experimentLiveState === 'EMPTY' || experimentLiveState === 'UNSAVED') {
                try {
                    const response = parentCampaign.id
                        ? await dispatch(updateCampaignAction(parentCampaign.id ?? 0, parentCampaign))
                        : await dispatch(createCampaignAction(parentCampaign));

                    if (response.status === 200) {
                        dispatch(setParentCampaignEditorFormStateAction('MISCELLANOUS', {
                            ...parentCampaignEditorState,
                            id: parentCampaign.id ?? response.data?.id,
                        }));

                        dispatch(trackUserflowEventAction(
                            parentCampaign.id
                                ? 'merchandising_campaign_updated'
                                : 'merchandising_campaign_created'
                        ));

                        experiment.originalResourceId = parentCampaign.id ?? response.data?.id;
                        parentCampaign.id = parentCampaign.id ?? response.data?.id;
                    };
                    dispatch(setCampaignProcessingStateAction({ type: 'CAMPAIGN_CREATION_SUCCESS', percentage: 50 }));
                } catch (err) {
                    dispatch(setCampaignProcessingStateAction({ type: 'CAMPAIGN_CREATION_FAILURE', percentage: 100 }));
                    const error = err as AxiosError;
                    dispatch(trackUserflowEventAction(
                        parentCampaign.id
                            ? 'merchandising_campaign_updated_error'
                            : 'merchandising_campaign_created_error',
                        {
                            errorMessage: error?.message?.slice(0, 4900),
                            stack: error?.stack?.slice(0, 4900),
                        }
                    ));
                    throw error;
                }
            }

            // If the experiment is 'UNSAVED' (fresh) or 'PARTIAL' (some campaigns created), handle the creation or update of child campaigns.
            if (
                experimentLiveState === 'UNSAVED'
                || experimentLiveState === 'PARTIAL'
                || experimentLiveState === 'DRAFT'
                || experimentOperationState === 'UPDATE_END_DATE'
            ) {
                for (let index = 0; index < childCampaigns.length; index++) {
                    const campaign = childCampaigns[index];
                    const variation = currentExperiment.variations[index];

                    try {
                        const updatedCampaign = {
                            ...parentCampaign,
                            ...campaign,
                            startAt: experiment.startAt,
                            endAt: experiment.endAt,
                            abParentCampaignId: parentCampaign.id ?? 0,
                        };

                        const response = campaign.id
                            ? await dispatch(updateCampaignAction(updatedCampaign.id ?? 0, updatedCampaign))
                            : await dispatch(createCampaignAction(updatedCampaign));

                        if (response.status === 200) {

                            campaign.id = response.data?.id ?? campaign.id;

                            const updatedVariation = {
                                ...variation,
                                resourceId: campaign.id,
                            } as Experiment['variations'][0];
                            experiment.variations[index] = updatedVariation;

                            dispatch(setChildCampaignEditorFormByIndexAction(
                                index,
                                {
                                    ...childCampaignEditorFormState[index],
                                    id: campaign.id,
                                    abParentCampaignId: parentCampaign.id,
                                },
                            ));
                        }

                        if (index === childCampaigns.length - 1) {
                            dispatch(setCampaignProcessingStateAction({ type: 'CAMPAIGN_CREATION_SUCCESS', percentage: 80 }));
                        }
                    } catch (err) {
                        dispatch(setExperimentStateAction('PARTIAL'));
                        dispatch(setCampaignProcessingStateAction({ type: 'CAMPAIGN_CREATION_FAILURE', percentage: 100 }));
                        const error = err as AxiosError;
                        dispatch(trackUserflowEventAction(
                            parentCampaign.id
                                ? 'merchandising_campaign_updated_error'
                                : 'merchandising_campaign_created_error',
                            {
                                errorMessage: error?.message?.slice(0, 4900),
                                stack: error?.stack?.slice(0, 4900),
                            }
                        ));
                        throw error;
                    };
                };
            }

            // This code checks if the experiment is in 'UNSAVED' (newly created with campaigns) 
            // or 'PARTIAL' (some campaigns created). If true, it creates the experiment. 
            if (experimentOperationState === 'NO_ACTION' && ['UNSAVED', 'PARTIAL'].includes(experimentLiveState)) {
                try {
                    const updatedExperiment = await dispatch(createExperimentsAction(experiment));
                    if (updatedExperiment.status === 200) {
                        // They are in UTC Format and dayJs keeps the UTC Format
                        const now = dayjs.utc();
                        const start = dayjs.utc(experiment.startAt);
                        const end = dayjs.utc(experiment.endAt);

                        let experimentLiveState: ExperimentState;

                        if (start.isAfter(now)) {
                            experimentLiveState = 'DRAFT';
                        } else if (end.isBefore(now)) {
                            experimentLiveState = 'EXPIRED';

                        } else {
                            experimentLiveState = 'LIVE';
                        }

                        dispatch(setExperimentStateAction(experimentLiveState));
                        // Preserve local order of colors when reinitializing colors to default
                        if (updatedExperiment.status === 200) {
                            const localVariations = experiment.variations ?? [];
                            const variationsFromUpdate = updatedExperiment.data.variations ?? [];

                            const mergedVariations = variationsFromUpdate.map((prevVariations: any, index: number) => ({
                                ...prevVariations,
                                color: localVariations[index]?.color ?? '',
                            }));

                            dispatch(setCurrentExperimentAction({
                                ...updatedExperiment.data,
                                variations: mergedVariations,
                            }));

                            dispatch(trackUserflowEventAction(
                                experiment.id
                                    ? 'experiments_updated'
                                    : 'experiments_created',
                            ));

                            experiment.id = updatedExperiment?.data?.id;
                        }
                        dispatch(setCampaignProcessingStateAction({ type: 'EXPERIMENT_CREATION_SUCCESS', percentage: 80 }));
                    }
                } catch (err) {
                    if (!experiment.id) dispatch(setExperimentStateAction('PARTIAL'));
                    dispatch(setCampaignProcessingStateAction({ type: 'EXPERIMENT_CREATION_FAILURE', percentage: 100 }));
                    const error = err as AxiosError;
                    dispatch(trackUserflowEventAction(
                        experiment.id
                            ? 'experiments_updated_error'
                            : 'experiments_created_error',
                        {
                            errorMessage: error?.message?.slice(0, 4900),
                            stack: error?.stack?.slice(0, 4900),
                        }
                    ));
                    throw err;
                }
            }

            // This code updates the experiment's end date if the state is 'UPDATE_END_DATE'
            if (experimentOperationState === 'UPDATE_END_DATE' || experimentLiveState === 'DRAFT') {
                try {
                    if (experiment.id) {
                        const response = await dispatch(updateExperimentsAction(experiment.id ?? 0, experiment));
                        if (response.status === 200) {
                            dispatch(setExperimentChangeStateAction('NO_ACTION'));
                            dispatch(trackUserflowEventAction('experiments_updated'));
                        }
                        dispatch(setCampaignProcessingStateAction({ type: 'EXPERIMENT_UPDATE_SUCCESS', percentage: 80 }));
                    }
                } catch (err) {
                    dispatch(setCampaignProcessingStateAction({ type: 'EXPERIMENT_UPDATE_FAILURE', percentage: 100 }));
                    const error = err as AxiosError;
                    dispatch(trackUserflowEventAction('experiments_updated_error',
                        {
                            errorMessage: error?.message?.slice(0, 4900),
                            stack: error?.stack?.slice(0, 4900),
                        }
                    ));
                    throw err;
                }
            }

            // Terminate the campaign if it is in the 'FUTURE', 'DRAFT', or 'LIVE' state.
            if (
                experimentOperationState === 'TERMINATE'
                && (experimentLiveState === 'LIVE' || experimentLiveState === 'DRAFT' || experimentLiveState === 'EXPIRED')
            ) {
                const selectedWinnerVariationID = currentExperiment.variations[experimentLiveState === 'DRAFT' ? 0 : currentCampaignIndex]?.id;
                const response = await dispatch(terminateExperimentAction(currentExperiment?.id ?? 0, selectedWinnerVariationID));

                if (response.status === 200) {
                    await delayWithSignal(resolveBatchDelayMs());
                    await dispatch(getCampaignByIdsAction([parentCampaign?.id ?? 0, ...childCampaigns.map((cc) => cc?.id ?? 0)]));
                    await dispatch(getExperimentForIdAction(currentExperiment?.id ?? 0));
                    dispatch(resetCampaignEditorStateAction());
                    dispatch(setCampaignProcessingStateAction({ type: 'TERMINATION_SUCCESS', percentage: 80 }));
                    dispatch(trackUserflowEventAction('experiments_terminated'));
                } else {
                    dispatch(setCampaignProcessingStateAction({ type: 'TERMINATION_FAILURE', percentage: 100 }));
                    dispatch(trackUserflowEventAction('experiments_terminated_error'));
                }
            }

            const IdsToPublish: number[] = [];
            if (parentCampaign?.id) IdsToPublish.push(parentCampaign.id);

            childCampaigns.forEach((childCampaign: any) => {
                if (childCampaign?.id) IdsToPublish.push(childCampaign.id);
            });

            await dispatch(createPublishCampaignAction(IdsToPublish));
            await dispatch(getCampaignFoldersAction());
            dispatch(setEditorInitializedAction(false));
            dispatch(updateCurrentExperimentAction(experiment.id ?? 0));

            dispatch(toggleIsSavingAction(false));
            // parentCampaignEditor Redux state doesn't get update immediately on action so we can use it to identify if its create or update
            dispatch(handleSuccessAction({
                messages: [
                    parentCampaignEditorState.id
                        ? translations.campaignEditor!.snackbarEditSuccessLabel
                        : translations.campaignEditor!.snackbarSuccessLabel
                ]
            }));

            return parentCampaign.id;
        } catch (err) {
            dispatch(toggleIsSavingAction(false));
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(setCampaignProcessingStateAction({ type: 'INITIALIZE', percentage: 0 }));
        }
    };
};

export const createPublishCampaignAction = (campaignIds: Array<number>): AppThunk => {
    return async (dispatch: any, getState: any) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } } } = getState();
            const res = await publish(siteId, { campaignIds });
            if (res.status === 202) {
                dispatch(setCampaignProcessingStateAction({ type: 'PUBLISH_SUCCESS', percentage: 100 }));
            }
        } catch (err) {
            dispatch(setCampaignPublishStatus(CampaignPublishStatus.ERROR));
            dispatch(setCampaignProcessingStateAction({ type: 'PUBLISH_FAILURE', percentage: 100 }));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
};

export const copyCampaignAction = (destinationWebsiteId: string): AppThunk => {
    return async (dispatch, getState) => {
        try {
            const {
                campaignEditorState: { parentCampaignEditorState },
                websitesState: { selectedWebsite: { id: sourceWebsiteId, siteId } },
                feedsState: { firstFeed: { id: sourceFeedId } },
            } = getState();

            let sourceAddedProductUIDs: AddedProducts[] = [];
            let sourceRemovedProductUIDs: RemoveProducts[] = [];

            const COPY_CAMPAIGN_PRODUCT_REQUEST_SIZE_DEFAULT = 500;
            const COPY_CAMPAIGN_PRODUCT_REQUEST_SIZE_LIMIT = 5000;

            const calculateSize = (values: any[]) => {
                const count = values.length;
                return Math.min(
                    Math.max(count, COPY_CAMPAIGN_PRODUCT_REQUEST_SIZE_DEFAULT),
                    COPY_CAMPAIGN_PRODUCT_REQUEST_SIZE_LIMIT
                );
            };

            // Source Website Data Preparation
            const addedProductCodes: AddedProducts[] = parentCampaignEditorState?.addedProducts;
            const removedProductCodes: RemoveProducts[] = parentCampaignEditorState?.removedProducts;

            if (addedProductCodes.length > 0) {
                // Process Added Products
                const sourceAddedProductsResponse = await getProductById(siteId, {
                    indexName: sourceWebsiteId,
                    type: sourceFeedId ?? 0,
                    fields: { 'sku': 'text', 'groupId': 'text' },
                    display: ['sku', 'groupId'],
                    filter: [{
                        field: 'groupId',
                        type: 'list',
                        bool: 'or',
                        values: addedProductCodes.map((p: AddedProducts) => p.code)
                    }],
                    size: calculateSize(addedProductCodes)
                });

                // Creating a map by linking product code of destination site with source site by sku
                const sourceAddedProductIdsToSlotIndexMap = (sourceAddedProductsResponse.data.results).reduce((acc, curr) => {
                    if (curr?.groupId?.[0] && curr?.sku?.[0]) {
                        acc[curr.groupId[0]] = curr.sku[0];
                    }
                    return acc;
                }, {} as { [groupId: string]: string });

                sourceAddedProductUIDs = addedProductCodes.reduce((acc, curr) => {
                    if (sourceAddedProductIdsToSlotIndexMap[curr.code]) {
                        acc.push({
                            id: sourceAddedProductIdsToSlotIndexMap[curr.code],
                            code: sourceAddedProductIdsToSlotIndexMap[curr.code],
                            position: curr.position
                        });
                    }
                    return acc;
                }, [] as AddedProducts[]);
            }

            if (removedProductCodes.length > 0) {
                // Process Removed Products
                const sourceRemovedProductsResponse = await getProductById(siteId, {
                    indexName: sourceWebsiteId,
                    type: sourceFeedId ?? 0,
                    fields: { 'sku': 'text', 'groupId': 'text' },
                    display: ['sku', 'groupId'],
                    filter: [{
                        field: 'groupId',
                        type: 'list',
                        bool: 'or',
                        values: removedProductCodes.map((p: RemoveProducts) => p.code)
                    }],
                    size: calculateSize(removedProductCodes)
                });

                // Creating a map by linking product code of destination site with source site by sku
                const sourceRemovedProductIdsMap = (sourceRemovedProductsResponse.data.results).reduce((acc, curr) => {
                    if (curr?.groupId?.[0] && curr?.sku?.[0]) {
                        acc[curr.groupId[0]] = curr.sku[0];
                    }
                    return acc;
                }, {} as { [groupId: string]: string });

                sourceRemovedProductUIDs = removedProductCodes.reduce((acc, curr) => {
                    if (sourceRemovedProductIdsMap[curr.code]) {
                        acc.push({
                            code: sourceRemovedProductIdsMap[curr.code],
                        });
                    }
                    return acc;
                }, [] as RemoveProducts[]);
            }

            // Prepare Campaign Object
            /*TODO: In future check if we need support for translations on "copy".
                Update 31-10-25: We don't need translations on "copy" since we are going to re-write it to multi copy campaign in next version
            */
            const sourceCampaign: Campaign & { destinationWebsiteId: string } = {
                ...parentCampaignEditorState,
                title: `${parentCampaignEditorState?.title} (Copy)`,
                destinationWebsiteId,
                removedProductIdsMap: {},
                addedProductIdsToSlotIndexMap: {},
                addedProducts: sourceAddedProductUIDs,
                removedProducts: sourceRemovedProductUIDs,
                id: null,
                triggers: parentCampaignEditorState?.triggers.map(
                    ({ id: _id, internalId: _internalId, ...trigger }) => trigger
                ),
                contents: parentCampaignEditorState?.contents
                    ?.map(({ id: _id, ...content }) => content) || [],
                productRules: parentCampaignEditorState?.productRules.map(
                    ({ internalId: _internalId, ...productRule }) => productRule
                ) || [],
                contexts: parentCampaignEditorState?.contexts.map(
                    ({ internalId: _internalId, ...context }) => context
                ) || [],
            };

            setSessionStorageItem('CopiedCampaign', sourceCampaign);
            // Un-Restrict Blocking
            dispatch(setEditorRedirectBlockedAction(false));
        } catch (error) {
            // We show the custom error in dialog instead of snackbar
            dispatch(handleErrorAction({ error: error as Error, throwError: true }));
        }
    };
};

export const processCopiedCampaignAction = (sourceCampaign: Campaign & { destinationWebsiteId: string }, websiteId: string, feedId: string): AppThunk => {
    return async (dispatch, getState) => {
        try {
            const { websitesState: { selectedWebsite: { siteId } } } = getState();

            let destinationAddedProductUIDs = [] as AddedProducts[];
            let destinationRemovedProductUIDs = [] as RemoveProducts[];

            const COPY_CAMPAIGN_PRODUCT_REQUEST_SIZE_DEFAULT = 500;
            const COPY_CAMPAIGN_PRODUCT_REQUEST_SIZE_LIMIT = 5000;

            const calculateSize = (values: (AddedProducts | RemoveProducts)[]) => {
                const count = values.length;
                return Math.min(
                    Math.max(count, COPY_CAMPAIGN_PRODUCT_REQUEST_SIZE_DEFAULT),
                    COPY_CAMPAIGN_PRODUCT_REQUEST_SIZE_LIMIT
                );
            };

            // Process Added Products
            if (sourceCampaign.addedProducts.length > 0) {
                const destinationAddedProductsResponse = await getProductById(siteId, {
                    indexName: websiteId,
                    type: feedId,
                    fields: { 'sku': 'text', 'groupId': 'text' },
                    display: ['groupId', 'sku'],
                    filter: [{
                        field: 'sku',
                        type: 'list',
                        bool: 'or',
                        values: sourceCampaign.addedProducts.map((p) => p.code)
                    }],
                    size: calculateSize(sourceCampaign.addedProducts)
                });

                // Creating a map by linking product code of destination site with source site by sku
                const destinationAddedProductIdsToSlotIndexMap = (destinationAddedProductsResponse.data.results).reduce((acc, curr) => {
                    if (curr?.groupId?.[0] && curr?.sku?.[0]) {
                        acc[curr.sku[0]] = curr.groupId[0];
                    }
                    return acc;
                }, {} as { [groupId: string]: string });


                destinationAddedProductUIDs = sourceCampaign.addedProducts.reduce((acc: AddedProducts[], curr: AddedProducts) => {
                    if (destinationAddedProductIdsToSlotIndexMap[curr.code]) {
                        acc.push({
                            id: destinationAddedProductIdsToSlotIndexMap[curr.code],
                            code: destinationAddedProductIdsToSlotIndexMap[curr.code],
                            position: curr.position
                        });
                    }
                    return acc;
                }, [] as AddedProducts[]);
            }

            if (sourceCampaign.removedProducts.length > 0) {
                const destinationRemovedProductsResponse = await getProductById(siteId, {
                    indexName: websiteId,
                    type: feedId,
                    fields: { 'sku': 'text', 'groupId': 'text' },
                    display: ['groupId', 'sku'],
                    filter: [{
                        field: 'sku',
                        type: 'list',
                        bool: 'or',
                        values: sourceCampaign.removedProducts.map((p) => p.code)
                    }],
                    size: calculateSize(sourceCampaign.removedProducts)
                });

                // Creating a map by linking product code of destination site with source site by sku
                const destinationRemovedProductIdsMap = (destinationRemovedProductsResponse.data.results).reduce((acc, curr) => {
                    if (curr?.groupId?.[0] && curr?.sku?.[0]) {
                        acc[curr.sku[0]] = curr.groupId[0];
                    }
                    return acc;
                }, {} as { [groupId: string]: string });


                destinationRemovedProductUIDs = sourceCampaign.removedProducts.reduce((acc: RemoveProducts[], curr: RemoveProducts) => {
                    if (destinationRemovedProductIdsMap[curr.code]) {
                        acc.push({
                            code: destinationRemovedProductIdsMap[curr.code],
                        });
                    }
                    return acc;
                }, [] as RemoveProducts[]);
            }

            // Prepare Campaign Object
            const destinationCampaign = {
                ...sourceCampaign,
                addedProducts: destinationAddedProductUIDs,
                removedProducts: destinationRemovedProductUIDs,
            };

            return destinationCampaign;
        } catch (error) {
            dispatch(handleErrorAction({ error: error as Error, throwError: true }));
            return null;
        }
    };
};

export const getCampaignConflictsAction = (campaign?: Partial<CheckConflictType>): AppThunk => {
    return async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, campaignEditorState: { parentCampaignEditorState, campaignEditorErrorState } } = getState();

        try {
            const updatedConflictState = {
                triggerType: campaign?.triggerType ?? parentCampaignEditorState?.triggerType,
                startAt: campaign && 'startAt' in campaign ? campaign.startAt : parentCampaignEditorState?.startAt ?? null,
                endAt: campaign && 'endAt' in campaign ? campaign.endAt : parentCampaignEditorState?.endAt ?? null,
                triggers: campaign?.triggers ?? parentCampaignEditorState?.triggers,
                ...(parentCampaignEditorState?.id ? { campaignId: parentCampaignEditorState.id } : {})
            };

            if (
                updatedConflictState.startAt &&
                updatedConflictState.endAt &&
                updatedConflictState.startAt >= updatedConflictState.endAt
            ) {
                return;
            }

            if (!updatedConflictState.triggerType) {
                return;
            }

            const response = await checkConflict(siteId, updatedConflictState as CheckConflictType);

            if (response.status === 200) {
                const { conflict, conflictErrors, globalCampaignConflict } = response.data;

                const parsedConflictErrors: CampaignConflictErrorsState[] = conflictErrors?.map((error) => {
                    const queries: Campaign['triggers'][0]['data']['queries'] = [];
                    const filters: Campaign['triggers'][0]['data']['filters'] = [];
                    const tags: Campaign['triggers'][0]['data']['tags'] = [];
                    const locations: Campaign['triggers'][0]['data']['locations'] = [];

                    error.triggerValue.split(';').forEach((segment) => {
                        const trimmed = segment.trim();

                        if (trimmed.startsWith('queries::')) {
                            const [, raw] = trimmed.split('queries::');
                            const [value, type] = raw.trim().split(':');
                            queries.push({ value: value.trim(), type: type?.trim() || '' });
                        } else if (trimmed.startsWith('filters::')) {
                            const [, raw] = trimmed.split('filters::');
                            const [value, field] = raw.trim().split(':');
                            filters.push({ field: field.trim(), value: value?.trim() || '' });
                        } else if (trimmed.startsWith('tags::')) {
                            const [, raw] = trimmed.split('tags::');
                            tags.push({ tag: raw.trim() });
                        } else if (trimmed.startsWith('locations::')) {
                            const [, raw] = trimmed.split('locations::');
                            raw.split(',').forEach(item => {
                                const [subdivision, country] = item.trim().split(':');
                                locations.push({
                                    id: 0,
                                    subdivision: subdivision.trim(),
                                    country: country?.trim() || ''
                                });
                            });

                        }
                    });

                    return {
                        existingCampaignID: error.existingCampaignID,
                        existingCampaignName: error.existingCampaignName,
                        triggerValue: {
                            queries,
                            filters,
                            tags,
                            locations
                        }
                    };
                }) ?? [];

                const conflictState: CampaignConflictsState = {
                    conflict,
                    ...(parsedConflictErrors && { conflictErrors: parsedConflictErrors }),
                    ...(globalCampaignConflict && { globalCampaignConflict })
                };
                dispatch(setCampaignConflictsState(conflictState));

                const isCampaignHasError = !isEmpty(campaignEditorErrorState[CampaignEditorSettingsTypes.CAMPAIGN]?.errors);

                dispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.CAMPAIGN, isCampaignHasError || conflict === true));
                dispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.CONTEXT, conflict === true));
            }
        } catch (error) {
            dispatch(handleErrorAction({ error: error as Error, showSnackbar: true }));
            // if any validation error restore conflict
            dispatch(setCampaignConflictsState({ conflict: false }));
            const isCampaignHasError = !isEmpty(campaignEditorErrorState[CampaignEditorSettingsTypes.CAMPAIGN]?.errors);
            dispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.CAMPAIGN, isCampaignHasError));
            dispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.CONTEXT, false));
        }
    };
};
