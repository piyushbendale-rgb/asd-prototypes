import { Badge } from '@/models/Badge';
import React, { useMemo, useReducer } from 'react';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { useAppDispatch, useTranslation, useAppSelector, RootState } from '@/store';
import { removeBadgeAction, setCurrentBadgeAction, setFormAction } from '@/store/badges/action';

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
        badgeId: number;
    }
> = (
    {
        badgeId
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { badges } = useAppSelector((state: RootState) => state.badgesState);
        const currentBadge = useMemo(() => badges.find((badge: Badge) => badge.id === badgeId), [badges, badgeId]);
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
        const openMenu = Boolean(anchorEl);

        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

        const handleClose = () => dispatch({ type: 'RESET' });

        const handleDeleteBadge = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeBadgeAction(badgeId));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const openEditBadge = () => {
            if (currentBadge) {
                appDispatch(setCurrentBadgeAction(currentBadge));
                appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
            }
        };

        const handleEditAction = () => {
            handleClose();
            openEditBadge();
        };

        return (
            <>
                <ActionMenu
                    menuItems={[
                        {
                            key: 'Edit Badge',
                            onClick: handleEditAction,
                            children: translations.badges!.badgeListMenuActionEditLabel,
                        },
                        {
                            key: 'Delete Badge',
                            onClick: handleDelete,
                            children: translations.badges!.badgeListMenuActionDeleteLabel,
                        },
                    ]}
                    onClose={handleClose}
                    anchorEl={anchorEl}
                    open={openMenu}
                    onClickActionBtn={handleClick}
                />
                <DeleteDialog
                    loading={loading}
                    openDialog={openDialog}
                    handleClose={handleClose}
                    handleAction={handleDeleteBadge}
                    title={translations.badges!.deleteDialogTitle}
                    disagreeText={translations.badges!.cancelLabel}
                    agreeText={translations.badges!.deleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.badges!.deleteDialogConfirmationText}
                />
            </>
        );
    };

export default MenuAction;
