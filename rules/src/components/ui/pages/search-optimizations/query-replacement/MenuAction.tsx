import React, { useReducer } from 'react';
import { QueryReplacement } from '@/models/QueryReplacement';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { removeQueryReplacementAction, setCurrentQueryReplacementAction, setFormAction } from '@/store/query-replacement/action';

//TOOD: Figure out solution for recreation of component on non required actions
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
        queryReplacementId: number;
    }
> = (
    { queryReplacementId }
) => {
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
        const openMenu = Boolean(anchorEl);
        const queryReplacementsState = useAppSelector((state: RootState) => state.queryReplacementsState);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

        const handleClose = () => dispatch({ type: 'RESET' }); //Default state 

        const handleDeleteField = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeQueryReplacementAction(queryReplacementId));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const openEditForm = () => {
            const currentqueryReplacement = queryReplacementsState.queryReplacements.find((keyword: QueryReplacement) => keyword.id === queryReplacementId);
            if (currentqueryReplacement) {
                appDispatch(setCurrentQueryReplacementAction(currentqueryReplacement));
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
                            children: translations.queryReplacements!.filterListMenuActionEditLabel,
                        },
                        {
                            key: 'Delete',
                            onClick: handleDelete,
                            children: translations.queryReplacements!.filterListMenuActionDeleteLabel,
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
                    title={translations.queryReplacements!.deleteDialogTitle}
                    disagreeText={translations.queryReplacements!.deleteDialogActionButtonCancelLabel}
                    agreeText={translations.queryReplacements!.deleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.queryReplacements!.deleteDialogConfirmationText}
                />
            </>
        );
    };

export default MenuAction;
