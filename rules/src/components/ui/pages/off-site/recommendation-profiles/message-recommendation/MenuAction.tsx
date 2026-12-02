import React, { useReducer } from 'react';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { EmailRecommendationProfile } from '@/models/EmailRecommendationProfiles';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import IntegrationInstructions from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/IntegrationInstructions';
import { IntegrationInstructionsDialog } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/styles/MenuAction.style';
import { getRecommendedProductsAction, removeRecommendationAction, setCurrentRecommendationAction, setFormAction } from '@/store/email-recommendation-profiles/action';

type MenuState = {
    anchorEl: HTMLElement | null;
    openDialog: boolean;
    openIntegrationInstructionsDialog: boolean;
    loading: boolean;
};

type Action =
    | { type: 'SET_ANCHOR_EL'; payload: HTMLElement | null }
    | { type: 'SET_DELETE_INPROCESS_LOADING'; payload: boolean }
    | { type: 'SET_OPEN_DELETE_DIALOG' }
    | { type: 'SET_OPEN_INTEGRATION_INSTRUCTIONS_DIALOG' }
    | { type: 'RESET' };

const initialState: MenuState = {
    anchorEl: null,
    openDialog: false,
    openIntegrationInstructionsDialog: false,
    loading: false,
};

function reducer(state: MenuState, action: Action): MenuState {
    switch (action.type) {
        case 'SET_ANCHOR_EL':
            return { ...state, anchorEl: action.payload };
        case 'SET_OPEN_INTEGRATION_INSTRUCTIONS_DIALOG':
            return { ...state, anchorEl: null, openIntegrationInstructionsDialog: true };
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
        recommendationId: number;
        emailServiceProvider: string;
        layoutSettings: EmailRecommendationProfile['layoutSettings'];
        tag: string;
    }
> = (
    {
        recommendationId,
        emailServiceProvider,
        layoutSettings,
        tag
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { recTypes, recommendations } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, openIntegrationInstructionsDialog, loading } = state;
        const openMenu = Boolean(anchorEl);

        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

        const handleClose = () => dispatch({ type: 'RESET' });

        const handleDeleteRecommendation = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeRecommendationAction(recommendationId));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const openEditRecommendation = () => {
            const currentRecommendation = recommendations.find((recommendation: EmailRecommendationProfile) => recommendation.id === recommendationId);
            if (currentRecommendation) {
                appDispatch(setCurrentRecommendationAction(currentRecommendation));
                if (currentRecommendation.recType === recTypes.TRENDING && currentRecommendation.trendingType) {
                    appDispatch(getRecommendedProductsAction({
                        recType: currentRecommendation.recType,
                        filter: currentRecommendation.filter,
                        trendingType: currentRecommendation.trendingType,
                        precision: currentRecommendation.precision,
                        boostAndSorts: currentRecommendation.boost
                    }));
                }
                appDispatch(setFormAction({ type: 'OPEN_EDIT_PROFILE_EDITOR' }));
            }
        };

        const handleEditAction = () => {
            handleClose();
            openEditRecommendation();
        };

        const handleOpenIntegrationInstructions = () => dispatch({ type: 'SET_OPEN_INTEGRATION_INSTRUCTIONS_DIALOG' });

        return (
            <>
                <ActionMenu
                    menuItems={[
                        {
                            key: 'Integration Instructions',
                            onClick: handleOpenIntegrationInstructions,
                            children: translations.marketingAutomation!.formShowIntegrationButtonLabel,
                        },
                        {
                            key: 'Edit Recommendation',
                            onClick: handleEditAction,
                            children: translations.marketingAutomation!.listMenuActionEditLabel,
                        },
                        {
                            key: 'Delete Recommendation',
                            onClick: handleDelete,
                            children: translations.marketingAutomation!.listMenuActionDeleteLabel,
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
                    handleAction={handleDeleteRecommendation}
                    title={translations.marketingAutomation!.deleteDialogTitle}
                    disagreeText={translations.marketingAutomation!.cancelLabel}
                    agreeText={translations.marketingAutomation!.deleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.marketingAutomation!.deleteDialogConfirmationText}
                />
                <IntegrationInstructionsDialog
                    open={openIntegrationInstructionsDialog}
                    title={translations.marketingAutomation!.integrationInstructionsDialogTitle}
                    onClose={handleClose}
                >
                    <IntegrationInstructions
                        tag={tag}
                        emailServiceProvider={emailServiceProvider}
                        layoutSettings={layoutSettings}
                    />
                </IntegrationInstructionsDialog>

            </>
        );
    };

export default MenuAction;
