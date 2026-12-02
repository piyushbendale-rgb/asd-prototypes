import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { FieldFilter } from '@/models/FieldFilter';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import JsonEditor from '@/components/ui/common/json-editor/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import FormHelperText from '@/components/ui/common/elements/form/FormHelperText';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { useAppDispatch, useAppSelector, RootState, useTranslation, useFields } from '@/store';
import { validationSchema } from '@/components/ui/pages/data-configurations/data-transformations/field-filters/validation-schema';
import { createFieldFilterAction, updateFieldFilterAction, getFieldFiltersAction, setFormAction } from '@/store/field-filters/action';
import { fieldFilterType, fieldFilterClassConfig } from '@/components/ui/pages/data-configurations/data-transformations/field-filters/constants';
import { FormControl, DoubleFieldContainer, JsonEditorBox, Container, EmptyCode } from '@/components/ui/pages/data-configurations/data-transformations/field-filters/styles/FieldFilterForm.style';

type FormData = Omit<FieldFilter, 'config' | 'id'> & {
    config: string | null
};

const FieldFilterForm = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { fields, fieldMapByKeyId } = useFields();
    const { fieldFilterClass, formState, currentFieldFilter } = useAppSelector((state: RootState) => state.fieldFiltersState);

    const handleCloseForm = () => {
        delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            const order = Number(formData.order);
            const config = formData.config ? JSON.parse(formData.config) : null;
            if (formState.formType === 'create') {
                await appDispatch(createFieldFilterAction({ ...formData, order, config }));
            } else if (formState.formType === 'edit' && currentFieldFilter) {
                await appDispatch(updateFieldFilterAction(currentFieldFilter?.id ?? 0, { ...formData, order, config }));
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getFieldFiltersAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    let initialValues: FormData = {
        fieldId: 0,
        type: fieldFilterType.input,
        order: 1,
        class: '',
        config: '',
    };

    if (formState.formType === 'edit') {
        initialValues = {
            fieldId: currentFieldFilter?.fieldId ?? 0,
            type: currentFieldFilter?.type ?? fieldFilterType.input,
            order: currentFieldFilter?.order ?? 1,
            class: currentFieldFilter?.class ?? '',
            config: JSON.stringify(currentFieldFilter?.config, null, 2),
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
            DiscardConfirmationText={translations.fieldFilters!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.fieldFilters!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.fieldFilters!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.fieldFilters!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, setFieldValue, setFieldTouched }) => (
                <>
                    {/* Dialog Action */}
                    <Box data-dialog="body">
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                        <br></br>

                        <Container>
                            <Box>
                                <FormControl>
                                    <label htmlFor={'fieldId'}>
                                        {translations.fieldFilters!.createFormFieldTitle}
                                    </label>
                                    <Autocomplete
                                        options={[
                                            {
                                                id: 0,
                                                label: translations.fieldFilters!.createFormSelectFieldLabel,
                                            },
                                            ...fields.map(fieldId => ({ label: fieldMapByKeyId[fieldId].name, id: fieldId }))
                                        ]}
                                        value={{
                                            id: values.fieldId,
                                            label: values.fieldId === 0
                                                ? translations.fieldFilters!.createFormSelectFieldLabel
                                                : fieldMapByKeyId[values.fieldId].name,
                                        }}
                                        onChange={async (_, value: any) => {
                                            setFieldValue('fieldId', value?.id ?? 0);
                                        }}
                                        isOptionEqualToValue={(option, value) => {
                                            return option.label === value.label && option.id === value.id;
                                        }}
                                        renderOption={(props, option) => (
                                            <li
                                                {...props}
                                                style={{ opacity: option.id === 0 ? 0.5 : 1 }}
                                            >
                                                {option.label}
                                            </li>
                                        )}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                fullWidth
                                                name="fieldId"
                                                size="small"
                                                variant="outlined"
                                                onKeyDown={() => setFieldTouched('fieldId')}
                                                error={touched.fieldId && Boolean(errors?.fieldId ?? false)}
                                                placeholder={translations.fieldFilters!.createFormSelectFieldLabel}
                                                helperText={<ErrorMessage name={'fieldId'} />}
                                            />
                                        )}
                                    />
                                </FormControl>

                                <FormControl>
                                    <label htmlFor={'class'}>
                                        {translations.fieldFilters!.createFormFieldFilterClassTitle}
                                    </label>
                                    <StandardSelect
                                        size="small"
                                        displayEmpty
                                        name='class'
                                        fullWidth
                                        variant="outlined"
                                        value={values.class}
                                        onKeyDown={() => setFieldTouched('class')}
                                        error={touched.class && Boolean(errors?.class ?? false)}
                                        onChange={async (event: any) => {
                                            await setFieldValue('class', event.target.value);
                                            setFieldValue('config', fieldFilterClassConfig[event.target.value]);
                                        }}
                                        helperText={<ErrorMessage name="class" />}
                                    >
                                        <MenuItem disabled key={0} value={''} className='empty-placeholder'>
                                            {translations.fieldFilters!.createFormFieldFilterClassSelectLabel}
                                        </MenuItem>
                                        {Object.keys(fieldFilterClass).map((filterClass: string, index: number) => (
                                            <MenuItem key={index + 1} value={fieldFilterClass[filterClass]}>
                                                {translations.fieldFilters?.[`createFormFieldFilterClassLabel-${filterClass}`]}
                                            </MenuItem>
                                        ))}
                                    </StandardSelect>
                                </FormControl>

                                <DoubleFieldContainer>
                                    <FormControl sx={{ p: 0 }}>
                                        <label htmlFor={'type'}>
                                            {translations.fieldFilters!.createFormFieldTypeTitle}
                                        </label>
                                        <StandardSelect
                                            size="small"
                                            displayEmpty
                                            name='type'
                                            fullWidth
                                            variant="outlined"
                                            value={values.type}
                                            onKeyDown={() => setFieldTouched('type')}
                                            error={touched.type && Boolean(errors?.type ?? false)}
                                            onChange={(event: any) => setFieldValue('type', event.target.value)}
                                            helperText={<ErrorMessage name="type" />}
                                        >
                                            {Object.keys(fieldFilterType).map((filterType: string, index: number) => (
                                                <MenuItem key={index} value={fieldFilterType[filterType]}>
                                                    {translations.fieldFilters?.[`createFormFieldTypeLabel-${filterType}`]}
                                                </MenuItem>
                                            ))}
                                        </StandardSelect>
                                    </FormControl>

                                    <FormControl sx={{ p: 0 }}>
                                        <label htmlFor={'order'}>
                                            {translations.fieldFilters!.createFormFieldOrderTitle}
                                        </label>
                                        <TextField
                                            fullWidth
                                            id="order"
                                            size="small"
                                            name="order"
                                            variant="outlined"
                                            value={values.order}
                                            onKeyDown={() => setFieldTouched('order')}
                                            placeholder={translations.fieldFilters!.createFormFieldOrderLabel}
                                            onChange={(event) => {
                                                const value = event.target.value;
                                                if (/^\d*$/.test(value)) {
                                                    setFieldValue('order', value === '' ? '' : Number(value));
                                                }
                                            }}
                                            error={(errors.order && touched.order) || false}
                                            helperText={<ErrorMessage name="order" />}
                                        />
                                    </FormControl>
                                </DoubleFieldContainer>
                            </Box>
                            <Box>
                                {
                                    [fieldFilterClass.replace, fieldFilterClass.expandNumericRanges].includes(values.class)
                                        ? <FormControl>
                                            <label>{translations.fieldFilters!.createFormFieldFilterJSONConfigLabel}</label>
                                            <JsonEditor
                                                jsonString={values.config as string}
                                                handleChange={(newValue: string) => setFieldValue('config', newValue)}
                                            />
                                            <JsonEditorBox>
                                                {errors.config && typeof errors.config === 'string' && (
                                                    <FormHelperText className='Mui-error'>{errors.config}</FormHelperText>
                                                )}
                                            </JsonEditorBox>
                                        </FormControl>
                                        : <EmptyCode>
                                            <label>{translations.fieldFilters!.createFormEmptyFieldFilterLabel}</label>
                                            <Box>
                                                <Icons.CodeOutlined />
                                                <Typography>
                                                    {translations.fieldFilters!.createFormEmptyFieldFilterTitle}
                                                </Typography>
                                                <Typography>
                                                    {translations.fieldFilters!.createFormEmptyFieldFilterSubtitle}
                                                </Typography>
                                            </Box>
                                            <br />
                                        </EmptyCode>
                                }
                            </Box>
                        </Container>
                    </Box>
                    {/* Dialog Action */}
                    <Box data-dialog="action">
                        <Button
                            disabled={isSaving}
                            variant="outlined"
                            onClick={() => {
                                appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
                            }}
                            data-automationtestid='form-discardbutton'
                        >
                            {translations.fieldFilters!.createFormDiscardChangesButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>
                                {formState.formType === 'create'
                                    ? translations.fieldFilters!.createFormSaveFieldFilterButtonLabel
                                    : translations.fieldFilters!.createFormEditFieldFilterButtonLabel}
                            </Box>
                        </SubmitButton>
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default FieldFilterForm;
