import React, { useReducer } from 'react';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { AutoCompleteBlockList } from '@/models/AutoCompleteBlockList';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { removeAutoCompleteBlockListAction, setCurrentAutoCompleteBlockListAction, setFormAction } from '@/store/auto-complete-blocklist/action';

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
        autoCompleteBlockListId: number;
    }
> = (
    {
        autoCompleteBlockListId,
    }
) => {
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
        const openMenu = Boolean(anchorEl);
        const autoCompleteBlockListState = useAppSelector((state: RootState) => state.autoCompleteBlockListState);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

        const handleClose = () => dispatch({ type: 'RESET' });//Default state

        const handleDeleteField = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeAutoCompleteBlockListAction(autoCompleteBlockListId));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const openEditForm = async () => {
            const currentAutoCompleteBlockList = autoCompleteBlockListState.autoCompleteBlockList.find((keyword: AutoCompleteBlockList) => keyword.id === autoCompleteBlockListId);
            if (currentAutoCompleteBlockList) {
                appDispatch(setCurrentAutoCompleteBlockListAction(currentAutoCompleteBlockList));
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
                            children: translations.autoComplete!.autoCompleteListMenuActionEditLabel,
                        },
                        {
                            key: 'Delete',
                            onClick: handleDelete,
                            children: translations.autoComplete!.autoCompleteListMenuActionDeleteLabel,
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
                    title={translations.autoComplete!.deleteDialogTitle}
                    disagreeText={translations.autoComplete!.deleteDialogActionButtonCancelLabel}
                    agreeText={translations.autoComplete!.deleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.autoComplete!.deleteExcludeTermsDialogContentConfirmationText}
                />
            </>
        );
    };

export default MenuAction;
