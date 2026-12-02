import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { Redirects } from '@/models/Redirects';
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
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import FormDescriptionBlock from '@/components/ui/common/form-description-block/Index';
import { validationSchema } from '@/components/ui/pages/search-optimizations/redirects/validation-schema';
import { FormControl } from '@/components/ui/pages/search-optimizations/redirects/styles/RedirectsForm.style';
import { createRedirectsAction, setAnalyticsLinkQueryAction, setCurrentRedirectsAction, setExistingtDialogAction, setFormAction, updateRedirectsAction } from '@/store/redirects/action';

type FormData = Omit<Redirects, 'terms'> & { terms: string };

const RedirectsForm: React.FC = () => {
    const { analyticsLinkQuery, ...redirectsState } = useAppSelector((state: RootState) => state.redirectsState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);

    const handleClose = () => {
        delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
        appDispatch(setAnalyticsLinkQueryAction(null));
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            const termsArray = Array.isArray(formData.terms)
                ? formData.terms
                : (formData.terms as string).split(',').map(term => term.trim());

            const redirects = new Redirects(termsArray, formData.url);
            const existingRedirect = redirectsState.redirects.find((item: { url: string; }) => item.url === formData.url);
            const redirectExists = redirectsState.formState.formType === 'create' && !!existingRedirect;

            if (redirectExists) {
                handleClose();
                const updatedRedirects = { ...existingRedirect, terms: [...existingRedirect.terms, ...termsArray] };
                appDispatch(setCurrentRedirectsAction(updatedRedirects));
                appDispatch(setExistingtDialogAction({ type: 'OPEN_DIALOG' }));
                return;
            }
            setIsSaving(true);
            setDialogErrors([]);

            if (redirectsState.formState.formType === 'create') {
                await appDispatch(createRedirectsAction(redirects));
            } else if (redirectsState.formState.formType === 'edit') {
                const encodedId = encodeURIComponent(redirectsState.currentRedirects?.id ?? 0);
                await appDispatch(updateRedirectsAction(encodedId, redirects));
            }
            handleClose();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    let initialValues: FormData = {
        terms: analyticsLinkQuery ?? '',
        url: '',
    };

    if (redirectsState.formState.formType === 'edit') {
        initialValues = {
            terms: redirectsState.currentRedirects?.terms.toString() ?? '',
            url: redirectsState.currentRedirects?.url ?? '',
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
            DiscardConfirmationOpenDialog={redirectsState.formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleClose}
            DiscardConfirmationText={translations.redirects!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.redirects!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.redirects!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.redirects!.discardChangesDialogDisagreeButtonText}>
            {({ errors, values, touched, handleChange, setFieldTouched }) => (
                <>
                    {/* Dialog Body */}
                    <Box data-dialog="body">
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                        <Note>
                            <Typography>
                                {translations.redirects!.createFormTip}
                            </Typography>
                        </Note>
                        <FormDescriptionBlock
                            title={translations.redirects!.createFormInfoTitle}
                            subTitle={translations.redirects!.createFormInfoSubTitle}
                            exampleText={translations.redirects!.createFormExampleLabel}
                            content={translations.redirects!.createFormExampleContent}
                        />
                        <Box sx={{ p: '20px 32px' }}>
                            <FormControl>
                                <label htmlFor='terms'>
                                    {translations.redirects!.createFormOriginalKeywordLabel}
                                </label>
                                <TextField
                                    id='terms'
                                    name='terms'
                                    size='small'
                                    value={values.terms}
                                    onChange={handleChange}
                                    onKeyDown={() => setFieldTouched('terms')}
                                    placeholder={translations.redirects!.createFormOriginalPlaceholder}
                                    fullWidth
                                    variant='outlined'
                                    data-automationtestid='form-terms-textfield'
                                    error={
                                        (errors.terms && touched.terms) ||
                                        false
                                    }
                                    helperText={<ErrorMessage name='terms' />}
                                />
                            </FormControl>
                            <FormControl>
                                <label htmlFor='url'>
                                    {translations.redirects!.createFormKeywordLabel}
                                </label>
                                <TextField
                                    id='url'
                                    name='url'
                                    size='small'
                                    value={values.url}
                                    onChange={handleChange}
                                    onKeyDown={() => setFieldTouched('url')}
                                    placeholder={translations.redirects!.createFormUrlPlaceholder}
                                    fullWidth
                                    variant='outlined'
                                    data-automationtestid='form-url-textfield'
                                    error={
                                        (errors.url && touched.url) ||
                                        false
                                    }
                                    helperText={<ErrorMessage name='url' />}
                                />
                            </FormControl>
                        </Box>
                    </Box>
                    {/* Dialog Action */}
                    <Box data-dialog="action">
                        <Button
                            disabled={isSaving}
                            variant='outlined'
                            onClick={() => {
                                appDispatch(setFormAction({ type: redirectsState.formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
                            }}
                            data-automationtestid='form-discardbutton'
                        >
                            {translations.redirects!.createFormDiscardFilterButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>
                                {redirectsState.formState.formType === 'create'
                                    ? translations.redirects!.createFormButtonLabel
                                    : translations.redirects!.createFormEditButtonLabel}
                            </Box>
                        </SubmitButton>
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default RedirectsForm;
