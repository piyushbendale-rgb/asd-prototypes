import React from 'react';
import { saveCampaignAction } from '@/store/campaign-editor/action';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { resetUnsavedExperimentAction } from '@/store/campaign-editor/editor-init-action';
import { setExperimentChangeStateAction } from '@/store/campaign-editor/experiment-action';

const DiscardDialog: React.FC<
    {
        open: boolean,
        setOpen: (_open: boolean) => void
    }
> = (
    {
        open,
        setOpen

    }
) => {
        const { experimentLiveState } = useAppSelector((state: RootState) => state.campaignEditorState);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const closeExitDialog = () => setOpen(false);

        const handleAction = async () => {
            setOpen(false);
            if (experimentLiveState === 'DRAFT') {
                appDispatch(setExperimentChangeStateAction('TERMINATE'));
                await appDispatch(saveCampaignAction());
            } else {
                appDispatch(resetUnsavedExperimentAction());
            }
        };

        return (
            <AlertDialog
                loading={false}
                openDialog={open}
                handleClose={closeExitDialog}
                handleAction={handleAction}
                title={translations.campaignEditor!.discardDraftButtonLabel}
                disagreeText={translations.campaignEditor!.exitDialogDisagreeText}
                agreeText={translations.campaignEditor!.discardDraftButtonLabel}
                confirmationText={translations.campaignEditor!.experimentDiscardDraftConfirmationText}
            />
        );
    };

export default DiscardDialog;
