import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import Note from '@/components/ui/common/note/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { SpellCorrectionBlocklist } from '@/models/SpellCorrectionBlocklist';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import FormDescriptionBlock from '@/components/ui/common/form-description-block/Index';
import { validationSchema } from '@/components/ui/pages/search-optimizations/spell-correction-blocklist/validation-schema';
import { FormControl } from '@/components/ui/pages/search-optimizations/spell-correction-blocklist/styles/SpellCorrectionBlocklistForm.style';
import { updateSpellCorrectionBlocklistAction, createSpellCorrectionBlocklistAction, setFormAction } from '@/store/spell-correction-blocklist/action';

type FormData = Omit<SpellCorrectionBlocklist, 'enabled'>;

const SpellCorrectionBlocklistForm: React.FC<{}> = () => {
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { formState, currentSpellCorrectionBlocklist } = useAppSelector((state: RootState) => state.spellCorrectionBlocklistState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const handleCloseForm = () => {
        delay(() => appDispatch(setFormAction({ type: 'CLOSE_FORM' })), 500);
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            const term = formData.term.trim().replace(/\s+/g, ' ');
            if (formState.formType === 'create') {
                await appDispatch(createSpellCorrectionBlocklistAction({ term, enabled: true }));
            } else if (formState.formType === 'edit') {
                currentSpellCorrectionBlocklist &&
                    await appDispatch(updateSpellCorrectionBlocklistAction(currentSpellCorrectionBlocklist?.id ?? 0, { ...currentSpellCorrectionBlocklist, term }));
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
        term: '',
    };

    if (formState.formType === 'edit') {
        initialValues = {
            term: currentSpellCorrectionBlocklist?.term ?? ''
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
            DiscardConfirmationText={translations.spellCorrectionBlocklist!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.spellCorrectionBlocklist!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.spellCorrectionBlocklist!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.spellCorrectionBlocklist!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, handleChange, setFieldTouched }) => (
                <>
                    {/* Dialog Body */}
                    <Box data-dialog="body">
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                        <Note>
                            <Typography>
                                {translations.spellCorrectionBlocklist!.createFormTip}
                            </Typography>
                        </Note>
                        <FormDescriptionBlock
                            title={translations.spellCorrectionBlocklist!.createFormInfoTitle}
                            subTitle={translations.spellCorrectionBlocklist!.createFormInfoSubTitle}
                            exampleText={translations.spellCorrectionBlocklist!.createFormExampleLabel}
                            content={translations.spellCorrectionBlocklist!.createFormExampleContent}
                        />
                        <Box>
                            <FormControl>
                                <label htmlFor="term">
                                    {translations.spellCorrectionBlocklist!.createFormOriginalKeywordLabel}
                                </label>
                                <TextField
                                    id="term"
                                    name="term"
                                    size="small"
                                    value={values.term}
                                    onChange={handleChange}
                                    onKeyDown={() => setFieldTouched('term')}
                                    placeholder={translations.spellCorrectionBlocklist!.createFormPlaceholder}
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
                            {translations.spellCorrectionBlocklist!.createFormDiscardFilterButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={isSaving}
                            data-automationtestid='form-savebutton'
                        >
                            <Box>
                                {formState.formType === 'create'
                                    ? translations.spellCorrectionBlocklist!.createFormCreateSpellCorrectionBlocklistButtonLabel
                                    : translations.spellCorrectionBlocklist!.createFormEditSpellCorrectionBlocklistButtonLabel}
                            </Box>
                        </SubmitButton>
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default SpellCorrectionBlocklistForm;
