import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { isEmpty } from '@/utils/object';
import { Synonyms } from '@/models/Synonyms';
import Note from '@/components/ui/common/note/Index';
import { SynonymsType } from '@/enums/synonyms-type';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import DialogCard from '@/components/ui/common/dialog-card/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CardSubtitle } from '@/components/ui/common/dialog-card/styles/Index.style';
import { FormBox } from '@/components/ui/pages/search-optimizations/synonyms/styles/Typography.style';
import { validationSchema } from '@/components/ui/pages/search-optimizations/synonyms/synonyms-form-validation-schema';
import { FormControl, FormSwitch } from '@/components/ui/pages/search-optimizations/synonyms/styles/SynonymsForm.style';
import { createSynonymsAction, getSynonymsAction, setAnalyticsLinkQueryAction, setFormAction, updateSynonymsAction } from '@/store/synonyms/action';

type FormData = Omit<
    Synonyms,
    'terms' |
    'alternateTerms' |
    'type' |
    'enabled'>
    & {
        terms: string,
        alternateTerms: string
    };

const SynonymsForm: React.FC<
    {
        type: string
    }
> = (
    {
        type
    }
) => {
        const [isSaving, setIsSaving] = useState(false);
        const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
        const { formState, currentsynonym, analyticsLinkQuery } = useAppSelector((state: RootState) => state.synonymsState);
        const [isEditFormType, setIsEditFormType] = useState<string>(currentsynonym?.type ?? type);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();

        const handleClose = () => {
            delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
            appDispatch(setAnalyticsLinkQueryAction(null));
        };

        const handleSubmit = async (formData: FormData) => {
            try {
                setIsSaving(true);
                setDialogErrors([]);
                const terms = formData?.terms?.split(','),
                    alternateTerms = isEditFormType === SynonymsType.GROUPED ? [] : formData.alternateTerms?.split(',');

                if (formState.formType === 'create') {
                    await appDispatch(createSynonymsAction({ terms, type: isEditFormType, alternateTerms, enabled: true, }));
                } else if (formState.formType === 'edit') {
                    currentsynonym &&
                        await appDispatch(updateSynonymsAction(currentsynonym?.id ?? 0, { ...currentsynonym, type: isEditFormType, terms, alternateTerms }));
                }

                handleClose();
            } catch (error) {
                const { errorStringSet } = error as ProcessedError;
                appDispatch(getSynonymsAction());
                setDialogErrors(errorStringSet);
            } finally {
                setIsSaving(false);
            }
        };

        let initialValues: FormData = {
            terms: analyticsLinkQuery ?? '',
            alternateTerms: ''
        };

        if (formState.formType === 'edit') {
            initialValues = {
                terms: currentsynonym?.terms?.join(',') ?? '',
                alternateTerms: currentsynonym?.alternateTerms?.join(',') ?? '',
            };
        }

        return (
            <DialogForm
                initialValues={initialValues}
                validationSchema={() => validationSchema(translations, isEditFormType === SynonymsType.GROUPED)}
                onSubmit={handleSubmit}
                formEdited={(isChangeTracked) => {
                    setDialogErrors([]);
                    appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
                }}
                DiscardConfirmationOpenDialog={formState.openDiscardDialog}
                DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
                DiscardConfirmationConfirmAction={handleClose}
                DiscardConfirmationText={translations.synonyms!.discardChangesDialogConfirmationText}
                DiscardConfirmationTitle={translations.synonyms!.discardChangesDialogTitle}
                DiscardConfirmationAgreeText={translations.synonyms!.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.synonyms!.discardChangesDialogDisagreeButtonText}
            >
                {({ errors, values, touched, handleChange, setFieldTouched, setFieldValue }) => (
                    <>
                        {/* Dialog Body */}
                        <Box data-dialog="body">
                            <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                            {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                            <Note>
                                <Typography>
                                    {translations.synonyms!.createFromTip}
                                </Typography>
                            </Note>
                            <FormSwitch>
                                <Typography>
                                    {translations.synonyms!.EditFormSwitchLabel}
                                </Typography>
                                <Box>
                                    <DialogCard
                                        sx={{ width: '398px' }}
                                        isSelected={isEditFormType === SynonymsType.GROUPED}
                                        onClick={() => {
                                            if (!isEmpty(errors)) return;
                                            if (isEditFormType === SynonymsType.GROUPED) return;
                                            setIsEditFormType(SynonymsType.GROUPED);
                                            const { terms, alternateTerms } = values;
                                            if (formState.formType === 'edit' || (terms && alternateTerms)) {
                                                setFieldValue('terms', `${terms},${alternateTerms}`);
                                            }
                                        }}
                                        data-automationtestid='form-card'
                                        header={{
                                            title: translations.synonyms!.groupSynonymsCreateFormInfoTitle
                                        }}
                                    >
                                        <CardSubtitle>
                                            {translations.synonyms!.createFormExampleLabel}
                                            {translations.synonyms!.groupSynonymsEditFormExampleContent}
                                        </CardSubtitle>
                                    </DialogCard>
                                    {isEditFormType === SynonymsType.GROUPED ? <Icons.SwitchRight /> : <Icons.SwitchLeft />}
                                    <DialogCard
                                        sx={{ width: '398px' }}
                                        isSelected={isEditFormType === SynonymsType.ONEWAY}
                                        onClick={() => {
                                            if (!isEmpty(errors)) return;
                                            if (isEditFormType === SynonymsType.ONEWAY) return;
                                            setIsEditFormType(SynonymsType.ONEWAY);
                                            const termsArray = values.terms.split(',');
                                            const [mainTerm, ...restTerms] = termsArray;
                                            if (formState.formType === 'edit' || values.terms !== '') {
                                                setFieldValue('terms', mainTerm);
                                                setFieldValue('alternateTerms', restTerms.join(','));
                                            }
                                        }}
                                        data-automationtestid='form-card'
                                        header={{
                                            title: translations.synonyms!.oneWaySynonymsCreateFormInfoTitle
                                        }}
                                    >
                                        <CardSubtitle>
                                            {translations.synonyms!.createFormExampleLabel}
                                            {translations.synonyms!.oneWaySynonymsEditFormExampleContent}
                                        </CardSubtitle>
                                    </DialogCard>
                                </Box>
                            </FormSwitch>

                            <FormBox>
                                <FormControl>
                                    <label htmlFor="terms">
                                        {isEditFormType === SynonymsType.GROUPED
                                            ? translations.synonyms!.groupedSynonymsCreateFormKeywordLabel
                                            : translations.synonyms!.oneWaySynonymsCreateFormOneSearchingforLabel}
                                    </label>
                                    <TextField
                                        id="terms"
                                        name="terms"
                                        value={values.terms}
                                        onChange={handleChange}
                                        onKeyDown={() => setFieldTouched('terms')}
                                        placeholder={isEditFormType === SynonymsType.GROUPED
                                            ? translations.synonyms!.createFormPlaceholder
                                            : translations.synonyms!.oneWaySynonymsCreateFormPlaceholder}
                                        fullWidth
                                        variant="outlined"
                                        data-automationtestid='form-terms-textfield'
                                        multiline
                                        rows={6}
                                        error={(errors.terms && touched.terms) || false}
                                        helperText={<ErrorMessage name="terms" />}
                                    />
                                </FormControl>
                                {isEditFormType !== SynonymsType.GROUPED && <>
                                    <Icons.ArrowForward sx={{ width: 16, height: 16, m: '0 16px' }} color='action' />
                                    <FormControl>
                                        <label htmlFor="alternateTerms">
                                            {translations.synonyms!.oneWaySynonymsCreateFormOneAlsoReturnsLabel}
                                        </label>
                                        <TextField
                                            id="alternateTerms"
                                            name="alternateTerms"
                                            value={values.alternateTerms}
                                            onChange={handleChange}
                                            onKeyDown={() => setFieldTouched('alternateTerms')}
                                            placeholder={translations.synonyms!.oneWaySynonymsCreateFormPlaceholderReturn}
                                            fullWidth
                                            variant="outlined"
                                            data-automationtestid='form-alternateTerms-textfield'
                                            multiline
                                            rows={6}
                                            error={
                                                (errors.alternateTerms && touched.alternateTerms) ||
                                                false
                                            }
                                            helperText={<ErrorMessage name="alternateTerms" />}
                                        />
                                    </FormControl>
                                </>}
                            </FormBox>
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
                                {translations.synonyms!.createFormDiscardFilterButtonLabel}
                            </Button>
                            <SubmitButton
                                isSaving={isSaving}
                                data-automationtestid='form-savebutton'
                            >
                                <Box>
                                    {formState.formType === 'edit'
                                        ? isEditFormType === SynonymsType.GROUPED
                                            ? translations.synonyms!.groupSynonymsCreateFormEditTitle
                                            : translations.synonyms!.oneWaySynonymsCreateFormEditButtonLabel
                                        : isEditFormType === SynonymsType.GROUPED
                                            ? translations.synonyms!.groupedSynonymsCreateFormButtonLabel
                                            : translations.synonyms!.oneWaySynonymsCreateFormOneButtonLabel}
                                </Box>
                            </SubmitButton>
                        </Box>
                    </>
                )
                }
            </DialogForm >
        );
    };

export default SynonymsForm;
