import React, { useReducer } from 'react';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import { handleErrorAction } from '@/store/responseHandling/action';
import { useAppDispatch, useFields, useTranslation } from '@/store';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { updateFilteringFieldAction, setCurrentFilteringFieldAction, setFormAction, setFilteringActionTypeAction } from '@/store/fields/filtering-action';

//TODO: Figure out solution for recreation of component on non required actions.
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
        fieldId: number;
    }
> = (
    {
        fieldId
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { fieldMapByKeyId } = useFields();

        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
        const openMenu = Boolean(anchorEl);

        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

        const handleClose = () => dispatch({ type: 'RESET' }); //Default state 

        const handleDeleteField = async () => {
            try {
                dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
                const currentField = fieldMapByKeyId?.[fieldId];
                if (currentField) {
                    appDispatch(setFilteringActionTypeAction({ type: 'DELETE_FILTER_ACTION' }));
                    await appDispatch(updateFilteringFieldAction(currentField?.id ?? 0, { ...currentField, faceted: false }));
                }
                dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
                handleClose();
            } catch (error) {
                appDispatch(handleErrorAction({ error: error as Error, showSnackbar: true }));
            }
        };

        const openEditForm = () => {
            const currentField = fieldMapByKeyId?.[fieldId];
            if (currentField) {
                appDispatch(setCurrentFilteringFieldAction(currentField));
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
                            children: translations.filtering!.filterListMenuActionEditLabel,
                        },
                        {
                            key: 'Delete',
                            onClick: handleDelete,
                            children: translations.filtering!.filterListMenuActionDeleteLabel,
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
                    title={translations.filtering!.deleteDialogTitle}
                    disagreeText={translations.filtering!.deleteDialogActionButtonCancelLabel}
                    agreeText={translations.filtering!.deleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.filtering!.deleteDialogConfirmationText}
                />
            </>
        );
    };

export default MenuAction;
