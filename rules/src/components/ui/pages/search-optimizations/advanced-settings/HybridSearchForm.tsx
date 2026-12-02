import React, { useState } from 'react';
import { isEmpty } from '@/utils/object';
import { setFormAction } from '@/store/hybrid-search/action';
import PageForm from '@/components/ui/common/page-form/Index';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import SearchConfigurationName from '@/enums/search-configuration-name';
import SearchConfigurationType from '@/enums/search-configuration-type';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import { useAppDispatch, useTranslation, useAppSelector, useFeeds, RootState, useSearchConfigurations } from '@/store';
import { Container } from '@/components/ui/pages/search-optimizations/advanced-settings/styles/HybridSearchForm.style';
import HybridFieldTriggerKeywords from '@/components/ui/pages/search-optimizations/advanced-settings/HybridFieldTriggerKeywords';
import ScoreThresholdAndTopResults from '@/components/ui/pages/search-optimizations/advanced-settings/ScoreThresholdAndTopResults';
import { validationSchema } from '@/components/ui/pages/search-optimizations/advanced-settings/hybrid-search-form-validation-schema';
import { createOrUpdateMultipleSearchConfigurationsAction, getSearchConfigurationsAction } from '@/store/search-configurations/action';
import HybridFieldZeroResultAndThreshold from '@/components/ui/pages/search-optimizations/advanced-settings/HybridFieldZeroResultAndThreshold';

export type FormData = {
    hybridSearchZeroResultsEnabled: boolean,
    hybridSearchQueryLength: string,
    hybridSearchTriggerKeywords: Array<string>,
    hybridSearchSimilarityScoreThreshold: string,
    hybridSearchTopResults: string
}

const HybridSearchForm: React.FC = () => {
    const [isSaving, setIsSaving] = useState(false);
    const firstFeed = useFeeds().firstFeed;
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { formState } = useAppSelector((state: RootState) => state.hybridSearchState);
    const { searchConfigurations } = useSearchConfigurations();
    const hybridSearchZeroResultsEnabled = searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ZERO_RESULTS_ENABLED];
    const hybridSearchQueryLength = searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_QUERY_LENGTH];
    const hybridSearchTriggerKeywords = searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_TRIGGER_KEYWORDS];
    const hybridSearchSimilarityScoreThreshold = searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_SIMILARITY_SCORE_THRESHOLD];
    const hybridSearchTopResults = searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_TOP_RESULTS];

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            const configurations: Array<SearchConfiguration> = [
                {
                    name: SearchConfigurationName.HYBRID_SEARCH_ZERO_RESULTS_ENABLED,
                    value: formData.hybridSearchZeroResultsEnabled ? '1' : '0',
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.HYBRID_SEARCH_QUERY_LENGTH,
                    value: formData.hybridSearchQueryLength,
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.HYBRID_SEARCH_TRIGGER_KEYWORDS,
                    value: JSON.stringify(formData.hybridSearchTriggerKeywords),
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.HYBRID_SEARCH_SIMILARITY_SCORE_THRESHOLD,
                    value: formData.hybridSearchSimilarityScoreThreshold
                        ? String(Number(formData.hybridSearchSimilarityScoreThreshold) / 100)
                        : '',
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.HYBRID_SEARCH_TOP_RESULTS,
                    value: formData.hybridSearchTopResults,
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
            ];
            await appDispatch(createOrUpdateMultipleSearchConfigurationsAction(configurations.filter(config => !isEmpty(config))));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            await appDispatch(getSearchConfigurationsAction());
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues = {
        hybridSearchZeroResultsEnabled: hybridSearchZeroResultsEnabled?.value === '1'
            ? true
            : false,
        hybridSearchQueryLength: hybridSearchQueryLength?.value || '',
        hybridSearchTriggerKeywords: hybridSearchTriggerKeywords?.value
            ? JSON.parse(hybridSearchTriggerKeywords.value)
            : [],
        hybridSearchSimilarityScoreThreshold: hybridSearchSimilarityScoreThreshold?.value
            ? String(Math.round(Number(hybridSearchSimilarityScoreThreshold.value) * 100))
            : '',
        hybridSearchTopResults: hybridSearchTopResults?.value ?? ''
    };

    return (
        <PageForm
            enableReinitialize
            initialValues={initialValues}
            onSubmit={handleSubmit}
            validationSchema={validationSchema(translations)}
            formEdited={(isChangeTracked) => {
                appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => {
                appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
            }}
            DiscardConfirmationConfirmAction={() => {
                appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                appDispatch(setFormAction({ type: 'FORM_RESETED' }));
            }}
            DiscardConfirmationTitle={translations.advancedSettings!.discardFormChangesDialogTitle}
            DiscardConfirmationText={translations.advancedSettings!.discardFormChangesDialogConfirmationText}
            DiscardConfirmationAgreeText={translations.advancedSettings!.discardFormChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.advancedSettings!.discardFormChangesDialogDisagreeButtonText}

        >
            {({ errors, values, touched, handleChange, setFieldTouched, setFieldValue }) => {
                return (
                    <>
                        <FormActionSavebar
                            discardButtonLabel={translations.advancedSettings!.createFormDiscardChangesButtonLabel}
                            submitButtonLabel={translations.advancedSettings!.createFormSaveChangesButtonLabel}
                            message={translations.advancedSettings!.createFormActionSnackbarMessage}
                            onDiscard={() => { appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' })); }}
                            isSaving={isSaving}
                            open={formState.edited}
                        />
                        <Container>
                            <HybridFieldZeroResultAndThreshold
                                errors={errors}
                                touched={touched}
                                setFieldValue={setFieldValue}
                                handleChange={handleChange}
                                values={values}
                            />
                            <HybridFieldTriggerKeywords
                                errors={errors}
                                touched={touched}
                                setFieldTouched={setFieldTouched}
                                setFieldValue={setFieldValue}
                                values={values}
                            />
                            <ScoreThresholdAndTopResults
                                errors={errors}
                                touched={touched}
                                setFieldTouched={setFieldTouched}
                                handleChange={handleChange}
                                values={values}
                            />
                        </Container>
                    </>
                );
            }}
        </PageForm>
    );
};

export default HybridSearchForm;
