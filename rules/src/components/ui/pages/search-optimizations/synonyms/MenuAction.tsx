import React, { useReducer } from 'react';
import { Synonyms } from '@/models/Synonyms';
import { SynonymsType } from '@/enums/synonyms-type';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { removeSynonymsAction, setCurrentSynonymsAction, setFormAction } from '@/store/synonyms/action';

//TOOD: Figure out solution for recreation of component on non required actions
type MenuState = {
    anchorEl: HTMLElement | null;
    openDialog: boolean;
    loading: boolean;
};

type Action =
    | { type: 'SET_ANCHOR_EL'; payload: HTMLElement | null }
    | { type: 'SET_OPEN_DIALOG'; payload: boolean }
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
        SynonymsId: number;
        type: string
    }
> = (
    {
        SynonymsId,
        type
    }
) => {
        const { groupedSynonyms, oneWaySynonyms } = useAppSelector((state: RootState) => state.synonymsState);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();

        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
        const openMenu = Boolean(anchorEl);

        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

        const handleClose = () => dispatch({ type: 'RESET' });

        const handleDeleteField = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeSynonymsAction(SynonymsId, type));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const openEditForm = () => {
            const synonyms = type === SynonymsType.GROUPED ? groupedSynonyms : oneWaySynonyms;
            const currentSynonyms = synonyms.find((keyword: Synonyms) => keyword.id === SynonymsId);
            if (currentSynonyms) {
                appDispatch(setCurrentSynonymsAction(currentSynonyms));
                appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
            };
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
                            children: translations.synonyms!.filterListMenuActionEditLabel,
                        },
                        {
                            key: 'Delete',
                            onClick: handleDelete,
                            children: translations.synonyms!.filterListMenuActionDeleteLabel,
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
                    title={translations.synonyms!.deleteDialogTitle}
                    disagreeText={translations.synonyms!.deleteDialogActionButtonCancelLabel}
                    agreeText={translations.synonyms!.deleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.synonyms!.deleteDialogConfirmationText}
                />
            </>
        );
    };

export default MenuAction;
