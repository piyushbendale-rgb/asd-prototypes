import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { CampaignFolder } from '@/models/CampaignFolder';
import { setMoveFormAction } from '@/store/campaigns/action';
import Box from '@/components/ui/common/elements/layout/Box';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import { CampaignFolderType } from '@/enums/campaigns-folder-type';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { FormWrapper } from '@/components/ui/pages/visual-merchandising/campaigns/styles/MoveForm.style';
import { validationSchema } from '@/components/ui/pages/visual-merchandising/campaigns/validation-schema';
import { FormControl } from '@/components/ui/pages/visual-merchandising/campaigns/campaign-folders/styles/FolderForm.style';
import { getCampaignFoldersAction, moveCampaignFolderAction, bulkMoveCampaignsFoldersAction } from '@/store/campaign-folders/action';

type FormData = Omit<CampaignFolder, 'type'>;

const MoveForm: React.FC<{}> = () => {
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { selectedCampaigns, moveFormState } = useAppSelector((state: RootState) => state.campaignsState);
    const { campaignFolders, currentCampaignFolder } = useAppSelector((state: RootState) => state.campaignFoldersState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    const handleClose = () => appDispatch(setMoveFormAction({ type: 'CLOSE_MOVE_FORM' }));

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            let { id: targetFolderId = 0, campaignIds: existingCampaignIdsInTargetedFolder = [], name: targetFolderName } = formData;
            let movingToUncategorized = false;


            if (!currentCampaignFolder) {
                await appDispatch(bulkMoveCampaignsFoldersAction(targetFolderId));
            }
            else {
                if (targetFolderId === -1) {
                    const { campaignIds, name, id } = currentCampaignFolder! || {};
                    existingCampaignIdsInTargetedFolder = campaignIds.filter(id => !selectedCampaigns.includes(id)) || [];
                    targetFolderId = id ?? 0;
                    targetFolderName = name;
                    movingToUncategorized = true;
                } else {
                    existingCampaignIdsInTargetedFolder = [...existingCampaignIdsInTargetedFolder, ...selectedCampaigns];
                }

                await appDispatch(moveCampaignFolderAction(
                    targetFolderId,
                    {
                        name: targetFolderName,
                        campaignIds: existingCampaignIdsInTargetedFolder
                    },
                    movingToUncategorized
                ));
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

    const initialValues: FormData = {
        id: 0,
        name: '',
        campaignIds: [],
    };

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setMoveFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={moveFormState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setMoveFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleClose}
            DiscardConfirmationText={translations.campaign!.discardMoveChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.campaign!.discardMoveChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.campaign!.discardMoveChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.campaign!.discardMoveChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, setFieldTouched, setFieldValue }) => {
                const formValues = values.name !== '' ? {
                    label: values.name,
                    id: values.id ?? 0,
                    campaignIds: values.campaignIds,
                } : null;
                return (
                    <>
                        <Box data-dialog='body'>
                            {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                            <FormWrapper>
                                <FormControl>
                                    <label htmlFor="name">
                                        {translations.campaign!.moveToFolderFormNameLabel}
                                    </label>
                                    <Autocomplete
                                        size="small"
                                        options={
                                            Array.from(campaignFolders?.values() ?? [])
                                                .filter((folder) => (folder.id !== currentCampaignFolder?.id))
                                                .map((folder) => ({ label: folder.name, id: folder.id ?? 0, campaignIds: folder.campaignIds }))
                                        }
                                        value={formValues}
                                        onChange={async (_, value) => {
                                            const fieldValue = value as { id: number; label: string; campaignIds: number[], type: CampaignFolderType };
                                            if (fieldValue) {
                                                await Promise.all([
                                                    setFieldValue('name', fieldValue.label || ''),
                                                    setFieldValue('id', fieldValue.id || 0),
                                                    setFieldValue('campaignIds', fieldValue.campaignIds || []),
                                                ]);
                                                ['name', 'id', 'campaignIds'].forEach(field => setFieldTouched(field, false));
                                            } else {
                                                await Promise.all([
                                                    setFieldValue('name', ''),
                                                    setFieldValue('id', 0),
                                                    setFieldValue('campaignIds', []),
                                                ]);
                                                ['name', 'id', 'campaignIds'].forEach(field => setFieldTouched(field, true));
                                            }
                                        }}
                                        isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                fullWidth
                                                name="name"
                                                variant="outlined"
                                                value={values.name}
                                                error={touched.name && Boolean(errors?.name ?? false)}
                                                placeholder={translations.campaign!.moveToFolderFormNamePlaceholder}
                                                helperText={<ErrorMessage name={'name'} />}
                                            />
                                        )}
                                    />
                                </FormControl>
                            </FormWrapper>
                        </Box>
                        {/* Dialog Action */}
                        <Box data-dialog='action'>
                            <Button
                                disabled={isSaving}
                                variant='outlined'
                                onClick={() => appDispatch(setMoveFormAction({
                                    type: moveFormState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_MOVE_FORM'
                                }))}
                                data-automationtestid='form-discardbutton'
                            >
                                {translations.campaign!.moveToFodlerFormDiscardChangesButtonLabel}
                            </Button>
                            <SubmitButton
                                isSaving={isSaving}
                                data-automationtestid='form-savebutton'
                            >
                                <Box>
                                    {translations.campaign!.moveToFolderFormSaveMerchandisingButtonLabel}
                                </Box>
                            </SubmitButton>
                        </Box>
                    </>
                );
            }}
        </DialogForm >
    );
};

export default MoveForm;
