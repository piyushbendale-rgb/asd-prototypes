import React, { useState } from 'react';
import { FeedNameType } from '@/enums/feed-name-type';
import Box from '@/components/ui/common/elements/layout/Box';
import PageForm from '@/components/ui/common/page-form/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { PersonalizationCoreFields } from '@/models/PersonalizationCoreFields';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import FieldSelector from '@/components/ui/pages/data-configurations/core-mappings/FieldSelector';
import { requiredMappingFields } from '@/components/ui/pages/data-configurations/core-mappings/constants';
import { validationSchema } from '@/components/ui/pages/data-configurations/core-mappings/validation-schema';
import { Container, FieldItem } from '@/components/ui/pages/data-configurations/core-mappings/styles/FieldSelector.style';
import { TabContentBox } from '@/components/ui/pages/data-configurations/core-mappings/styles/PersonalizationMappingsForm.style';
import { getPersonalizationCoreFieldsAction, setFormAction, updatePersonalizationCoreFieldsAction } from '@/store/personalization-core-fields/action';

type FormData = { [_key in keyof PersonalizationCoreFields]: { value: string, custom: string } };

const PersonalizationMappingsForm = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { firstFeed: { name } } = useAppSelector((state: RootState) => state.feedsState);
    const { formState, personalizationCoreFields } = useAppSelector((state: RootState) => state.personalizationCoreFieldsState);
    const { fields, fieldMapByKeyId, fieldMapByKeyName } = useFields();
    const [isSaving, setIsSaving] = useState(false);

    const options = [
        ...fields.map(f => ({ label: `${fieldMapByKeyId[f].displayName} (${fieldMapByKeyId[f].name})`, id: fieldMapByKeyId[f].key })),
        {
            id: 'custom',
            label: translations.coreMappings!.coreMappingsCustomLabel
        }
    ];

    const personalizationMap: PersonalizationCoreFields = {
        categoryIds: personalizationCoreFields?.categoryIds?.replaceAll('%', '') ?? '',
        categoryNames: personalizationCoreFields?.categoryNames?.replaceAll('%', '') ?? '',
        childIds: personalizationCoreFields?.childIds?.replaceAll('%', '') ?? '',
        childSkus: personalizationCoreFields?.childSkus?.replaceAll('%', '') ?? '',
        familyId: personalizationCoreFields?.familyId?.replaceAll('%', '') ?? ''
    };

    const requiredFields = name === FeedNameType.CATALOG ? requiredMappingFields : [];

    const initialValues: FormData = Object.fromEntries(
        Object.entries(personalizationMap).map(([key, value]) => {
            const typedKey = key as keyof PersonalizationCoreFields;
            return [typedKey, {
                custom: value.length > 0 && !fieldMapByKeyName[value] ? personalizationCoreFields[typedKey] : '',
                value: fieldMapByKeyName[value] ? value : value.length > 0 ? 'custom' : '',
            }];
        })
    ) as FormData;

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            const updatedPersonalizationMappings = Object.fromEntries(
                Object.entries(formData).map(([key, { value, custom }]) => [
                    key,
                    value === 'custom' ? custom : (value.length > 0 ? `%${value}%` : ''),
                ])
            );

            await appDispatch(updatePersonalizationCoreFieldsAction({
                ...personalizationCoreFields,
                ...updatedPersonalizationMappings
            }));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            await appDispatch(getPersonalizationCoreFieldsAction());
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <>
            <TabContentBox>
                <Box>
                    <Typography data-automationtestid='content-title'>
                        {translations.coreMappings!.personalizationMappingsTabPanelHeaderLabel}
                    </Typography>
                    <Typography data-automationtestid='content-subtitle'>
                        {translations.coreMappings!.personalizationMappingsTabPanelSubheaderLabel}
                    </Typography>
                </Box>
            </TabContentBox>
            <PageForm
                enableReinitialize
                initialValues={initialValues}
                validationSchema={() => validationSchema(translations, requiredFields, Object.keys(personalizationMap))}
                onSubmit={handleSubmit}
                formEdited={(isChangeTracked) => {
                    appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
                }}
                DiscardConfirmationOpenDialog={formState.openDiscardDialog}
                DiscardConfirmationCancelAction={() => {
                    appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                    formState?.discardDialogConfirmationResolver?.(false);
                }}
                DiscardConfirmationConfirmAction={() => {
                    appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                    formState?.discardDialogConfirmationResolver?.(true);
                    appDispatch(setFormAction({ type: 'FORM_RESETED' }));
                }}
                DiscardConfirmationTitle={translations.coreMappings!.discardChangesPersonalizationMappingDialogTitle}
                DiscardConfirmationText={translations.coreMappings!.discardChangesPersonalizationMappingDialogConfirmationText}
                DiscardConfirmationAgreeText={translations.coreMappings!.discardChangesPersonalizationMappingDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.coreMappings!.discardChangesPersonalizationMappingDialogDisagreeButtonText}
            >
                {({ errors, values, touched, setFieldValue }) => {
                    return (
                        <>
                            <FormActionSavebar
                                discardButtonLabel={translations.coreMappings!.createFormDiscardChangesButtonLabel}
                                submitButtonLabel={translations.coreMappings!.createFormSaveChangesButtonLabel}
                                message={translations.coreMappings!.createFormActionSnackbarMessage}
                                onDiscard={() => { appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' })); }}
                                isSaving={isSaving}
                                open={formState.edited}
                            />

                            <Container>
                                {Object.keys(values).map((mapping, index) => {
                                    let value = null;
                                    const mappingKey = mapping as keyof PersonalizationCoreFields;
                                    const mappingValue = values[mappingKey].value;

                                    if (mappingValue.length > 0) {
                                        value = {
                                            id: fieldMapByKeyId[fieldMapByKeyName[mappingValue]]?.name ?? 'custom',
                                            label: fieldMapByKeyId[fieldMapByKeyName[mappingValue]]?.name ?? translations.coreMappings!.coreMappingsCustomLabel,
                                        };
                                    }

                                    return (
                                        <FieldItem key={index}>
                                            <FieldSelector
                                                id={mappingKey}
                                                options={options}
                                                label={`
                                                ${translations.coreMappings![`personalizationMappingsFieldLabel-${mappingKey}`]} 
                                                ${requiredFields.includes(mappingKey) ? '*' : ''}
                                            `}
                                                tooltipContent={translations.coreMappings![`personalizationMappingsFieldTooltip-${mappingKey}`]}
                                                placeholder={translations.coreMappings!.coreMappingsSelectFieldLabel}
                                                value={value}
                                                error={(errors[mappingKey]?.value && touched[mappingKey]?.value) || false}
                                                handleChange={
                                                    (value: string) =>
                                                        setFieldValue(`${mappingKey}.value`, value)
                                                }
                                                customMappingValue={values[mappingKey].custom}
                                                customMappingError={(errors[mappingKey]?.custom && touched[mappingKey]?.custom) || false}
                                                handleCustomMappingChange={
                                                    (value: string) =>
                                                        setFieldValue(`${mappingKey}.custom`, value)
                                                }
                                            />
                                        </FieldItem>
                                    );
                                })}
                            </Container>
                        </>
                    );
                }}
            </PageForm>
        </>
    );
};

export default PersonalizationMappingsForm;
