import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { IgnoreTerms } from '@/models/IgnoreTerms';
import Note from '@/components/ui/common/note/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import FormDescriptionBlock from '@/components/ui/common/form-description-block/Index';
import { updateIgnoreTermAction, createIgnoreTermAction, setFormAction } from '@/store/ignore-terms/action';
import { validationSchema } from '@/components/ui/pages/search-optimizations/ignore-terms/validation-schema';
import { FormControl } from '@/components/ui/pages/search-optimizations/ignore-terms/styles/IgnoreTermsForm.style';

type FormData = Omit<IgnoreTerms, 'terms' | 'enabled'> & { terms: string };

const IgnoreTermsForm: React.FC<{}> = () => {
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { formState, currentIgnoreTerms } = useAppSelector((state: RootState) => state.ignoreTermsState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const handleCloseForm = () => {
        delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            const terms = formData.terms.split(',').map(term => term.trim().replace(/\s+/g, ' '));
            if (formState.formType === 'create') {
                await appDispatch(createIgnoreTermAction({ terms, enabled: true }));
            } else if (formState.formType === 'edit') {
                currentIgnoreTerms &&
                    await appDispatch(updateIgnoreTermAction(currentIgnoreTerms?.id ?? 0, { ...currentIgnoreTerms, terms }));
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    //Converted type of terms by removing array type and adding string type
    let initialValues: FormData = {
        terms: '',
    };

    if (formState.formType === 'edit') {
        initialValues = {
            terms: currentIgnoreTerms?.terms?.join(',') ?? '',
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
            DiscardConfirmationText={translations.ignoreTerms!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.ignoreTerms!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.ignoreTerms!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.ignoreTerms!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, handleChange, setFieldTouched }) => (
                <>
                    {/* Dialog body */}
                    <Box data-dialog="body">
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                        <Note>
                            <Typography>
                                {translations.ignoreTerms!.createFormTip}
                            </Typography>
                        </Note>
                        <FormDescriptionBlock
                            title={translations.ignoreTerms!.createFormInfoTitle}
                            subTitle={translations.ignoreTerms!.createFormInfoSubTitle}
                            exampleText={translations.ignoreTerms!.createFormExampleLabel}
                            content={translations.ignoreTerms!.createFormExampleContent}
                        />
                        <Box>
                            <FormControl>
                                <label htmlFor="terms">
                                    {translations.ignoreTerms!.createFormOriginalKeywordLabel}
                                </label>
                                <TextField
                                    id="terms"
                                    name="terms"
                                    size="small"
                                    value={values.terms}
                                    onChange={handleChange}
                                    onKeyDown={() => setFieldTouched('terms')}
                                    placeholder={translations.ignoreTerms!.createFormKeywordPlaceholder}
                                    fullWidth
                                    variant="outlined"
                                    error={
                                        (errors.terms && touched.terms) ||
                                        false
                                    }
                                    helperText={<ErrorMessage name="terms" />}
                                    data-automationtestid='form-terms-textfield'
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
                            {translations.ignoreTerms!.createFormDiscardFilterButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>
                                {formState.formType === 'create'
                                    ? translations.ignoreTerms!.createFormCreateIgnoreTermsButtonLabel
                                    : translations.ignoreTerms!.createFormEditIgnoreTermsButtonLabel
                                }
                            </Box>
                        </SubmitButton>
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default IgnoreTermsForm;
