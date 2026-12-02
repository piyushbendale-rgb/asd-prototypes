import React, { useReducer } from 'react';
import { UserRole } from '@/enums/user-roles';
import Icons from '@/components/ui/common/elements/Icons';
import { ExternalAuthStatus } from '@/enums/external-auth-status';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import { getProductFiltersAction } from '@/store/product-filters/action';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { AdminButton } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/style/MenuAction.style';
import { getGoogleAnalyticsAccountSummariesAction, getSingleSiteConfigurationAction, setCurrentSiteIdForConfigurationAction, setGAManageRecordFormAction, setFormAction as setGoogleFormAction, setOpenSetProfileDialogAction } from '@/store/google-analytics-settings-v2/action';

type MenuState = {
    anchorEl: HTMLElement | null;
    openDialog: boolean;
    openBlockedDialog: boolean;
    loading: boolean;
};

type Action =
    | { type: 'SET_ANCHOR_EL'; payload: HTMLElement | null }
    | { type: 'SET_DELETE_INPROCESS_LOADING'; payload: boolean }
    | { type: 'SET_OPEN_DELETE_DIALOG' }
    | { type: 'SET_OPEN_BLOCKED_DIALOG' }
    | { type: 'RESET' };

const initialState: MenuState = {
    anchorEl: null,
    openDialog: false,
    openBlockedDialog: false,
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
        case 'SET_OPEN_BLOCKED_DIALOG':
            return { ...state, anchorEl: null, openBlockedDialog: true };
        default: //RESET state
            return initialState;
    }
}

const MenuAction: React.FC<
    {
        websiteId: string;
    }
> = (
    {
        websiteId
    }
) => {
        const [state, dispatch] = useReducer(reducer, initialState);
        const { anchorEl } = state;
        const openMenu = Boolean(anchorEl);
        const { translations } = useTranslation();
        const { encodedAccessToken } = useAppSelector((state: RootState) => state.insightsState);
        const { providers } = useAppSelector((state: RootState) => state.externalAuthorizationsState);

        const appDispatch = useAppDispatch();

        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
            dispatch({ type: 'SET_ANCHOR_EL', payload: event.currentTarget });

        const handleClose = () => dispatch({ type: 'RESET' });

        const handleAutoConfig = async () => {
            appDispatch(setOpenSetProfileDialogAction(true));
            appDispatch(setCurrentSiteIdForConfigurationAction(websiteId));
            if (encodedAccessToken) {
                appDispatch(getGoogleAnalyticsAccountSummariesAction(encodedAccessToken?.toString()));
            }
            handleClose();
        };

        const handleManualConfig = async () => {
            appDispatch(setCurrentSiteIdForConfigurationAction(websiteId));
            appDispatch(getSingleSiteConfigurationAction(websiteId));
            appDispatch(setGoogleFormAction({ type: 'OPEN_EDIT_FORM' }));
            handleClose();
        };

        const handleManageRecord = async () => {
            appDispatch(getProductFiltersAction());
            appDispatch(setGAManageRecordFormAction({ type: 'OPEN_EDIT_FORM' }));
            handleClose();
        };

        return (
            <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                <ActionMenu
                    menuItems={[
                        ...(providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.status === ExternalAuthStatus.AUTHORIZED
                            ? [{
                                key: 'AutoConfig',
                                onClick: handleAutoConfig,
                                children: <AdminButton>
                                    <span>{translations.googleAnalyticsConfigurations!.autoConfigMenuAction} </span>
                                    <Icons.LockOutlined />
                                </AdminButton>
                            }]
                            : []
                        ),
                        {
                            key: 'ManualRecord',
                            onClick: handleManageRecord,
                            children: <AdminButton>
                                <span>{translations.googleAnalyticsConfigurations!.googleManageRecordIdentifierMenuAction} </span>
                                <Icons.LockOutlined />
                            </AdminButton>
                        },
                        {
                            key: 'ManualConfig',
                            onClick: handleManualConfig,
                            children: <AdminButton>
                                <span>{translations.googleAnalyticsConfigurations!.manualConfigMenuAction} </span>
                                <Icons.LockOutlined />
                            </AdminButton>
                        },
                    ]}
                    open={openMenu}
                    anchorEl={anchorEl}
                    onClose={handleClose}
                    onClickActionBtn={handleClick}
                />
            </SecuredRoleBasedAccess>
        );
    };

export default MenuAction;
