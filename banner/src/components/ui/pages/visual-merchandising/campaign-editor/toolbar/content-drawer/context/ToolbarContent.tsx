import { Campaign } from '@/models/Campaign';
import React, { useReducer, useState } from 'react';
import { Form, Formik, FormikHelpers } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import LockableWrapper from '@/components/ui/pages/visual-merchandising/campaign-editor/LockableWrapper';
import TagForm from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/TagForm';
import TagSection from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/TagSection';
import SearchForm from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/SearchForm';
import PagesSection from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/PagesSection';
import LocationForm from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/LocationForm';
import LocationSection from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/LocationSection';
import FindProductsForm from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/FindProductsForm';
import { validationSchema } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/validation-schema';
import FindProductsSection from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/FindProductsSection';
import { Dialog as LocationDialog } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/Location.style';
import { Dialog as SearchQueryDialog } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/PageSection.style';
import { Container, Tab, TagDialog } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/ToolbarContent.style';
import { Dialog as FindProductsDialog } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/FindProducts.style';
import { getCampaignConflictsAction, setActiveContextTabAction, setParentCampaignEditorFormStateAction, shouldRestoreOrRemoveProductsAction } from '@/store/campaign-editor/action';

export type ContextState = {
    openSearchQueryDialog: boolean;
    openTagDialog: boolean;
    openFindProductsDialog: boolean;
    openLocationDialog: boolean;
    currentTriggersIndex: number;
};

export type Action =
    | { type: 'OPEN_SEARCH_QUERY_DIALOG', payload: number }
    | { type: 'OPEN_TAG_DIALOG' }
    | { type: 'OPEN_FIND_PRODUCTS_DIALOG' }
    | { type: 'OPEN_LOCATION_DIALOG' }
    | { type: 'RESET' };

const initialState: ContextState = {
    openSearchQueryDialog: false,
    openTagDialog: false,
    openFindProductsDialog: false,
    openLocationDialog: false,
    currentTriggersIndex: 0
};

function reducer(state: ContextState, action: Action): ContextState {
    switch (action.type) {
        case 'OPEN_SEARCH_QUERY_DIALOG':
            return { ...state, openSearchQueryDialog: true, currentTriggersIndex: action.payload };
        case 'OPEN_TAG_DIALOG':
            return { ...state, openTagDialog: true };
        case 'OPEN_FIND_PRODUCTS_DIALOG':
            return { ...state, openFindProductsDialog: true };
        case 'OPEN_LOCATION_DIALOG':
            return { ...state, openLocationDialog: true };
        default: //RESET state
            return initialState;
    }
}
export type Trigger = Campaign['triggers'][number]['data'];
export type Context = Campaign['contexts'][number]['data'];

export type FormDataTrigger = {
    queries: Trigger['queries'];
    filters: Trigger['filters'];
    tags: Trigger['tags'];
    locations: Trigger['locations'];
    currentTriggersIndex: number;
    type: 'TRIGGERS'
};

export type FormDataContext = {
    queries: Context['queries'];
    filters: Context['filters'];
    tags: Trigger['tags'];
    locations: Trigger['locations'];
    currentTriggersIndex: number;
    type: 'CONTEXT'
};

export type FormData = FormDataTrigger | FormDataContext;

const ToolbarContent: React.FC<{}> = () => {
    const {
        activeContextTab,
        allowedFeatures,
        uiLockState,
        parentCampaignEditorState,
        campaignConflicts
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { fieldStats } = useFields();
    const [isSaving, setIsSaving] = useState(false);
    const [state, dispatch] = useReducer(reducer, initialState);
    const { openSearchQueryDialog, openTagDialog, openFindProductsDialog, openLocationDialog, currentTriggersIndex } = state;
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    const getConflictErrors = (contextTypes: (keyof Campaign['triggers'][0]['data'])[]): boolean => {
        return campaignConflicts.conflictErrors?.some(error =>
            contextTypes.some(type =>
                Array.isArray(error.triggerValue[type]) && error.triggerValue[type].length > 0
            )
        ) ?? false;
    };

    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => appDispatch(setActiveContextTabAction(newValue));

    const getVisibleTabs = (allowedFeatures: Record<string, boolean>) => {
        const visibleTabs = [];

        if (allowedFeatures['pages']) {
            visibleTabs.push('PAGES');
        }
        if (allowedFeatures['edit-tag'] || allowedFeatures['edit-location']) {
            visibleTabs.push('SEGMENT');
        }
        if (allowedFeatures['edit-lp-tag']) {
            visibleTabs.push('PAGE_TAG');
        }
        if (allowedFeatures['location']) {
            visibleTabs.push('LOCATION');
        }
        if (allowedFeatures['edit-lp-query']) {
            visibleTabs.push('FIND_PRODUCTS');
        }

        return visibleTabs;
    };

    const visibleTabs = getVisibleTabs(allowedFeatures);

    const computeTriggerType = (triggers: Campaign['triggers']) => {
        let f = 0, q = 0, qc = 0;
        triggers.forEach(({ data }: { data: Campaign['triggers'][0]['data'] }) => {
            if (data.queries.length > 0) {
                q++;
                if (data.queries[0].type === 'contains') qc++;
            }

            if (data.filters.length > 0)
                f++;
        });


        return q > 0 && f > 0 ? CampaignTriggerType.MIXED
            : f > 0 ? CampaignTriggerType.FILTER
                : q > 0 ?
                    qc === 0 ? CampaignTriggerType.SEARCH
                        : CampaignTriggerType.SEARCHCONTAINS
                    : CampaignTriggerType.BLANK;
    };

    const handleSubmit = (values: FormData) => {
        setIsSaving(true);
        const { triggers, contexts, triggerType } = parentCampaignEditorState;
        let updatedContext = contexts;
        let updatedTriggers: Campaign['triggers'];

        // Update Context
        if (values.type === 'CONTEXT') {
            // We remove if query doesn't contain any value
            const cleanedUpQuery = values.queries[0].query.trim() === '' ? [] : values.queries;
            // A context with no query and no filters isn't a valid rule - clear it instead of
            // persisting an empty placeholder (backend can't round-trip that shape).
            const hasContext = cleanedUpQuery.length > 0 || values.filters.length > 0;
            updatedContext = hasContext ? [{
                ...contexts[0],
                data: {
                    ...contexts[0]?.data,
                    queries: cleanedUpQuery as Context['queries'],
                    filters: values.filters
                },
            }] : [];
        }

        // Update global triggers independent of currentSearchContext (Tags & Locations)
        const cleanedUpTags = values.tags[0]?.tag.trim() === '' ? null : values.tags;
        const tag = cleanedUpTags
            ? [{ tag: cleanedUpTags[0].tag }]
            : [];

        const updatedGlobalTrigger = {
            ...triggers[0],
            data: {
                ...triggers[0].data,
                tags: tag,
                locations: values.locations,
            },
        };
        // Update Global Trigger To Trigger Object
        updatedTriggers = triggers.map((trigger, index) =>
            index === 0 ? updatedGlobalTrigger : trigger
        ) as Campaign['triggers'];

        // Update Queries and Values from current Search Context. Updating existing Trigger
        if (currentTriggersIndex >= 0 && values.type === 'TRIGGERS') {
            // We remove if query doesn't contain any value. Current index will alway be 0
            const cleanedUpQuery = values.queries[0].value.trim() === '' ? [] : values.queries;
            const updatedTrigger = {
                ...updatedTriggers[currentTriggersIndex],
                data: {
                    ...updatedTriggers[currentTriggersIndex].data,
                    queries: cleanedUpQuery,
                    filters: values.filters,
                },
            };

            updatedTriggers = updatedTriggers.map((trigger, index) =>
                index === values.currentTriggersIndex ? updatedTrigger : trigger
            ) as Campaign['triggers'];
        }

        // Create new trigger
        if (currentTriggersIndex === -1 && values.type === 'TRIGGERS') {
            // We remove if query doesn't contain any value
            const cleanedUpQuery = values.queries[0].value.trim() === '' ? [] : values.queries;
            const newTrigger: Campaign['triggers'][number] = {
                internalId: '',
                name: '',
                data: {
                    locations: [],
                    tags: [],
                    queries: cleanedUpQuery as Trigger['queries'],
                    filters: values.filters,
                },
            };
            updatedTriggers.push(newTrigger);
        }

        const calculatedTriggerType = (values.type === 'CONTEXT'
            || triggerType === CampaignTriggerType.LANDING
            || triggerType === CampaignTriggerType.TAG
            || triggerType === CampaignTriggerType.LOCATION)
            ? triggerType
            : computeTriggerType(updatedTriggers);

        const updatedState = {
            contexts: updatedContext,
            triggers: updatedTriggers,
            triggerType: calculatedTriggerType
        };

        const checkConflictState = {
            triggerType: calculatedTriggerType,
            triggers: updatedTriggers,
        };

        appDispatch(getCampaignConflictsAction(checkConflictState));
        appDispatch(setParentCampaignEditorFormStateAction('CONTEXT', updatedState, true));
        appDispatch(shouldRestoreOrRemoveProductsAction());
        dispatch({ type: 'RESET' });
        setIsSaving(false);
    };

    const handleCloseDialog = (resetForm: FormikHelpers<FormData>['resetForm']) => {
        resetForm();
        dispatch({ type: 'RESET' });
    };

    const currentTrigger = parentCampaignEditorState?.triggers[currentTriggersIndex]?.data;
    const globalTriggers = parentCampaignEditorState?.triggers[0]?.data;
    const otherTriggerWithQueries = parentCampaignEditorState?.triggers?.find(
        (trigger, index) =>
            index !== currentTriggersIndex && trigger?.data?.queries?.length > 0
    );

    const currentContext = parentCampaignEditorState?.contexts[currentTriggersIndex]?.data;
    const isLandingPage = parentCampaignEditorState?.triggerType === CampaignTriggerType.LANDING;

    const initialValuesContext: FormData = {
        queries: currentContext?.queries?.length > 0
            ? currentContext?.queries
            : [{ query: '', type: 'contains' }],
        filters: currentContext?.filters ?? [],
        tags: globalTriggers?.tags.length > 0
            ? globalTriggers?.tags
            : [{ tag: '' }],
        locations: globalTriggers?.locations ?? [],
        currentTriggersIndex: currentTriggersIndex,
        type: 'CONTEXT'
    };

    const initialValuesTriggers: FormData = {
        queries: currentTrigger?.queries?.length > 0
            ? currentTrigger?.queries
            : [{ value: '', type: otherTriggerWithQueries?.data?.queries[0]?.type ?? 'exact' }],
        filters: currentTrigger?.filters ?? [],
        tags: globalTriggers?.tags.length > 0
            ? globalTriggers?.tags
            : [{ tag: '' }],
        locations: globalTriggers?.locations ?? [],
        currentTriggersIndex: currentTriggersIndex,
        type: 'TRIGGERS'
    };

    const initialValues = isLandingPage ?
        initialValuesContext :
        initialValuesTriggers;

    return (
        <LockableWrapper isLocked={uiLockState[CampaignEditorSettingsTypes.CONTEXT]} editableFields={true}>
            <Formik
                initialValues={initialValues}
                enableReinitialize={true}
                validationSchema={() => validationSchema(
                    translations,
                    fieldStats,
                    isLandingPage ? 'query' : 'value',
                    state
                )}
                onSubmit={handleSubmit}
            >
                {({ errors, values, touched, setFieldValue, setFieldTouched, setTouched, setErrors, handleChange, resetForm }) => {

                    return (
                        <>
                            <Container>
                                <Box>
                                    <Tabs value={activeContextTab} onChange={handleTabChange} aria-label="context tabs">
                                        {
                                            visibleTabs.includes('PAGES')
                                            && <Tab
                                                data-automationtestid='tab-menu-1'
                                                label={translations.campaignEditor!.contextTabPagesLabel}
                                                isConflict={getConflictErrors(['queries', 'filters'])}
                                            />
                                        }
                                        {
                                            visibleTabs.includes('SEGMENT')
                                            && <Tab
                                                data-automationtestid='tab-menu-2'
                                                label={translations.campaignEditor!.contextTabSegmentLabel}
                                                isConflict={getConflictErrors(['locations', 'tags'])} />
                                        }
                                        {
                                            visibleTabs.includes('LOCATION')
                                            && <Tab
                                                data-automationtestid='tab-menu-3'
                                                label={translations.campaignEditor!.contextTabLocationLabel}
                                                isConflict={getConflictErrors(['locations'])} />
                                        }
                                        {
                                            visibleTabs.includes('PAGE_TAG')
                                            && <Tab
                                                data-automationtestid='tab-menu-4'
                                                label={translations.campaignEditor!.contextTabPageTagLabel}
                                                isConflict={getConflictErrors(['tags'])} />
                                        }
                                        {
                                            visibleTabs.includes('FIND_PRODUCTS')
                                            && <Tab
                                                data-automationtestid='tab-menu-5'
                                                label={translations.campaignEditor!.contextTabFindProductsLabel} />
                                        }
                                    </Tabs>
                                </Box>
                                {
                                    visibleTabs.map((tab, index) => (
                                        <TabPanel isLocked={uiLockState[CampaignEditorSettingsTypes.CONTEXT]
                                            && tab !== 'PAGES'} key={index} value={activeContextTab} index={index}>
                                            {tab === 'PAGES' && <PagesSection handleOpenDialog={dispatch} />}

                                            {tab === 'SEGMENT'
                                                && <>
                                                    {allowedFeatures['edit-tag'] && <TagSection handleOpenDialog={dispatch} visibleTabs={visibleTabs} />}
                                                    {allowedFeatures['edit-location'] && <LocationSection handleOpenDialog={dispatch} />}
                                                </>
                                            }

                                            {tab === 'PAGE_TAG' && <TagSection handleOpenDialog={dispatch} />}

                                            {tab === 'LOCATION' && <LocationSection handleOpenDialog={dispatch} />}

                                            {tab === 'FIND_PRODUCTS' && <FindProductsSection handleOpenDialog={dispatch} />}
                                        </TabPanel>
                                    ))
                                }
                            </Container>

                            <SearchQueryDialog
                                open={openSearchQueryDialog}
                                onClose={() => handleCloseDialog(resetForm)}
                                title={
                                    (
                                        currentTrigger?.filters?.length === 0
                                        && currentTrigger?.queries?.length === 0
                                    )
                                        || !currentTrigger?.filters
                                        ? translations.campaignEditor!.contextNewSearchQueryDialogTitle
                                        : translations.campaignEditor!.contextNewSearchQueryEditDialogTitle
                                }
                            >
                                <Form data-automationtestid='form'>
                                    <SearchForm
                                        errors={errors}
                                        values={values}
                                        touched={touched}
                                        isSaving={isSaving}
                                        resetForm={resetForm}
                                        setErrors={setErrors}
                                        setTouched={setTouched}
                                        handleChange={handleChange}
                                        setFieldValue={setFieldValue}
                                        setFieldTouched={setFieldTouched}
                                        currentTriggersIndex={currentTriggersIndex}
                                        handleDialogClose={() => handleCloseDialog(resetForm)}
                                    />
                                </Form>
                            </SearchQueryDialog>

                            <LocationDialog
                                open={openLocationDialog}
                                onClose={() => handleCloseDialog(resetForm)}
                                title={
                                    globalTriggers?.locations.length === 0
                                        ? translations.campaignEditor!.contextLocationDialogTitle
                                        : translations.campaignEditor!.contextLocationDialogEditTitle
                                }
                            >
                                <Form data-automationtestid='form'>
                                    <LocationForm
                                        isSaving={isSaving}
                                        resetForm={resetForm}
                                        setFieldValue={setFieldValue}
                                        handleDialogClose={() => handleCloseDialog(resetForm)}
                                    />
                                </Form>
                            </LocationDialog>

                            <FindProductsDialog
                                open={openFindProductsDialog}
                                onClose={() => handleCloseDialog(resetForm)}
                                title={
                                    (
                                        currentContext?.queries?.length === 0
                                        && !fieldStats
                                    )
                                        || !currentContext?.queries
                                        ? translations.campaignEditor!.contextFindProductDialogTitle
                                        : translations.campaignEditor!.contextFindProductEditDialogTitle
                                }
                            >
                                <Form data-automationtestid='form'>
                                    <FindProductsForm
                                        errors={errors}
                                        values={values}
                                        touched={touched}
                                        isSaving={isSaving}
                                        setErrors={setErrors}
                                        resetForm={resetForm}
                                        setTouched={setTouched}
                                        handleChange={handleChange}
                                        setFieldValue={setFieldValue}
                                        setFieldTouched={setFieldTouched}
                                        currentTriggersIndex={currentTriggersIndex}
                                        handleDialogClose={() => handleCloseDialog(resetForm)} />
                                </Form>
                            </FindProductsDialog>

                            <TagDialog
                                open={openTagDialog}
                                onClose={() => handleCloseDialog(resetForm)}
                                title={visibleTabs.includes('SEGMENT')
                                    ? globalTriggers?.tags.length === 0
                                        ? translations.campaignEditor!.contextSegmentDialogTitle
                                        : translations.campaignEditor!.contextSegmentEditDialogTitle
                                    : globalTriggers?.tags.length === 0
                                        ? translations.campaignEditor!.contextNewSearchQueryDialogTitle
                                        : translations.campaignEditor!.contextNewSearchQueryEditDialogTitle}
                            >
                                <Form data-automationtestid='form'>
                                    <TagForm
                                        errors={errors}
                                        values={values}
                                        touched={touched}
                                        isSaving={isSaving}
                                        visibleTabs={visibleTabs}
                                        resetForm={resetForm}
                                        setFieldValue={setFieldValue}
                                        setFieldTouched={setFieldTouched}
                                        handleDialogClose={() => handleCloseDialog(resetForm)} />
                                </Form>
                            </TagDialog>
                        </>
                    );
                }
                }
            </Formik>
        </LockableWrapper>
    );
};

export default ToolbarContent;
