import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { ExactMatch } from '@/models/ExactMatch';
import Note from '@/components/ui/common/note/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import FormDescriptionBlock from '@/components/ui/common/form-description-block/Index';
import { validationSchema } from '@/components/ui/pages/search-optimizations/exact-match/validation-schema';
import { FormControl } from '@/components/ui/pages/search-optimizations/exact-match/styles/ExactMatchForm.style';
import { createExactMatchAction, updateExactMatchAction, setFormAction, getExactMatchesAction } from '@/store/exact-match/action';

type FormData = Omit<ExactMatch, 'enabled' | 'id'>;

const ExactMatchForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { formState, currentExactMatch } = useAppSelector(
        (state: RootState) => state.exactMatchesState
    );
    const handleCloseForm = () => {
        delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            const term = formData.term.trim().replace(/\s+/g, ' ');
            if (formState.formType === 'create') {
                await appDispatch(createExactMatchAction({ term, enabled: true }));
            } else if (formState.formType === 'edit') {
                currentExactMatch &&
                    await appDispatch(
                        updateExactMatchAction(
                            currentExactMatch?.id ?? 0, { ...currentExactMatch, term }
                        )
                    );
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getExactMatchesAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    let initialValues: FormData = {
        term: '',
    };

    if (formState.formType === 'edit') {
        initialValues = {
            term: currentExactMatch?.term ?? '',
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
            DiscardConfirmationText={translations.exactMatch!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.exactMatch!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.exactMatch!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.exactMatch!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, handleChange, setFieldTouched }) => (
                <>
                    {/* Dialog Action */}
                    <Box data-dialog="body">
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                        <Note>
                            <Typography>
                                {translations.exactMatch!.createFormTip}
                            </Typography>
                        </Note>
                        <FormDescriptionBlock
                            title={translations.exactMatch!.createFormInfoTitle}
                            subTitle={translations.exactMatch!.createFormInfoSubTitle}
                            exampleText={translations.exactMatch!.createFormExampleLabel}
                            content={translations.exactMatch!.createFormExampleContent}
                        />
                        <Box>
                            <FormControl>
                                <label htmlFor="term">
                                    {translations.exactMatch!.createFormQueryLabel}
                                </label>
                                <TextField
                                    id="term"
                                    name="term"
                                    size="small"
                                    value={values.term}
                                    onChange={handleChange}
                                    onKeyDown={() => setFieldTouched('term')}
                                    placeholder={translations.exactMatch!.createFormQueryPlaceholder}
                                    fullWidth
                                    variant="outlined"
                                    error={
                                        (errors.term && touched.term) ||
                                        false
                                    }
                                    helperText={<ErrorMessage name="term" />}
                                    data-automationtestid='exactMatch-form-term-textfield'
                                />
                            </FormControl>
                        </Box>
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
                            {translations.exactMatch!.createFormDiscardChangesButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>
                                {formState.formType === 'create'
                                    ? translations.exactMatch!.createFormSaveExactMatchButtonLabel
                                    : translations.exactMatch!.createFormEditExactMatchButtonLabel}
                            </Box>
                        </SubmitButton>
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default ExactMatchForm;
