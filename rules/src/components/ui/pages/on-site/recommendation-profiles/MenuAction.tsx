import React, { useReducer } from 'react';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { SiteRecommendationProfile } from '@/models/SiteRecommendationProfiles';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { getRecommendedProductsAction } from '@/store/site-recommendation-products/action';
import { removeRecommendationAction, setCurrentRecommendationAction, setFormAction } from '@/store/site-recommendation-profiles/action';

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
        recommendationId: number;
    }
> = (
    {
        recommendationId
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { recTypes, recommendations } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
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
            const currentRecommendation = recommendations.find((recommendation: SiteRecommendationProfile) => recommendation.id === recommendationId);
            if (currentRecommendation) {
                appDispatch(setCurrentRecommendationAction(currentRecommendation));
                if (
                    (currentRecommendation.recType === recTypes.CUSTOM && currentRecommendation.customType === 'static') ||
                    (currentRecommendation.recType === recTypes.TRENDING && currentRecommendation.trendingType === 'site')) {
                    appDispatch(getRecommendedProductsAction(currentRecommendation));
                }
                appDispatch(setFormAction({ type: 'OPEN_EDIT_PROFILE_EDITOR' }));
            }
        };

        const handleEditAction = () => {
            handleClose();
            openEditRecommendation();
        };

        return (
            <>
                <ActionMenu
                    menuItems={[
                        {
                            key: 'Edit Recommendation',
                            onClick: handleEditAction,
                            children: translations.recommendationProfiles!.listMenuActionEditLabel,
                        },
                        {
                            key: 'Delete Recommendation',
                            onClick: handleDelete,
                            children: translations.recommendationProfiles!.listMenuActionDeleteLabel,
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
                    title={translations.recommendationProfiles!.deleteDialogTitle}
                    disagreeText={translations.recommendationProfiles!.cancelLabel}
                    agreeText={translations.recommendationProfiles!.deleteDialogActionButtonDeleteLabel}
                    confirmationText={translations.recommendationProfiles!.deleteDialogConfirmationText}
                />
            </>
        );
    };

export default MenuAction;
