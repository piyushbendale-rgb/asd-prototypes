import React, { useState } from 'react';
import { isEmpty } from '@/utils/object';
import PageForm from '@/components/ui/common/page-form/Index';
import { broadcastMessage } from '@/hooks/useBroadcastChannel';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import SearchConfigurationName from '@/enums/search-configuration-name';
import SearchConfigurationType from '@/enums/search-configuration-type';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import { useAppDispatch, useTranslation, useFeeds, useSearchConfigurations } from '@/store';
import AdvancedFieldCollapse from '@/components/ui/pages/search-optimizations/advanced-settings/OtherSettings';
import AdvancedSearch from '@/components/ui/pages/search-optimizations/advanced-settings/AdvancedSearchSettings';
import { validationSchema } from '@/components/ui/pages/search-optimizations/advanced-settings/validation-schema';
import AutocompleteSearchable from '@/components/ui/pages/search-optimizations/advanced-settings/AutocompleteSearchableFields';
import AdvancedRelevancyAlgorithm from '@/components/ui/pages/search-optimizations/advanced-settings/AdvancedRelevancyAlgorithm';
import { Section, SubSection, TitleBox, Title } from '@/components/ui/pages/search-optimizations/advanced-settings/styles/AdvancedSettingsForm.style';
import { createOrUpdateMultipleSearchConfigurationsAction, getSearchConfigurationsAction, setFormAction } from '@/store/search-configurations/action';

export type FormData = {
    fieldName1: string | null,
    fieldName2: string | null,
    keyword: string,
    language: string,
    searchKey: boolean,
    threshold: string,
    emptyRequestProtection: boolean,
    enableIntellisuggest: boolean,
    enableSpellCorrection: boolean,
    enableSpellCorrectionSKU: boolean,
    searchQueryPriceDetection: boolean,
    strictNounMatch: boolean,
    lastTermPartialMatching: boolean,
    exactMeasurementPhraseMatching: boolean,
    shopperTermPriority: boolean,
    maxTermsForLooseSearch: boolean,
    maxTermsForLooseSearchThreshold: string,
    subjectBasedRelevancyBoost: boolean
};

const AdvancedSettingsForm: React.FC<{}> = () => {
    const [isSaving, setIsSaving] = useState(false);
    const firstFeed = useFeeds().firstFeed;
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { searchConfigurations, formState } = useSearchConfigurations();
    const keywords = searchConfigurations?.[SearchConfigurationName.MINIMUM_KEYWORD_RULE];
    const language = searchConfigurations?.[SearchConfigurationName.LANGUAGE];
    const search = searchConfigurations?.[SearchConfigurationName.AUTOMATIC_DOWNGRADE];
    const threshold = searchConfigurations?.[SearchConfigurationName.AUTOMATIC_DOWNGRADE_THRESHOLD];
    const emptyRequestProtection = searchConfigurations?.[SearchConfigurationName.SALUKI_EMPTY_REQUEST_PROTECTION];
    const disableIntellisuggestElevations = searchConfigurations?.[SearchConfigurationName.DISABLE_INTELLISUGGEST_ELEVATIONS];
    const disableSpellCorrection = searchConfigurations?.[SearchConfigurationName.DISABLE_SPELL_CORRECTION];
    const disableSpellCorrectionSKU = searchConfigurations?.[SearchConfigurationName.DISABLE_SPELL_CORRECTION_SKU];
    const userAcFields = searchConfigurations?.[SearchConfigurationName.USER_AC_FIELDS];
    const searchQueryPriceDetection = searchConfigurations?.[SearchConfigurationName.SEARCH_QUERY_PRICE_DETECTION];
    const strictNounMatch = searchConfigurations?.[SearchConfigurationName.STRICT_NOUN_MATCH];
    const lastTermPartialMatching = searchConfigurations?.[SearchConfigurationName.LAST_TERM_PARTIAL_MATCHING];
    const exactMeasurementPhraseMatching = searchConfigurations?.[SearchConfigurationName.EXACT_MEASUREMENT_PHRASE_MATCHING];
    const shopperTermPriority = searchConfigurations?.[SearchConfigurationName.SHOPPER_TERM_PRIORITY];
    const maxTermsForLooseSearch = searchConfigurations?.[SearchConfigurationName.MAX_TERMS_FOR_LOOSE_SEARCH];
    const maxTermsForLooseSearchThreshold = searchConfigurations?.[SearchConfigurationName.MAX_TERMS_FOR_LOOSE_SEARCH_THRESHOLD];
    const subjectBasedRelevancyBoost = searchConfigurations?.[SearchConfigurationName.SUBJECT_BASED_RELEVANCY_BOOST];
    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            const configurations: Array<SearchConfiguration> = [
                {
                    name: SearchConfigurationName.MINIMUM_KEYWORD_RULE,
                    value: formData.keyword,
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.LANGUAGE,
                    value: formData.language,
                    type: SearchConfigurationType.INDEX,
                    feedId: firstFeed.id ?? 0
                },
                {
                    ...(formData.searchKey ?
                        {
                            name: SearchConfigurationName.AUTOMATIC_DOWNGRADE_THRESHOLD,
                            value: formData.threshold,
                            type: SearchConfigurationType.SEARCH,
                            feedId: firstFeed.id ?? 0
                        } : {} as SearchConfiguration)
                },
                {
                    name: SearchConfigurationName.AUTOMATIC_DOWNGRADE,
                    value: formData.searchKey ? '1' : '0',
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.DISABLE_INTELLISUGGEST_ELEVATIONS,
                    value: formData.enableIntellisuggest ? '0' : '1',
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.SALUKI_EMPTY_REQUEST_PROTECTION,
                    value: formData.emptyRequestProtection ? '1' : '0',
                    type: SearchConfigurationType.INDEX,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.USER_AC_FIELDS,
                    value: (formData.fieldName1 && formData.fieldName2)
                        ? [formData.fieldName1, formData.fieldName2].join(',')
                        : formData.fieldName1 || formData.fieldName2 || null,
                    type: SearchConfigurationType.INDEX,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.DISABLE_SPELL_CORRECTION,
                    value: formData.enableSpellCorrection ? '0' : '1',
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    ...(formData.enableSpellCorrection ?
                        {
                            name: SearchConfigurationName.DISABLE_SPELL_CORRECTION_SKU,
                            value: formData.enableSpellCorrectionSKU ? '0' : '1',
                            type: SearchConfigurationType.SEARCH,
                            feedId: firstFeed.id ?? 0
                        } : {} as SearchConfiguration)
                },
                {
                    name: SearchConfigurationName.SEARCH_QUERY_PRICE_DETECTION,
                    value: formData.searchQueryPriceDetection ? '1' : '0',
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.STRICT_NOUN_MATCH,
                    value: formData.strictNounMatch ? '1' : '0',
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.LAST_TERM_PARTIAL_MATCHING,
                    value: formData.lastTermPartialMatching ? '1' : '0',
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.EXACT_MEASUREMENT_PHRASE_MATCHING,
                    value: formData.exactMeasurementPhraseMatching ? '1' : '0',
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.SHOPPER_TERM_PRIORITY,
                    value: formData.shopperTermPriority ? '1' : '0',
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    name: SearchConfigurationName.MAX_TERMS_FOR_LOOSE_SEARCH,
                    value: formData.maxTermsForLooseSearch ? '1' : '0',
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
                {
                    ...(formData.maxTermsForLooseSearch ?
                        {
                            name: SearchConfigurationName.MAX_TERMS_FOR_LOOSE_SEARCH_THRESHOLD,
                            value: formData.maxTermsForLooseSearchThreshold,
                            type: SearchConfigurationType.SEARCH,
                            feedId: firstFeed.id ?? 0
                        } : {} as SearchConfiguration)
                },
                {
                    name: SearchConfigurationName.SUBJECT_BASED_RELEVANCY_BOOST,
                    value: formData.subjectBasedRelevancyBoost ? '1' : '0',
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
            ];
            await appDispatch(createOrUpdateMultipleSearchConfigurationsAction(configurations.filter(config => !isEmpty(config))));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
            broadcastMessage('UPDATE_SEARCH_CONFIGURATIONS'); //send broadcast message to resync other tabs
        } catch (error) {
            await appDispatch(getSearchConfigurationsAction());
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        keyword: keywords?.value ?? '',
        language: language?.value || '',
        searchKey: search?.value === '1' ? true : false,
        threshold: threshold?.value ?? '0',
        emptyRequestProtection: emptyRequestProtection?.value === '1' ? true : false,
        enableIntellisuggest: disableIntellisuggestElevations?.value === '1' ? false : true,
        enableSpellCorrection: disableSpellCorrection?.value === '1' ? false : true,
        enableSpellCorrectionSKU: disableSpellCorrectionSKU?.value === '1' ? false : true,
        fieldName1: userAcFields?.value?.split(',')[0] || null,
        fieldName2: userAcFields?.value?.split(',')[1] || null,
        searchQueryPriceDetection: searchQueryPriceDetection?.value === '1' ? true : false,
        strictNounMatch: strictNounMatch?.value === '1' ? true : false,
        lastTermPartialMatching: lastTermPartialMatching?.value === '1' ? true : false,
        exactMeasurementPhraseMatching: exactMeasurementPhraseMatching?.value === '1' ? true : false,
        shopperTermPriority: shopperTermPriority?.value === '1' ? true : false,
        maxTermsForLooseSearch: maxTermsForLooseSearch?.value === '1' ? true : false,
        maxTermsForLooseSearchThreshold: maxTermsForLooseSearchThreshold?.value ?? '7',
        subjectBasedRelevancyBoost: subjectBasedRelevancyBoost?.value === '1' ? true : false,
    };

    return (
        <PageForm
            enableReinitialize
            initialValues={initialValues}
            onSubmit={handleSubmit}
            validationSchema={() => validationSchema(translations)}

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
            DiscardConfirmationTitle={translations.advancedSettings!.discardChangesDialogTitle}
            DiscardConfirmationText={translations.advancedSettings!.discardChangesDialogConfirmationText}
            DiscardConfirmationAgreeText={translations.advancedSettings!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.advancedSettings!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, initialValues, touched, setFieldValue, handleChange, setFieldTouched }) => {
                return (
                    <>
                        <FormActionSavebar
                            discardButtonLabel={translations.advancedSettings!.createFormDiscardChangesButtonLabel}
                            submitButtonLabel={translations.advancedSettings!.createFormSaveAdvancedSettingsButtonLabel}
                            message={translations.advancedSettings!.createFormActionSnackbarMessage}
                            onDiscard={() => { appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' })); }}
                            isSaving={isSaving}
                            open={formState.edited}
                        />
                        <Section>
                            <SubSection>
                                <TitleBox>
                                    <Title> {translations.advancedSettings!.advancedSearchSettingsSectionLabel}</Title>
                                </TitleBox>
                            </SubSection>

                            <AdvancedSearch
                                errors={errors}
                                touched={touched}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                                values={values}
                            />

                            <AutocompleteSearchable
                                errors={errors}
                                touched={touched}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                                values={values}
                            />
                            <AdvancedFieldCollapse
                                errors={errors}
                                touched={touched}
                                setFieldValue={setFieldValue}
                                handleChange={handleChange}
                                setFieldTouched={setFieldTouched}
                                values={values}
                                initialValues={initialValues}
                            />
                        </Section>
                        <AdvancedRelevancyAlgorithm
                            errors={errors}
                            touched={touched}
                            setFieldValue={setFieldValue}
                            handleChange={handleChange}
                            setFieldTouched={setFieldTouched}
                            values={values}
                            initialValues={initialValues}
                        />
                    </>
                );
            }}
        </PageForm>
    );
};

export default AdvancedSettingsForm;
