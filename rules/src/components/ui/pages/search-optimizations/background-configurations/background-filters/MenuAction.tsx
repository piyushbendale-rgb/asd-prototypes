import React, { useReducer } from 'react';
import { BackgroundFilter } from '@/models/BackgroundFilter';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { removeBackgroundFilterAction, setCurrentBackgroundFilterAction, setFormAction } from '@/store/background-filter/action';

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
        filterId,
    }
) => {
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
        const openMenu = Boolean(anchorEl);

        const backgroundFiltersState = useAppSelector((state: RootState) => state.backgroundFiltersState);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

        const handleClose = () => dispatch({ type: 'RESET' }); //Default state  

        const handleDeleteField = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeBackgroundFilterAction(filterId));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const openEditForm = async () => {
            const currentBackgroundFilter = backgroundFiltersState.backgroundFilters.find((filter: BackgroundFilter) => filter.id === filterId);
            if (currentBackgroundFilter) {
                appDispatch(setCurrentBackgroundFilterAction(currentBackgroundFilter));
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
                            children: translations.backgroundConfigurations!.filterListMenuActionEditLabel,
                        },

                        {
                            key: 'Delete',
                            onClick: handleDelete,
                            children: translations.backgroundConfigurations!.filterListMenuActionDeleteLabel,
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
                    title={translations.backgroundConfigurations!.deleteDialogTitle}
                    disagreeText={translations.backgroundConfigurations!.deleteDialogActionButtonCancelLabel}
                    agreeText={translations.backgroundConfigurations!.deleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.backgroundConfigurations!.deleteDialogContentConfirmationText}
                />
            </>
        );
    };

export default MenuAction;
