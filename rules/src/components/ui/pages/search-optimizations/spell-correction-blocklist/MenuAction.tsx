import React, { useReducer } from 'react';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { SpellCorrectionBlocklist } from '@/models/SpellCorrectionBlocklist';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { removeSpellCorrectionBlocklistAction, setCurrentSpellCorrectionBlocklistAction, setFormAction } from '@/store/spell-correction-blocklist/action';

//TODO: Figure out solution for recreation of component on non required actions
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
        spellCorrectionBlocklistId: number;
    }
> = (
    {
        spellCorrectionBlocklistId
    }
) => {
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
        const openMenu = Boolean(anchorEl);
        const { translations } = useTranslation();

        const spellCorrectionBlocklistState = useAppSelector((state: RootState) => state.spellCorrectionBlocklistState);
        const appDispatch = useAppDispatch();
        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

        const handleClose = () => dispatch({ type: 'RESET' }); //Default state

        const handleDeleteField = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeSpellCorrectionBlocklistAction(spellCorrectionBlocklistId));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const openEditForm = () => {
            const currentspellCorrectionBlocklist = spellCorrectionBlocklistState.spellCorrectionBlocklist.find((keyword: SpellCorrectionBlocklist) => keyword.id === spellCorrectionBlocklistId);
            if (currentspellCorrectionBlocklist) {
                appDispatch(setCurrentSpellCorrectionBlocklistAction(currentspellCorrectionBlocklist));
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
                            children: translations.spellCorrectionBlocklist!.filterListMenuActionEditLabel,
                        },
                        {
                            key: 'Delete',
                            onClick: handleDelete,
                            children: translations.spellCorrectionBlocklist!.filterListMenuActionDeleteLabel,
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
                    handleAction={handleDeleteField}
                    title={translations.spellCorrectionBlocklist!.deleteDialogTitle}
                    disagreeText={translations.spellCorrectionBlocklist!.deleteDialogActionButtonCancelLabel}
                    agreeText={translations.spellCorrectionBlocklist!.deleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.spellCorrectionBlocklist!.deleteDialogConfirmationText}
                />
            </>
        );
    };

export default MenuAction;
