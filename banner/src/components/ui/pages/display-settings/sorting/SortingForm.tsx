import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { FieldSorts } from '@/models/FieldSorts';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import { setCurrentFieldSorts } from '@/store/field-sorts/slice';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { FieldSortsDirectionType } from '@/enums/field-sorts-type';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import { setCurrentSearchSettings } from '@/store/search-settings/slice';
import { updateSearchSettingsAction } from '@/store/search-settings/action';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import FormDescriptionBlock from '@/components/ui/common/form-description-block/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import { validationSchema } from '@/components/ui/pages/display-settings/sorting/validation-schema';
import { FormControl } from '@/components/ui/pages/display-settings/sorting/styles/SortingForm.style';
import { createFieldSortsAction, getFieldSortsAction, setFormAction, updateFieldSortsAction } from '@/store/field-sorts/action';

// TODO: Remove the fieldIndex and use fieldId
type FormData = Omit<FieldSorts, 'fieldId'> & { fieldIndex: number | null };

const SortingForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const fieldSortsState = useAppSelector((state: RootState) => state.fieldSortsState);
    const { fields, fieldMapByKeyId } = useFields();
    const currentSearchSettings = useAppSelector((state: RootState) => state.searchSettingsState.currentSearchSettings);

    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);

    const directions = [
        { value: 'asc', field: translations.sorting!.ascendingMenuItemLabel },
        { value: 'desc', field: translations.sorting!.descendingMenuItemLabel }
    ];
    const missingFields = fields.filter((fieldId: number) => !fieldMapByKeyId[fieldId]?.missing && fieldMapByKeyId[fieldId].sorted);

    const handleCloseForm = () => {
        delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
        appDispatch(setCurrentFieldSorts(null));
        appDispatch(setCurrentSearchSettings(null));
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            if (currentSearchSettings && fieldSortsState.formState.formType === 'edit') {
                await appDispatch(updateSearchSettingsAction({ ...currentSearchSettings, relevanceLabel: formData.label }));
            } else {
                if (fieldSortsState.formState.formType === 'create') {
                    await appDispatch(createFieldSortsAction({ ...formData, fieldId: formData.fieldIndex ?? 0 }));
                } else if (fieldSortsState.formState.formType === 'edit') {
                    await appDispatch(updateFieldSortsAction(fieldSortsState.currentFieldSorts?.id ?? 0, { ...formData, fieldId: formData.fieldIndex ?? 0 }));
                }
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            await appDispatch(getFieldSortsAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    const orderMaxNumber = fieldSortsState.fieldSorts.length > 0 ? fieldSortsState.fieldSorts.reduce((prev, current) => prev.order > current.order ? prev : current).order + 1 : 0;

    let initialValues: FormData = {
        label: '',
        fieldIndex: null,
        direction: FieldSortsDirectionType.ASC,
        order: fieldSortsState.fieldSorts ? orderMaxNumber : 0,
    };

    if (fieldSortsState.formState.formType === 'edit') {
        if (currentSearchSettings) {
            initialValues = {
                label: currentSearchSettings?.relevanceLabel ?? '',
                direction: FieldSortsDirectionType.DESC,
                fieldIndex: 0,
                order: 0
            };
        } else {
            initialValues = {
                label: fieldSortsState.currentFieldSorts?.label ?? '',
                direction: fieldSortsState.currentFieldSorts?.direction ?? FieldSortsDirectionType.ASC,
                fieldIndex: fieldSortsState.currentFieldSorts?.fieldId ?? 0,
                order: fieldSortsState.currentFieldSorts?.order ?? 0
            };
        }
    }

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations, currentSearchSettings !== null)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={fieldSortsState.formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.sorting!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.sorting!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.sorting!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.sorting!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, touched, values, handleChange, setFieldTouched, setFieldValue }) => {
                const selectedField = missingFields.includes(values.fieldIndex ?? 0) && fieldMapByKeyId[values.fieldIndex ?? 0];

                const formattedEditValue = selectedField ?
                    {
                        label: selectedField?.displayName + ' (' + selectedField?.name + ')',
                        id: selectedField.id ?? ''
                    } : null;
                return <>
                    {/* Dialog Body */}
                    <Box data-dialog="body">
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                        <FormDescriptionBlock
                            title={translations.sorting!.createFormInfoTitle}
                            subTitle={translations.sorting!.createFormInfoSubTitle}
                            exampleText={translations.sorting!.createFormExampleLabel}
                            content={translations.sorting!.createFormExampleContent}
                        />
                        <Box sx={{ padding: '24px 32px' }}>
                            <FormControl >
                                <label htmlFor="label">
                                    {translations.sorting!.createFormSortFieldLabel}
                                </label>
                                <TextField
                                    size="small"
                                    id="label"
                                    name="label"
                                    value={values.label}
                                    onChange={handleChange}
                                    onKeyDown={() => setFieldTouched('label')}
                                    placeholder={translations.sorting!.createFormSortFieldPlaceholder}
                                    fullWidth
                                    variant="outlined"
                                    error={
                                        (errors.label && touched.label) ||
                                        false
                                    }
                                    helperText={<ErrorMessage name="label" />}
                                    data-automationtestid='form-label-textfield'
                                />
                            </FormControl>
                            {!currentSearchSettings &&
                                <FormControl>
                                    <label htmlFor={'fieldIndex'}>
                                        {translations.sorting!.createFormFieldNameFieldLabel}
                                    </label>
                                    <Autocomplete
                                        options={missingFields.map((fieldId: number) => ({
                                            label: `${fieldMapByKeyId[fieldId].displayName} (${fieldMapByKeyId[fieldId].name})`,
                                            id: fieldId,
                                        }))}
                                        value={formattedEditValue}
                                        onChange={async (_, value) => {
                                            const fieldValue = value as { label: string; id: string | number; };
                                            await setFieldValue('fieldIndex', fieldValue?.id ?? '');
                                            if (!fieldValue) {
                                                setFieldTouched('fieldIndex', true);
                                            }
                                        }}
                                        isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                size="small"
                                                fullWidth
                                                name="fieldIndex"
                                                variant="outlined"
                                                value={values.fieldIndex}
                                                error={touched.fieldIndex && Boolean(errors?.fieldIndex ?? false)}
                                                placeholder={translations.sorting!.createFormFieldNameFieldPlaceholder}
                                                helperText={<ErrorMessage name={'fieldIndex'} />}
                                            />
                                        )}
                                    />
                                </FormControl>}
                            <FormControl>
                                <label htmlFor={'direction'}>
                                    {translations.sorting!.createFormDirectionFieldLabel}
                                </label>
                                <StandardSelect
                                    size="small"
                                    displayEmpty
                                    name='direction'
                                    fullWidth
                                    className='display_empty'
                                    variant="outlined"
                                    value={values.direction}
                                    disabled={Boolean(currentSearchSettings)}
                                    error={touched.direction && Boolean(errors?.direction ?? false)}
                                    onChange={(event: any) => {
                                        handleChange(event);
                                    }}
                                >
                                    <MenuItem disabled value="" className='empty-placeholder'>
                                        {translations.sorting!.createFormDirectionFieldPlaceholder}
                                    </MenuItem>
                                    {directions.map(
                                        ({ field, value }: { [key: string]: string }) => (
                                            <MenuItem
                                                key={value}
                                                value={value}
                                            >
                                                {field}
                                            </MenuItem>
                                        ),
                                    )}
                                </StandardSelect>
                            </FormControl>
                        </Box>
                    </Box>
                    {/* Dialog Action */}
                    <Box data-dialog="action" >
                        <Button
                            disabled={isSaving}
                            variant="outlined"
                            onClick={() => {
                                fieldSortsState.formState.edited ? appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' })) : handleCloseForm();
                            }}
                            data-automationtestid="form-discardbutton"
                        >
                            {translations.sorting!.createFormDiscardChangesButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>
                                {fieldSortsState.formState.formType === 'create'
                                    ? translations.sorting!.createFormCreateSortingButtonLabel
                                    : translations.sorting!.createFormEditSortingButtonLabel}
                            </Box>
                        </SubmitButton>
                    </Box>
                </>;
            }}
        </DialogForm>
    );
};

export default SortingForm;
