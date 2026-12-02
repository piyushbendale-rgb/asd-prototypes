import { Feed } from '@/models/Feeds';
import { useRouter } from 'next/router';
import React, { useReducer } from 'react';
import { updateFeedAction } from '@/store/feeds/action';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { dataSources } from '@/components/ui/pages/data-connectors/data-sources/constants';
import { RootState, useAppDispatch, useAppSelector, useFeeds, useSelectedWebsite, useTranslation } from '@/store';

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

const MenuAction = () => {
    const appDispatch = useAppDispatch();
    const { firstFeed } = useAppSelector((state: RootState) => state.feedsState);
    const { siteId } = useSelectedWebsite();
    const { translations } = useTranslation();
    const [state, dispatch] = useReducer(reducer, initialState);
    const dataSyncFeed = useFeeds().dataSyncFeed;
    const { anchorEl, openDialog, loading } = state;
    const openMenu = Boolean(anchorEl);
    const router = useRouter();
    const currentDataSource = dataSources.find(s => s.value === firstFeed.format);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
        dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

    const handleDelete = () => dispatch({ type: 'SET_OPEN_DELETE_DIALOG' });

    const handleClose = () => dispatch({ type: 'RESET' }); //Default state

    const handleDeleteFeed = async () => {
        dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: true });

        const updatedFeed: Feed = {
            ...firstFeed,
            format: null,
            url: '',
            updateUrl: '',
            username: '',
            password: '',
            shopifyElevatedToken: null
        };

        await appDispatch(
            updateFeedAction(
                firstFeed.id ?? 0,
                updatedFeed,
                undefined,
                siteId,
                false
            )
        );

        dispatch({ type: 'SET_DELETE_INPROCESS_LOADING', payload: false });
        handleClose();
    };

    const handleEditAction = () => {
        handleClose();
        router.push(`${currentDataSource?.path}`);
    };

    return (
        <>
            <ActionMenu
                menuItems={[
                    {
                        key: 'Edit',
                        onClick: handleEditAction,
                        children: translations.dataSources!.menuActionEditLabel,
                    },
                    ...(
                        !dataSyncFeed.activeIndexVersion
                            ? [
                                {
                                    key: 'Delete',
                                    onClick: handleDelete,
                                    children: translations.dataSources!.menuActionDeleteLabel,
                                },
                            ]
                            : []
                    )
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
                handleAction={handleDeleteFeed}
                title={translations.dataSources!.deleteDialogTitle}
                disagreeText={translations.dataSources!.deleteDialogActionButtonCancelLabel}
                agreeText={translations.dataSources!.deleteDialogActionButtonDeleteLabel}
                confirmationText={translations.dataSources!.deleteDialogContentConfirmationText}
            />
        </>
    );
};

export default MenuAction;
