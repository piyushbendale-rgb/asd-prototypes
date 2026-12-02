import { Banner } from '@/models/Banner';
import React, { useMemo, useReducer } from 'react';
import { parseHtmlString } from '@/utils/html';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { duplicateBannerAction, openPerformanceAction, removeBannerAction } from '@/store/banners/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import useOpenBanner from '@/components/ui/pages/visual-promotions/banners/useOpenBanner';
import { usedInLabel, withName } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { DialogCampaignList } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';

// Same menu state machine as the Badges row menu (badges/MenuAction).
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
        bannerId: number;
    }
> = (
    {
        bannerId
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const t = translations.banners!;
        const { banners } = useAppSelector((state: RootState) => state.bannersState);
        const currentBanner = useMemo(() => banners.find((banner: Banner) => banner.id === bannerId), [banners, bannerId]);
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl, openDialog, loading } = state;
        const openBanner = useOpenBanner();

        if (!currentBanner) return null;

        const handleClose = () => dispatch({ type: 'RESET' });

        const handleDeleteBanner = async () => {
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });
            await appDispatch(removeBannerAction(bannerId));
            dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
            handleClose();
        };

        const { campaigns, name } = currentBanner;

        // When campaigns use the banner, say which ones lose it.
        const confirmationText = campaigns.length > 0
            ? (
                <>
                    {parseHtmlString(withName(t.deleteDialogInUseText, name).replace('__count__', usedInLabel(campaigns.length, translations)), 'span')}
                    {/* Spans, not a list: the dialog text sits inside a <p>. */}
                    <DialogCampaignList>
                        {campaigns.map((campaign) => (
                            <span key={campaign.id}>{campaign.title} · {t[`placement-${campaign.placement}`]}</span>
                        ))}
                    </DialogCampaignList>
                </>
            )
            : parseHtmlString(withName(t.deleteDialogConfirmationText, name), 'span');

        return (
            <>
                <ActionMenu
                    menuItems={[
                        {
                            key: 'Edit Banner',
                            onClick: () => {
                                handleClose();
                                openBanner(currentBanner, 'edit');
                            },
                            children: t.menuActionEditLabel,
                        },
                        {
                            key: 'Preview Banner',
                            onClick: () => {
                                handleClose();
                                openBanner(currentBanner, 'preview');
                            },
                            children: t.menuActionPreviewLabel,
                        },
                        {
                            key: 'View Performance',
                            onClick: () => {
                                handleClose();
                                appDispatch(openPerformanceAction(bannerId));
                            },
                            children: t.menuActionPerformanceLabel,
                        },
                        {
                            key: 'Duplicate Banner',
                            onClick: () => {
                                handleClose();
                                appDispatch(duplicateBannerAction(currentBanner));
                            },
                            children: t.menuActionDuplicateLabel,
                        },
                        {
                            key: 'Delete Banner',
                            onClick: () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' }),
                            children: t.menuActionDeleteLabel,
                        },
                    ]}
                    onClose={handleClose}
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClickActionBtn={(event) => dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget })}
                />
                <DeleteDialog
                    loading={loading}
                    openDialog={openDialog}
                    handleClose={handleClose}
                    handleAction={handleDeleteBanner}
                    title={t.deleteDialogTitle}
                    disagreeText={t.deleteDialogCancelLabel}
                    agreeText={t.deleteDialogConfirmLabel}
                    confirmationText={confirmationText}
                />
            </>
        );
    };

export default MenuAction;
