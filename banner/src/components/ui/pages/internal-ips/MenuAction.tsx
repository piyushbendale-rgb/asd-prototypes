import React, { useReducer } from 'react';
import { InternalIps } from '@/models/InternalIps';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { removeInternalIPsAction, setCurrentInternalIPAction, setFormAction } from '@/store/internal-ips/action';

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
        internalIPId: string;
    }
> = (
    {
        internalIPId
    }
) => {
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
        const openMenu = Boolean(anchorEl);

        const { internalIPs } = useAppSelector((state: RootState) => state.internalIPsState);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

        const handleClose = () => dispatch({ type: 'RESET' }); //Default state

        const handleDeleteField = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeInternalIPsAction(internalIPId));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const openEditForm = async () => {
            const currentInternalIp = internalIPs.find((ip: InternalIps) => ip.id === internalIPId);
            if (currentInternalIp) {
                appDispatch(setCurrentInternalIPAction(currentInternalIp));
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
                            children: translations.internalIPs!.internalIPsListMenuActionEditLabel,
                        },
                        {
                            key: 'Delete',
                            onClick: handleDelete,
                            children: translations.internalIPs!.internalIPsListMenuActionDeleteLabel,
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
                    title={translations.internalIPs!.deleteDialogTitle}
                    disagreeText={translations.internalIPs!.deleteDialogActionButtonCancelLabel}
                    agreeText={translations.internalIPs!.deleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.internalIPs!.deleteDialogContentConfirmationText}
                />
            </>
        );
    };

export default MenuAction;
