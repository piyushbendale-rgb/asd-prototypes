import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { CampaignFolder } from '@/models/CampaignFolder';
import Box from '@/components/ui/common/elements/layout/Box';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { validationSchema } from '@/components/ui/pages/visual-merchandising/campaigns/campaign-folders/validation-schema';
import { FormControl } from '@/components/ui/pages/visual-merchandising/campaigns/campaign-folders/styles/FolderForm.style';
import { createCampaignFolderAction, getCampaignFoldersAction, setFormAction, updateCampaignFolderAction } from '@/store/campaign-folders/action';

type FormData = Omit<CampaignFolder, 'type' | 'name'> & { title: string };

const FolderForm: React.FC<{}> = () => {
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const campaignFoldersState = useAppSelector((state: RootState) => state.campaignFoldersState);
    const appDispatch = useAppDispatch();

    const { translations } = useTranslation();

    const handleClose = () => appDispatch(setFormAction({ type: 'CLOSE_FORM' }));

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            const name = formData.title;
            if (campaignFoldersState.formState.formType === 'create') {
                await appDispatch(createCampaignFolderAction({
                    name,
                    campaignIds: []
                }));
            } else if (campaignFoldersState.formState.formType === 'edit') {
                campaignFoldersState.currentCampaignFolder
                    && await appDispatch(
                        updateCampaignFolderAction(
                            campaignFoldersState.currentCampaignFolder?.id ?? 0, { ...campaignFoldersState.currentCampaignFolder, name }
                        )
                    );
            }
            handleClose();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getCampaignFoldersAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    let initialValues: FormData = {
        title: '',
        campaignIds: []
    };

    if (campaignFoldersState.formState.formType === 'edit') {
        initialValues = {
            title: campaignFoldersState.currentCampaignFolder?.name ?? '',
            campaignIds: campaignFoldersState.currentCampaignFolder?.campaignIds ?? []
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
            DiscardConfirmationOpenDialog={campaignFoldersState.formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleClose}
            DiscardConfirmationText={translations.campaign!.discardFolderChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.campaign!.discardFolderChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.campaign!.discardFolderChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.campaign!.discardFolderChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, handleChange, setFieldTouched }) => {
                return (
                    <>
                        <Box data-dialog="body">
                            {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                            <Box sx={{ p: '24px 32px 0px' }}>
                                <FormControl>
                                    <label htmlFor="title">
                                        {translations.campaign!.createFolderFormNameLabel}
                                    </label>
                                    <TextField
                                        id="title"
                                        name="title"
                                        size="small"
                                        value={values.title}
                                        onChange={handleChange}
                                        onKeyDown={() => setFieldTouched('title')}
                                        placeholder={translations.campaign!.createFolderFormNamePlaceholder}
                                        autoFocus={true}
                                        fullWidth
                                        variant="outlined"
                                        error={
                                            (errors.title && touched.title) ||
                                            false
                                        }
                                        helperText={<ErrorMessage name="title" />}
                                        data-automationtestid='campaignFolder-form-name-name'
                                    />
                                </FormControl>
                            </Box>
                        </Box>
                        {/* Dialog Action */}
                        <Box data-dialog="action">
                            <Button
                                disabled={isSaving}
                                variant="outlined"
                                onClick={() => appDispatch(setFormAction({ type: campaignFoldersState.formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }))}
                                data-automationtestid='form-discardbutton'
                            >
                                {translations.campaign!.createFodlerFormDiscardChangesButtonLabel}
                            </Button>
                            <SubmitButton
                                isSaving={isSaving}
                                data-automationtestid='form-savebutton'
                            >
                                <Box>
                                    {campaignFoldersState.formState.formType === 'create'
                                        ? translations.campaign!.createFolderFormSaveMerchandisingButtonLabel
                                        : translations.campaign!.createFolderFormEditMerchandisingButtonLabel}
                                </Box>
                            </SubmitButton>
                        </Box>
                    </>
                );
            }}
        </DialogForm>
    );
};

export default FolderForm;
