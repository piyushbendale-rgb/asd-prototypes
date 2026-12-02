import React, { useState } from 'react';
import { FeedNameType } from '@/enums/feed-name-type';
import Box from '@/components/ui/common/elements/layout/Box';
import PageForm from '@/components/ui/common/page-form/Index';
import { SemanticCoreField } from '@/models/SemanticCoreField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import FieldSelector from '@/components/ui/pages/data-configurations/core-mappings/FieldSelector';
import { requiredSemanticFields } from '@/components/ui/pages/data-configurations/core-mappings/constants';
import { validationSchema } from '@/components/ui/pages/data-configurations/core-mappings/validation-schema';
import { Container, FieldItem } from '@/components/ui/pages/data-configurations/core-mappings/styles/FieldSelector.style';
import { TabContentBox } from '@/components/ui/pages/data-configurations/core-mappings/styles/SemanticFieldMappingsForm.style';
import { getSemanticCoreFieldsAction, setFormAction, updateSemanticCoreFieldsAction } from '@/store/semantic-core-fields/action';

type FormData = { [_key in keyof SemanticCoreField]: { value: string, custom: string } };

const SemanticFieldMappingsForm = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { firstFeed: { name } } = useAppSelector((state: RootState) => state.feedsState);
    const { formState, semanticCoreFields } = useAppSelector((state: RootState) => state.semanticCoreFieldsState);
    const { fields, fieldMapByKeyId, fieldMapByKeyName } = useFields();
    const [isSaving, setIsSaving] = useState(false);

    const options = [
        ...fields.map(f => ({ label: `${fieldMapByKeyId[f].displayName} (${fieldMapByKeyId[f].name})`, id: fieldMapByKeyId[f].key })),
        {
            id: 'custom',
            label: translations.coreMappings!.coreMappingsCustomLabel
        }
    ];

    const SemanticMap: SemanticCoreField = {
        description: semanticCoreFields?.description?.replaceAll('%', '') ?? '',
    };

    const requiredFields = name === FeedNameType.CATALOG ? requiredSemanticFields : [];

    const initialValues: FormData = Object.fromEntries(
        Object.entries(SemanticMap).map(([key, value]) => {
            const typedKey = key as keyof SemanticCoreField;
            return [typedKey, {
                custom: value.length > 0
                    && !fieldMapByKeyName[value]
                    ? semanticCoreFields[typedKey]
                    : '',
                value: fieldMapByKeyName[value]
                    ? value
                    : value.length > 0
                        ? 'custom'
                        : '',
            }];
        })
    ) as FormData;

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            const updatedSemanticMappings = Object.fromEntries(
                Object.entries(formData).map(([key, { value, custom }]) => [
                    key,
                    value === 'custom' ? custom : (value.length > 0 ? `%${value}%` : ''),
                ])
            );
            await appDispatch(updateSemanticCoreFieldsAction({
                ...semanticCoreFields,
                ...updatedSemanticMappings
            }));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            await appDispatch(getSemanticCoreFieldsAction());
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <>
            <TabContentBox>
                <Box>
                    <Typography data-automationtestid='content-title'>
                        {translations.coreMappings!.semanticFieldMappingsTabPanelHeaderLabel}
                    </Typography>
                    <Typography data-automationtestid='content-subtitle'>
                        {translations.coreMappings!.semanticFieldMappingsTabPanelSubheaderLabel}
                    </Typography>
                </Box>
            </TabContentBox>
            <PageForm
                enableReinitialize
                initialValues={initialValues}
                validationSchema={() => validationSchema(translations, requiredFields, Object.keys(SemanticMap))}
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
                DiscardConfirmationTitle={translations.coreMappings!.discardChangesSemanticMappingDialogTitle}
                DiscardConfirmationText={translations.coreMappings!.discardChangesSemanticMappingDialogConfirmationText}
                DiscardConfirmationAgreeText={translations.coreMappings!.discardChangesSemanticMappingDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.coreMappings!.discardChangesSemanticMappingDialogDisagreeButtonText}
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
                                    const mappingKey = mapping as keyof SemanticCoreField;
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
                                                label={
                                                    <>
                                                        {translations.coreMappings![`semanticMappingsFieldLabel-${mappingKey}`]}
                                                        {requiredFields.includes(mappingKey) && (
                                                            <span> *</span>
                                                        )}
                                                    </>
                                                }
                                                tooltipContent={translations.coreMappings![`semanticMappingsFieldTooltip-${mappingKey}`]}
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

export default SemanticFieldMappingsForm;
