import React, { useReducer } from 'react';
import { FieldFilter } from '@/models/FieldFilter';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { removeFieldFilterAction, setCurrentFieldFilterAction, setFormAction } from '@/store/field-filters/action';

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
        filterId: number;
    }
> = (
    {
        filterId
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
        const openMenu = Boolean(anchorEl);
        const fieldFiltersState = useAppSelector((state: RootState) => state.fieldFiltersState);

        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

        const handleClose = () => dispatch({ type: 'RESET' }); //Default state

        const handleDeleteField = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeFieldFilterAction(filterId));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const openEditForm = async () => {
            const currentFieldFilter = fieldFiltersState.fieldFilters.find((filter: FieldFilter) => filter.id === filterId);
            if (currentFieldFilter) {
                appDispatch(setCurrentFieldFilterAction(currentFieldFilter));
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
                            children: translations.fieldFilters!.menuActionEditLabel,
                        },
                        {
                            key: 'Delete',
                            onClick: handleDelete,
                            children: translations.fieldFilters!.menuActionDeleteLabel,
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
                    title={translations.fieldFilters!.deleteDialogTitle}
                    disagreeText={translations.fieldFilters!.deleteDialogActionButtonCancelLabel}
                    agreeText={translations.fieldFilters!.deleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.fieldFilters!.deleteDialogContentConfirmationText}
                />
            </>
        );
    };

export default MenuAction;
