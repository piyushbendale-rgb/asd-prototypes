import React, { useState } from 'react';
import { FormControl } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import PageForm from '@/components/ui/common/page-form/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { Container } from '@/components/ui/pages/website-settings/site-information/styles/DevNotes.styles';
import { TabContentBox } from '@/components/ui/pages/website-settings/site-information/styles/WebsiteInfo.style';
import { createDevNoteAction, getDevNoteAction, updateDevNoteAction, setFormAction } from '@/store/dev-notes/action';

type FormData = { note: string };

const DevNotes = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { devNote, formState } = useAppSelector((state: RootState) => state.devNotesState);
    const [isSaving, setIsSaving] = useState(false);

    const initialValues: FormData = {
        note: devNote?.note ?? '',
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            if (devNote === null) {
                await appDispatch(createDevNoteAction(formData));
            } else {
                await appDispatch(updateDevNoteAction(formData));
            }
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            await appDispatch(getDevNoteAction());
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <>
            <TabContentBox>
                <Box>
                    <Typography data-automationtestid='content-title'>
                        {translations.devNote!.devNotesSectionTitle}
                    </Typography>
                    <Typography data-automationtestid='content-subtitle'>
                        {translations.devNote!.devNotesSectionSubTitle}
                    </Typography>
                </Box>
            </TabContentBox>

            <PageForm
                enableReinitialize
                initialValues={initialValues}
                onSubmit={handleSubmit}

                formEdited={(isChangeTracked) => {
                    appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
                }}
                DiscardConfirmationOpenDialog={formState.openDiscardDialog}
                DiscardConfirmationCancelAction={() => {
                    appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                    formState?.discardDialogConfirmationResolver?.(false);
                }}
                DiscardConfirmationConfirmAction={() => {
                    appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                    formState?.discardDialogConfirmationResolver?.(true);
                    appDispatch(setFormAction({ type: 'FORM_RESETED' }));
                }}
                DiscardConfirmationTitle={translations.devNote!.discardChangesDialogTitle}
                DiscardConfirmationText={translations.devNote!.discardChangesDialogConfirmationText}
                DiscardConfirmationAgreeText={translations.devNote!.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.devNote!.discardChangesDialogDisagreeButtonText}
            >
                {({ values, handleChange }) => {
                    return (
                        <>
                            <FormActionSavebar
                                discardButtonLabel={translations.siteInformation!.createFormDiscardChangesButtonLabel}
                                submitButtonLabel={translations.siteInformation!.createFormSaveChangesButtonLabel}
                                message={translations.siteInformation!.createFormActionSnackbarMessage}
                                onDiscard={() => { appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' })); }}
                                isSaving={isSaving}
                                open={formState.edited}
                            />
                            <Container>
                                <FormControl>
                                    <label htmlFor='note'>
                                        {translations.devNote!.devNotesFormLabelText}
                                    </label>
                                    <TextField
                                        fullWidth
                                        multiline
                                        rows={6}
                                        name='note'
                                        variant='outlined'
                                        value={values.note}
                                        placeholder={translations.devNote!.devNotesFormPlaceholderText}
                                        onChange={handleChange}
                                    />
                                </FormControl>
                            </Container>
                        </>
                    );
                }}
            </PageForm>
        </>
    );
};

export default DevNotes;
