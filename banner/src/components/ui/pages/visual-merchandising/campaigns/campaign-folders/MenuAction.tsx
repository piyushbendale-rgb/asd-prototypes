import React, { useReducer } from 'react';
import { CampaignFolder } from '@/models/CampaignFolder';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { removeCampaignFolderAction, setCurrentCampaignFolderAction, setFormAction } from '@/store/campaign-folders/action';

type MenuState = {
    anchorEl: HTMLElement | null;
    openDialog: boolean;
    loading: boolean;
};

type Action =
    | { type: 'SET_ANCHOR_EL'; payload: HTMLElement | null }
    | { type: 'SET_DELETE_INPROCESS_LOADING'; payload: boolean }
    | { type: 'SET_OPEN_DELETE_DIALOG' }
    | { type: 'RESET' };

const initialState: MenuState = {
    anchorEl: null,
    openDialog: false,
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
        default: //RESET state
            return initialState;
    }
}

const MenuAction: React.FC<
    {
        campaignFolderId: number;
    }
> = (
    {
        campaignFolderId
    }
) => {
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
        const openMenu = Boolean(anchorEl);

        const campaignFoldersState = useAppSelector((state: RootState) => state.campaignFoldersState);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });
        };

        const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

        const handleClose = () => dispatch({ type: 'RESET' }); //Default state

        const handleDeleteField = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeCampaignFolderAction(campaignFolderId));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const openEditForm = async () => {
            const currentCampaignFolder = Array.from(campaignFoldersState.campaignFolders?.values() ?? [])
                .find((keyword: CampaignFolder) => keyword.id === campaignFolderId);

            if (currentCampaignFolder) {
                appDispatch(setCurrentCampaignFolderAction(currentCampaignFolder));
                appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
            }
        };

        const handleEditAction = () => {
            handleClose();
            openEditForm();
        };

        return (
            <>
                <ActionMenu
                    menuItems={[
                        {
                            key: 'Edit',
                            onClick: handleEditAction,
                            children: translations.campaign!.folderListMenuActionEditLabel,
                        },
                        {
                            key: 'Delete',
                            onClick: handleDelete,
                            children: translations.campaign!.folderListMenuActionDeleteLabel,
                        },
                    ]}
                    open={openMenu}
                    icon='MoreVert'
                    iconSx={{ padding: '0px' }}
                    anchorEl={anchorEl}
                    onClose={handleClose}
                    onClickActionBtn={handleClick}
                />
                <DeleteDialog
                    loading={loading}
                    openDialog={openDialog}
                    handleClose={handleClose}
                    handleAction={handleDeleteField}
                    title={translations.campaign!.folderDeleteDialogTitle}
                    disagreeText={translations.campaign!.folderDeleteDialogActionButtonCancelLabel}
                    agreeText={translations.campaign!.folderDeleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.campaign!.folderDeleteDialogContentConfirmationText}
                />
            </>
        );
    };

export default MenuAction;
