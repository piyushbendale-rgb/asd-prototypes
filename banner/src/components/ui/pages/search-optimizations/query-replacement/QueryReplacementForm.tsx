import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { QueryReplacement } from '@/models/QueryReplacement';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import FormDescriptionBlock from '@/components/ui/common/form-description-block/Index';
import { validationSchema } from '@/components/ui/pages/search-optimizations/query-replacement/validation-schema';
import { FormControl } from '@/components/ui/pages/search-optimizations/query-replacement/styles/QueryReplacementForm.style';
import { updateQueryReplacementAction, createQueryReplacementAction, setFormAction } from '@/store/query-replacement/action';

type FormData = Omit<QueryReplacement, 'terms' | 'enabled'> & { terms: string };

const QueryReplacementForm: React.FC<{}> = () => {
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { formState, currentqueryReplacement } = useAppSelector((state: RootState) => state.queryReplacementsState);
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
            const replacement = formData.replacement.trim().replace(/\s+/g, ' ');
            if (formState.formType === 'create') {
                await appDispatch(createQueryReplacementAction({ ...formData, replacement, terms, enabled: true }));
            } else if (formState.formType === 'edit') {
                currentqueryReplacement &&
                    await appDispatch(updateQueryReplacementAction(
                        currentqueryReplacement?.id ?? 0,
                        { ...currentqueryReplacement, ...formData, replacement, terms }));
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    let initialValues: FormData = {
        terms: '',
        replacement: '',
    };

    if (formState.formType === 'edit') {
        initialValues = {
            terms: currentqueryReplacement?.terms?.join(',') ?? '',
            replacement: currentqueryReplacement?.replacement ?? '',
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
            DiscardConfirmationText={translations.queryReplacements!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.queryReplacements!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.queryReplacements!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.queryReplacements!.discardChangesDialogDisagreeButtonText}

        >
            {({ errors, values, touched, handleChange, setFieldTouched }) => (
                <>
                    {/* Dialog Body */}
                    <Box data-dialog="body">
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                        <FormDescriptionBlock
                            title={translations.queryReplacements!.createFormInfoTitle}
                            subTitle={translations.queryReplacements!.createFormInfoSubTitle}
                            exampleText={translations.queryReplacements!.createFormExampleLabel}
                            content={translations.queryReplacements!.createFormExampleContent}
                        />
                        <Box sx={{ p: '24px 32px' }}>
                            <FormControl>
                                <label htmlFor="terms">
                                    {translations.queryReplacements!.createFormOriginalKeywordLabel}
                                </label>
                                <TextField
                                    id="terms"
                                    name="terms"
                                    size="small"
                                    value={values.terms}
                                    onChange={handleChange}
                                    onKeyDown={() => setFieldTouched('terms')}
                                    placeholder={translations.queryReplacements!.createFormOriginalReplacementPlaceholder}
                                    fullWidth
                                    variant="outlined"
                                    data-automationtestid='form-terms-textfield'
                                    error={
                                        (errors.terms && touched.terms) ||
                                        false
                                    }
                                    helperText={<ErrorMessage name="terms" />}
                                />
                            </FormControl>
                            <FormControl>
                                <label htmlFor="replacement">
                                    {translations.queryReplacements!.createFormReplacementKeywordLabel}
                                </label>
                                <TextField
                                    id="replacement"
                                    name="replacement"
                                    size="small"
                                    value={values.replacement}
                                    onChange={handleChange}
                                    onKeyDown={() => setFieldTouched('replacement')}
                                    placeholder={translations.queryReplacements!.createFormReplacementTermPlaceholder}
                                    fullWidth
                                    variant="outlined"
                                    data-automationtestid='form-replacement-textfield'
                                    error={
                                        (errors.replacement && touched.replacement) ||
                                        false
                                    }
                                    helperText={<ErrorMessage name="replacement" />}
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
                            {translations.queryReplacements!.createFormDiscardFilterButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>
                                {formState.formType === 'create'
                                    ? translations.queryReplacements!.createFormCreateQueryReplacementButtonLabel
                                    : translations.queryReplacements!.createFormEditQueryReplacementButtonLabel}
                            </Box>
                        </SubmitButton>
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default QueryReplacementForm;
