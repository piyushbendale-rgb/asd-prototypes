import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import { setCurrentFieldSorts } from '@/store/field-sorts/slice';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import { HVMFieldConfigurations } from '@/models/HVMFieldConfigurations';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import { validationSchema } from '@/components/ui/pages/data-configurations/core-mappings/hvm-field-configurations/validation-schema';
import { FormControl } from '@/components/ui/pages/data-configurations/core-mappings/hvm-field-configurations/styles/HVMFieldConfigurationsForm.style';
import { createHVMFieldConfigurationsAction, updateHVMFieldConfigurationsAction, setFormAction, getHVMFieldConfigurationsAction } from '@/store/hvm-field-configurations/action';

type FormData = HVMFieldConfigurations;

const HVMFieldConfigurationsForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { fields, fieldMapByKeyId } = useFields();
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { HVMFieldConfigurations, currentHVMFieldConfigurations, formState } = useAppSelector((state: RootState) => state.HVMFieldConfigurationsState);
    const nonMissingFields = fields.filter((fieldId: number) => !fieldMapByKeyId[fieldId]?.missing);

    const handleCloseForm = () => {
        delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
        appDispatch(setCurrentFieldSorts(null));
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            if (formState.formType === 'create') {
                await appDispatch(createHVMFieldConfigurationsAction(formData));
            } else if (formState.formType === 'edit') {
                await appDispatch(updateHVMFieldConfigurationsAction(currentHVMFieldConfigurations?.id ?? 0, formData));
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            await appDispatch(getHVMFieldConfigurationsAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };
    const priorityMaxNumber = HVMFieldConfigurations.length > 0
        ? HVMFieldConfigurations.reduce((prev, current) => prev.priority > current.priority
            ? prev
            : current).priority + 1
        : 1;

    let initialValues: FormData = {
        fieldId: null,
        enabled: true,
        priority: HVMFieldConfigurations ? priorityMaxNumber : 1
    };

    if (formState.formType === 'edit') {
        initialValues = {
            fieldId: currentHVMFieldConfigurations?.fieldId ?? 0,
            enabled: currentHVMFieldConfigurations?.enabled ?? false,
            priority: currentHVMFieldConfigurations?.priority ?? 0
        };
    }

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.coreMappings!.discardChangesConversationalMappingDialogConfirmationText}
            DiscardConfirmationTitle={translations.coreMappings!.discardChangesConversationalMappingDialogTitle}
            DiscardConfirmationAgreeText={translations.coreMappings!.discardChangesConversationalMappingDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.coreMappings!.discardChangesConversationalMappingDialogDisagreeButtonText}
        >
            {({ errors, touched, values, setFieldTouched, setFieldValue }) => {
                const formattedEditValue = fieldMapByKeyId[values.fieldId ?? 0] ?
                    {
                        label: fieldMapByKeyId[values.fieldId ?? 0]?.displayName + ' (' + fieldMapByKeyId[values.fieldId ?? 0]?.name + ')',
                        id: fieldMapByKeyId[values.fieldId ?? 0]?.id ?? ''
                    } : null;

                return <>
                    {/* Dialog Body */}
                    <Box data-dialog='body'>
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                        <Box sx={{ padding: '24px 32px' }}>
                            <FormControl>
                                <label htmlFor={'fieldId'}>
                                    {translations.coreMappings!.createFormConversationalMappingFieldNameFieldLabel}
                                </label>
                                <Autocomplete
                                    options={nonMissingFields
                                        .filter(
                                            (fieldId: number) =>
                                                fieldMapByKeyId[fieldId]
                                                && !HVMFieldConfigurations?.some(item => item.fieldId === fieldId)
                                        )
                                        .map((fieldId: number) => ({
                                            label: `${fieldMapByKeyId[fieldId].displayName} (${fieldMapByKeyId[fieldId].name})`,
                                            id: fieldId,
                                        }))}
                                    value={formattedEditValue}
                                    onChange={async (_, value) => {
                                        const fieldValue = value as { label: string; id: string | number; };
                                        await setFieldValue('fieldId', fieldValue?.id ?? '');
                                        if (!fieldValue) {
                                            setFieldTouched('fieldId', true);
                                        }
                                    }}
                                    isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            size='small'
                                            fullWidth
                                            name='fieldId'
                                            variant='outlined'
                                            value={values.fieldId}
                                            error={touched.fieldId && Boolean(errors?.fieldId ?? false)}
                                            placeholder={translations.coreMappings!.conversationalMappingFieldOptionPlaceholder}
                                            helperText={<ErrorMessage name={'fieldId'} />}
                                        />
                                    )}
                                />
                            </FormControl>
                        </Box>
                    </Box>
                    {/* Dialog Action */}
                    <Box data-dialog='action'>
                        <Button
                            disabled={isSaving}
                            variant='outlined'
                            onClick={() => {
                                appDispatch(setFormAction({
                                    type: formState.edited
                                        ? 'OPEN_DISCARD_DIALOG'
                                        : 'CLOSE_FORM'
                                }));
                            }}
                            data-automationtestid='form-discardbutton'
                        >
                            {translations.coreMappings!.createFormConversationalMappingDiscardChangesButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>
                                {formState.formType === 'create'
                                    ? translations.coreMappings!.createFormCreateConversationalMappingButtonLabel
                                    : translations.coreMappings!.createFormEditConversationalMappingButtonLabel}
                            </Box>
                        </SubmitButton>
                    </Box>
                </>;
            }}
        </DialogForm>
    );
};

export default HVMFieldConfigurationsForm;
