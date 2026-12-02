import dayjs from 'dayjs';
import { useRouter } from 'next/router';
import React, { useReducer } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { removeCampaignAction } from '@/store/campaigns/action';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { setCampaignEditorDialogAction } from '@/store/campaign-editor/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { BlockedDialog, Container } from '@/components/ui/pages/visual-merchandising/campaigns/styles/MenuAction.style';

type MenuState = {
    anchorEl: HTMLElement | null;
    openDialog: boolean;
    openBlockedDialog: boolean;
    loading: boolean;
};

type Action =
    | { type: 'SET_ANCHOR_EL'; payload: HTMLElement | null }
    | { type: 'SET_DELETE_INPROCESS_LOADING'; payload: boolean }
    | { type: 'SET_OPEN_DELETE_DIALOG' }
    | { type: 'SET_OPEN_BLOCKED_DIALOG' }
    | { type: 'RESET' };

const initialState: MenuState = {
    anchorEl: null,
    openDialog: false,
    openBlockedDialog: false,
    loading: false,
};

function reducer(state: MenuState, action: Action): MenuState {
    switch (action.type) {
        case 'SET_ANCHOR_EL':
            return { ...state, anchorEl: action.payload };
        case 'SET_OPEN_DELETE_DIALOG':
            return { ...state, anchorEl: null, openDialog: true };
        case 'SET_DELETE_INPROCESS_LOADING':
            return { ...state, loading: action.payload };
        case 'SET_OPEN_BLOCKED_DIALOG':
            return { ...state, anchorEl: null, openBlockedDialog: true };
        default: //RESET state
            return initialState;
    }
}

const MenuAction: React.FC<
    {
        campaignId: number;
    }
> = (
    {
        campaignId
    }
) => {
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, openBlockedDialog, loading } = state;
        const openMenu = Boolean(anchorEl);
        const router = useRouter();

        const { experimentMapById, activeExperimentByCampaignId } = useAppSelector((state: RootState) => state.experimentsState);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();

        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleDelete = () =>
            dispatch({
                type: activeExperimentByCampaignId[campaignId] ?
                    'SET_OPEN_BLOCKED_DIALOG' :
                    'SET_OPEN_DELETE_DIALOG'
            });


        const handleClose = () => dispatch({ type: 'RESET' }); //Default state

        const handleDeleteField = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeCampaignAction(campaignId));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const handleEditAction = async () => {
            handleClose();
            await router.push(
                `/visual-merchandising/campaigns?edit=${campaignId}&tool-menu=campaign`,
                undefined,
                { shallow: true }
            );
            appDispatch(setCampaignEditorDialogAction({ type: 'OPEN_EDITOR_DIALOG' }));
        };

        return (
            <>
                <ActionMenu
                    menuItems={[
                        {
                            key: 'Edit',
                            onClick: handleEditAction,
                            children: translations.campaign!.campaignListMenuActionEditLabel,
                        },
                        {
                            key: 'Delete',
                            onClick: handleDelete,
                            children: translations.campaign!.campaignListMenuActionDeleteLabel,
                        },
                    ]}
                    open={openMenu}
                    anchorEl={anchorEl}
                    onClose={handleClose}
                    onClickActionBtn={handleClick}
                />
                <DeleteDialog
                    loading={loading}
                    openDialog={openDialog}
                    handleClose={handleClose}
                    handleAction={handleDeleteField}
                    title={translations.campaign!.deleteDialogTitle}
                    disagreeText={translations.campaign!.deleteDialogActionButtonCancelLabel}
                    agreeText={translations.campaign!.deleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.campaign!.deleteDialogContentConfirmationText}
                />
                <BlockedDialog
                    open={openBlockedDialog}
                    onClose={handleClose}
                    title={translations.campaign!.confirmDeleteForeverModelTitle}>
                    <Container>
                        {dayjs.utc(experimentMapById[activeExperimentByCampaignId?.[campaignId]]?.startAt ?? dayjs.utc()).isAfter(dayjs.utc())
                            ? translations.campaign!.confirmDeleteForeverModelFutureDateText
                            : translations.campaign!.confirmDeleteForeverModelText}
                    </Container>
                    <Box data-dialog="action">
                        <Button
                            variant="outlined"
                            onClick={handleClose}
                            data-automationtestid='form-discardbutton'
                        >
                            {translations.campaign!.confirmDeleteForeverModelCloseText}
                        </Button>

                    </Box>
                </BlockedDialog>
            </>
        );
    };

export default MenuAction;
