import React, { useReducer } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { batchDeleteCampaignAction } from '@/store/campaigns/action';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { BlockedDialog, Container } from '@/components/ui/pages/visual-merchandising/campaigns//styles/BulkCampaignDelete.style';

type DeleteDialogState = {
    openDialog: boolean;
    loading: boolean;
    openBlockedDialog: boolean
};

type Action =
    { type: 'SET_DELETE_INPROCESS_LOADING'; payload: boolean }
    | { type: 'SET_OPEN_DELETE_DIALOG' }
    | { type: 'SET_OPEN_BLOCKED_DIALOG' }
    | { type: 'RESET' };

const initialState: DeleteDialogState = {
    openDialog: false,
    loading: false,
    openBlockedDialog: false,
};

function reducer(state: DeleteDialogState, action: Action): DeleteDialogState {
    switch (action.type) {
        case 'SET_OPEN_DELETE_DIALOG':
            return { ...state, openDialog: true };
        case 'SET_OPEN_BLOCKED_DIALOG':
            return { ...state, openBlockedDialog: true };
        case 'SET_DELETE_INPROCESS_LOADING':
            return { ...state, loading: action.payload };
        default: //RESET state
            return initialState;
    }
}

const BulkCampaignDelete: React.FC<
    {
        isMoveDisabled?: boolean;
    }
> = (
    {
        isMoveDisabled
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const [state, dispatch] = useReducer(reducer, initialState);
        const { selectedCampaigns } = useAppSelector((state: RootState) => state.campaignsState);
        const activeExperimentByCampaignId = useAppSelector((state: RootState) => state.experimentsState.activeExperimentByCampaignId);

        const handleDelete = () => {
            const isExperimentCampaignExist = selectedCampaigns.find((id) => activeExperimentByCampaignId[id]);
            dispatch({
                type: isExperimentCampaignExist ?
                    'SET_OPEN_BLOCKED_DIALOG' :
                    'SET_OPEN_DELETE_DIALOG'
            });
        };
        const handleClose = () => dispatch({ type: 'RESET' }); //Default state

        const handleDeleteField = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(batchDeleteCampaignAction(selectedCampaigns));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        return (
            <>
                <Button
                    variant="outlined"
                    disabled={isMoveDisabled}
                    data-automationtestid='deletebutton'
                    onClick={handleDelete}
                >
                    {translations.campaign!.deleteMerchandisingButtonLabel}
                </Button>

                <DeleteDialog
                    loading={state.loading}
                    openDialog={state.openDialog}
                    handleClose={handleClose}
                    handleAction={handleDeleteField}
                    title={translations.campaign!.deleteDialogTitle}
                    disagreeText={translations.campaign!.deleteDialogActionButtonCancelLabel}
                    agreeText={translations.campaign!.deleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.campaign!.deleteDialogContentConfirmationText}
                />

                <BlockedDialog
                    open={state.openBlockedDialog}
                    onClose={handleClose}
                    title={translations.campaign!.confirmBulkDeleteForeverModelTitle}>
                    <Container>
                        {translations.campaign!.confirmBulkDeleteForeverModelText}
                    </Container>
                    <Box data-dialog="action">
                        <Button
                            variant="outlined"
                            onClick={handleClose}
                            data-automationtestid='form-discardbutton'
                        >
                            {translations.campaign!.confirmBulkDeleteForeverModelCloseText}
                        </Button>
                    </Box>
                </BlockedDialog>
            </>
        );
    };

export default BulkCampaignDelete;
