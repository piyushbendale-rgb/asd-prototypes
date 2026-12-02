import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import Note from '@/components/ui/common/note/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import { AutoCompleteBlockList } from '@/models/AutoCompleteBlockList';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import FormDescriptionBlock from '@/components/ui/common/form-description-block/Index';
import { validationSchema } from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-blocklist/validation-schema';
import { FormControl } from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-blocklist/styles/AutoCompleteBlockListForm.style';
import { createAutoCompleteBlockListAction, updateAutoCompleteBlockListAction, setFormAction, getAutoCompleteBlockListAction } from '@/store/auto-complete-blocklist/action';

type FormData = Omit<AutoCompleteBlockList, 'enabled' | 'id'>;

const AutoCompleteBlockListForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const [isSaving, setIsSaving] = useState(false);
    const { formState, currentAutoCompleteBlockList } = useAppSelector(
        (state: RootState) => state.autoCompleteBlockListState
    );
    const { autoCompleteCurations } = useAppSelector(
        (state: RootState) => state.autoCompleteCurationsState
    );
    const handleCloseForm = () => {
        delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            const query = formData.query.trim().replace(/\s+/g, ' ');
            if (formState.formType === 'create') {
                await appDispatch(createAutoCompleteBlockListAction({ query, enabled: true }));
            } else if (formState.formType === 'edit') {
                currentAutoCompleteBlockList &&
                    await appDispatch(
                        updateAutoCompleteBlockListAction(
                            currentAutoCompleteBlockList?.id ?? 0, { ...currentAutoCompleteBlockList, query }
                        )
                    );
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getAutoCompleteBlockListAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    let initialValues: FormData = {
        query: '',
    };

    if (formState.formType === 'edit') {
        initialValues = {
            query: currentAutoCompleteBlockList?.query ?? '',
        };
    }

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations, autoCompleteCurations )}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.autoComplete!.discardExcludeTermChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.autoComplete!.discardExcludeTermChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.autoComplete!.discardExcludeTermChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.autoComplete!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, handleChange, setFieldTouched }) => (
                <>
                    {/* Dialog Action */}
                    <Box data-dialog="body">
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                        <Note>
                            <Typography>
                                {translations.autoComplete!.createFormTip}
                            </Typography>
                        </Note>
                        <FormDescriptionBlock
                            subTitle={translations.autoComplete!.createAutoCompleteBlockListFormInfoSubTitle}
                        />
                        <Box>
                            <FormControl>
                                <label htmlFor="query">
                                    {translations.autoComplete!.createFormQueryLabel}
                                </label>
                                <TextField
                                    id='query'
                                    name='query'
                                    size='small'
                                    value={values.query}
                                    onChange={handleChange}
                                    onKeyDown={() => setFieldTouched('query')}
                                    placeholder={translations.autoComplete!.createFormQueryPlaceholder}
                                    fullWidth
                                    variant='outlined'
                                    error={
                                        (errors.query && touched.query) ||
                                        false
                                    }
                                    helperText={<ErrorMessage name='query' />}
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
                                appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
                            }}
                        >
                            {translations.autoComplete!.createFormDiscardChangesButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                        >
                            <Box>
                                {formState.formType === 'create'
                                    ? translations.autoComplete!.createFormSaveExcludeTermsButtonLabel
                                    : translations.autoComplete!.createFormEditExcludeTermsButtonLabel}
                            </Box>
                        </SubmitButton>
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default AutoCompleteBlockListForm;
