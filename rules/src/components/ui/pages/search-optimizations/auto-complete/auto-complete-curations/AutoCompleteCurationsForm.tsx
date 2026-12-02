import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import Note from '@/components/ui/common/note/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import { AutoCompleteCurations } from '@/models/AutoCompleteCurations';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import FormDescriptionBlock from '@/components/ui/common/form-description-block/Index';
import { FormControl } from '@/components/ui/pages/search-optimizations/exact-match/styles/ExactMatchForm.style';
import { validationSchema } from '@/components/ui/pages/search-optimizations/auto-complete/auto-complete-curations/validation-schema';
import { createAutoCompleteCurationsAction, updateAutoCompleteCurationsAction, setFormAction, getAutoCompleteCurationsAction } from '@/store/auto-complete-curations/action';

type FormData = Omit<AutoCompleteCurations, | 'id'>;

const AutoCompleteCurationsForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { formState, currentAutoCompleteCuration, autoCompleteCurations } = useAppSelector(
        (state: RootState) => state.autoCompleteCurationsState
    );
    const { autoCompleteBlockList } = useAppSelector(
        (state: RootState) => state.autoCompleteBlockListState
    );
    const handleCloseForm = () => {
        delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            if (formState.formType === 'create') {
                await appDispatch(createAutoCompleteCurationsAction(formData));
            } else if (formState.formType === 'edit') {
                currentAutoCompleteCuration &&
                    await appDispatch(
                        updateAutoCompleteCurationsAction(
                            currentAutoCompleteCuration?.id ?? 0, formData
                        )
                    );
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getAutoCompleteCurationsAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    const priorityMaxNumber = autoCompleteCurations.length > 0
        ? autoCompleteCurations.reduce((prev, current) => prev.priority > current.priority
            ? prev
            : current).priority + 1
        : 1;

    let initialValues: FormData = {
        query: '',
        enabled: true,
        priority: autoCompleteCurations ? priorityMaxNumber : 1
    };

    if (formState.formType === 'edit') {
        initialValues = {
            query: currentAutoCompleteCuration?.query ?? '',
            enabled: currentAutoCompleteCuration?.enabled ?? false,
            priority: currentAutoCompleteCuration?.priority ?? 0
        };
    }

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations, autoCompleteBlockList)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.autoComplete!.discardCustomPopularSearchChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.autoComplete!.discardCustomPopularSearchChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.autoComplete!.discardCustomPopularSearchChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.autoComplete!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, handleChange, setFieldTouched }) => (
                <>
                    {/* Dialog Action */}
                    <Box data-dialog='body'>
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                        <Note>
                            <Typography>
                                {translations.autoComplete!.createFormTip}
                            </Typography>
                        </Note>
                        <FormDescriptionBlock
                            subTitle={translations.autoComplete!.createAutoCompleteCurationFormInfoSubTitle}
                        />
                        <Box>
                            <FormControl>
                                <label htmlFor='query'>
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
                                    variant="outlined"
                                    error={
                                        (errors.query && touched.query) ||
                                        false
                                    }
                                    helperText={<ErrorMessage name='query' />}
                                    data-automationtestid='exactMatch-form-term-textfield'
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
                            data-automationtestid='form-discardbutton'
                        >
                            {translations.autoComplete!.createFormDiscardChangesButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>
                                {formState.formType === 'create'
                                    ? translations.autoComplete!.createFormSaveCustomPopularSearchesButtonLabel
                                    : translations.autoComplete!.createFormEditCustomPopularSearchesButtonLabel}
                            </Box>
                        </SubmitButton>
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default AutoCompleteCurationsForm;
