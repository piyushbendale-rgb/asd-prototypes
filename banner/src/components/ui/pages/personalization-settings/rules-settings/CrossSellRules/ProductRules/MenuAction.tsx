import React, { useReducer } from 'react';
import { useTranslation, useAppDispatch } from '@/store';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { removeCrossSellProductRuleAction, setCrossSellProductRulesFormAction, setCurrentCrossSellProductRuleAction } from '@/store/personalization-settings-cross-sell-product-rules/action';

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
        seed: string;
    }
> = (
    {
        seed
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
        const openMenu = Boolean(anchorEl);

        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

        const handleClose = () => dispatch({ type: 'RESET' });

        const handleDeleteSeedProduct = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeCrossSellProductRuleAction(seed));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const openEdit = () => {
            if (seed) {
                appDispatch(setCurrentCrossSellProductRuleAction(seed));
                appDispatch(setCrossSellProductRulesFormAction({ type: 'OPEN_EDIT_FORM' }));
            }
        };

        const handleEditAction = () => {
            handleClose();
            openEdit();
        };

        return (
            <>
                <ActionMenu
                    menuItems={[
                        {
                            key: 'Edit Seed',
                            onClick: handleEditAction,
                            children: translations.personalizationSettings!.crossSellRulesProductRulesMenuActionEditLabel,
                        },
                        {
                            key: 'Delete Seed',
                            onClick: handleDelete,
                            children: translations.personalizationSettings!.crossSellRulesProductRulesMenuActionDeleteLabel,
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
                    handleAction={handleDeleteSeedProduct}
                    title={translations.personalizationSettings!.crossSellRulesProductRulesDeleteDialogTitle}
                    disagreeText={translations.personalizationSettings!.crossSellRulesProductRulesDeleteCancelLabel}
                    agreeText={translations.personalizationSettings!.crossSellRulesProductRulesDeleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.personalizationSettings!.crossSellRulesProductRulesDeleteDialogConfirmationText}
                />
            </>
        );
    };

export default MenuAction;
