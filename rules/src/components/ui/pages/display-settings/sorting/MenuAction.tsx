import React, { useReducer } from 'react';
import { FieldSorts } from '@/models/FieldSorts';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { setCurrentSearchSettingsAction } from '@/store/search-settings/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { setCurrentFieldSortsAction, setFormAction, removeFieldSortsAction } from '@/store/field-sorts/action';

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
        sortingId: number | null
    }
> = (
    {
        sortingId
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const fieldSorts = useAppSelector((state: RootState) => state.fieldSortsState.fieldSorts);
        const searchSettings = useAppSelector((state: RootState) => state.searchSettingsState.searchSettings);

        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
        const openMenu = Boolean(anchorEl);

        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

        const handleClose = () => dispatch({ type: 'RESET' }); //Default state 

        const handleDeleteField = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeFieldSortsAction(sortingId ?? 0));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const openEditForm = () => {
            if (sortingId === null) {
                appDispatch(setCurrentSearchSettingsAction(searchSettings));
            } else {
                const fieldSort = fieldSorts.find(({ id }: FieldSorts) => id === sortingId);
                appDispatch(setCurrentFieldSortsAction(fieldSort ?? null));
            }
            appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
        };

        const handleEditAction = () => {
            handleClose();
            openEditForm();
        };

        const menuItems = [
            {
                key: 'Edit',
                onClick: handleEditAction,
                children: translations.sorting!.sortingListMenuActionEditLabel,
            },
            {
                key: 'Delete',
                onClick: handleDelete,
                children: translations.sorting!.sortingListMenuActionDeleteLabel,
            },
        ];

        if (sortingId === null) {
            menuItems.splice(-1);
        }
        return (
            <>
                <ActionMenu
                    menuItems={menuItems}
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
                    title={translations.sorting!.deleteDialogTitle}
                    disagreeText={translations.sorting!.deleteDialogActionButtonCancelLabel}
                    agreeText={translations.sorting!.deleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.sorting!.deleteDialogContentConfirmationText}
                />
            </>
        );
    };

export default MenuAction;
