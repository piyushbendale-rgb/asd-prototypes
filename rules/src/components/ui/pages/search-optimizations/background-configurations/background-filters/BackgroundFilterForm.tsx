import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import theme from '@/components/theme';
import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import Switch from '@/components/ui/common/elements/input/Switch';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import { BackgroundFilter, FilterField } from '@/models/BackgroundFilter';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import FormDescriptionBlock from '@/components/ui/common/form-description-block/Index';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import DynamicFieldEntry from '@/components/ui/pages/search-optimizations/background-configurations/background-filters/DynamicFieldEntry';
import { validationSchema } from '@/components/ui/pages/search-optimizations/background-configurations/background-filters/validation-schema';
import { createBackgroundFilterAction, getBackgroundFiltersAction, setFormAction, updateBackgroundFilterAction } from '@/store/background-filter/action';
import { DialogContainerBox, FormControl, NewFieldBox, SwitchBox } from '@/components/ui/pages/search-optimizations/background-configurations/background-filters/styles/FilterForm.style';

type FormData = Omit<BackgroundFilter, 'filterFields'> & { value: [{ field?: number | ''; value?: string }]; };

const BackgroundFilterForm: React.FC<{}> = () => {
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { fields, fieldMapByKeyId } = useFields();
    const backgroundFiltersState = useAppSelector((state: RootState) => state.backgroundFiltersState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const facetedFields = fields.filter((fieldId: number) => fieldMapByKeyId[fieldId].faceted);
    const fieldToEdit: any = backgroundFiltersState.currentBackgroundFilter;
    const [isClicked, setIsClicked] = useState(0); // Allow auto scrolling state

    const handleCloseForm = () => {
        delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
        setIsClicked(0);
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            const filterFields = formData.value.map((item: any) => new FilterField(item.field, [item.value]));
            const backgroundFilter = new BackgroundFilter(formData.term, [...filterFields], formData.removeTermFromSearch);
            if (backgroundFiltersState.formState.formType === 'create') {
                await appDispatch(createBackgroundFilterAction(backgroundFilter));
            } else if (backgroundFiltersState.formState.formType === 'edit') {
                backgroundFilter.id = fieldToEdit?.id ?? 0;
                await appDispatch(updateBackgroundFilterAction(fieldToEdit?.id ?? 0, backgroundFilter));
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getBackgroundFiltersAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    let initialValues: FormData = {
        term: '',
        removeTermFromSearch: false,
        value: [{ field: '', value: '' }],
    };

    if (backgroundFiltersState.formState.formType === 'edit') {
        initialValues = {
            term: fieldToEdit.term,
            removeTermFromSearch: fieldToEdit.removeTermFromSearch,
            value: fieldToEdit.filterFields.map(
                (field: { fieldId: number | ''; fieldValues: string[] }) => ({
                    field: field.fieldId,
                    value: field.fieldValues.join(','),
                })),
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
            DiscardConfirmationOpenDialog={backgroundFiltersState.formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.backgroundConfigurations!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.backgroundConfigurations!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.backgroundConfigurations!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.backgroundConfigurations!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, touched, values, handleChange, setFieldTouched, setFieldValue, setErrors, setTouched }) => (
                <>
                    <DialogContainerBox>
                        {/* Dialog Body */}
                        <Box>
                            <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                            {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                            <FormDescriptionBlock
                                title={translations.backgroundConfigurations!.createFormInfoTitle}
                                subTitle={translations.backgroundConfigurations!.createFormInfoSubTitle}
                                exampleText={translations.backgroundConfigurations!.createFormExampleLabel}
                                content={translations.backgroundConfigurations!.createFormExampleContent}
                            />
                            <Box sx={{ p: '24px 32px 0 32px' }}>
                                <FormControl>
                                    <label htmlFor="term">
                                        {translations.backgroundConfigurations!.createFormTermLabel}
                                    </label>
                                    <TextField
                                        id="term"
                                        name="term"
                                        size="small"
                                        value={values.term}
                                        onChange={handleChange}
                                        onKeyDown={() => setFieldTouched('term')}
                                        placeholder={translations.backgroundConfigurations!.createFormTermPlaceholder}
                                        fullWidth
                                        variant="outlined"
                                        data-automationtestid='form-term-textfield'
                                        error={
                                            (errors.term && touched.term) ||
                                            false
                                        }
                                        helperText={<ErrorMessage name="term" />}
                                    />
                                </FormControl>

                                <SwitchBox>
                                    <FormControl>
                                        <Switch
                                            name="removeTermFromSearch"
                                            checked={values.removeTermFromSearch}
                                            onChange={handleChange}
                                        />
                                        <label>{translations.backgroundConfigurations!.createFormRemoveTermFromSearchLabel}</label>
                                    </FormControl>
                                </SwitchBox>

                                {values.value.map((field, index) => (
                                    <NewFieldBox key={index}>
                                        {index > 0 && (
                                            <Typography>
                                                {translations.backgroundConfigurations!.createFormAndText}
                                            </Typography>
                                        )}
                                        <DynamicFieldEntry
                                            index={index}
                                            field={field}
                                            fields={facetedFields}
                                            handleChange={handleChange}
                                            errors={errors}
                                            touched={touched}
                                            setFieldTouched={setFieldTouched}
                                            setFieldValue={setFieldValue}
                                            values={values}
                                        />
                                        {index > 0 && (
                                            <IconButton
                                                tooltip={translations.backgroundConfigurations!.removeFormFieldTooltipText}
                                                icon='RemoveCircleOutline'
                                                sx={{ color: theme.palette.red.dark2 }}
                                                onClick={() => {
                                                    handleChange({
                                                        target: {
                                                            name: 'value',
                                                            value: values.value.filter(
                                                                (_, i) => i !== index,
                                                            ),
                                                        },
                                                    });
                                                    setTouched({
                                                        ...touched, value: touched?.value?.filter(
                                                            (_, i) => i !== index
                                                        )
                                                    });
                                                    setErrors({
                                                        ...errors, value: (errors?.value as { field: string, value: string }[])?.filter(
                                                            (_, i) => i !== index
                                                        )
                                                    });
                                                }}
                                            />
                                        )}
                                    </NewFieldBox>
                                ))}
                                {/* Ref to scroll bottom */}
                                <ScrollToPosition shouldTrigger={isClicked} />
                            </Box>
                        </Box>
                        {/* Dialog add new field button */}
                        <Box>
                            {values.value.length < 10 && <Button
                                variant="text"
                                color="primary"
                                startIcon={<Icons.Add />}
                                onClick={() => {
                                    handleChange({
                                        target: {
                                            name: 'value',
                                            value: [...values.value, { field: '', value: '' }],
                                        },
                                    });
                                    setIsClicked((prev) => prev + 1);
                                }}
                                data-automationtestid='form-field-add-button'
                            >
                                {translations.backgroundConfigurations!.createFormAddFieldLabel}
                            </Button>}
                        </Box>
                    </DialogContainerBox>
                    {/* Dialog Action */}
                    <Box data-dialog="action">
                        <Button
                            disabled={isSaving}
                            variant="outlined"
                            onClick={() => {
                                appDispatch(setFormAction({ type: backgroundFiltersState.formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
                            }}
                            data-automationtestid='form-discardbutton'
                        >
                            {translations.backgroundConfigurations!.createFormDiscardChangesButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>
                                {backgroundFiltersState.formState.formType === 'create'
                                    ? translations.backgroundConfigurations!.createFormSaveFilterButtonLabel
                                    : translations.backgroundConfigurations!.editFormSaveFilterButtonLabel}
                            </Box>
                        </SubmitButton>
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default BackgroundFilterForm;
