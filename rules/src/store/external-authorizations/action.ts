import { AppThunk } from '@/store';
import { ExternalAuthStatus } from '@/enums/external-auth-status';
import { setEncodedAccessTokenAction } from '@/store/insights/action';
import { ExternalAuthAppTypes } from '@/enums/external-auth-app-types';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import { ProviderResponse, ProviderState } from '@/models/ExternalAuthorization';
import { revokeExternalAuthProviderAuthorization } from '@/services/api/boost-admin';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { externalAuthProviderImportCSVStatusAction } from '@/store/external-authorizations/personalization-action';
import { revoke, update, getSummary, authorize, verify, create, getSummaryByProviderAccountId } from '@/services/api/external-authorization';
import { FormAction, FormLinkDialogAction, setConnectorSelectionDialog, setExternalAuthorizationConnectorConnected, setFormLinkDialogState, setFormState, setIsLoadingState, setIsProviderAccountIdLoadingState, setProviders, setProvidersLoadFailed } from '@/store/external-authorizations/slice';

export const toggleConnectorSelectionDialogAction = (isOpen: boolean) =>
    (dispatch: any) => {
        dispatch(setConnectorSelectionDialog(isOpen));
    };

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const toggleProviderAccountIdLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsProviderAccountIdLoadingState(isLoading));
    };

export const setExternalAuthorizationConnectorConnectedAction = (value: Array<string>) =>
    (dispatch: any) => {
        dispatch(setExternalAuthorizationConnectorConnected(value));
    };

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const setFormLinkDialogStateAction = (formLinkDialogAction: FormLinkDialogAction) =>
    (dispatch: any) => {
        dispatch(setFormLinkDialogState(formLinkDialogAction));
    };

export const setProvidersAction = (provider: ProviderState['state']) =>
    (dispatch: any) => {
        dispatch(setProviders(provider));
    };

export const getProvidersAction = (provider?: string): AppThunk =>
    async (dispatch: any, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getSummary(siteId, provider);
            if (response.status === 200) {
                const providers: ProviderState['state'] = response.data.reduce((acc, curr) => {
                    acc[curr.provider] = curr;
                    return acc;
                }, {} as ProviderState['state']);

                dispatch(setProvidersAction(providers));
                dispatch(setProvidersLoadFailed(false));

                const providersConnected = response.data.map((externalAuth) => externalAuth.provider);
                if (providersConnected.length > 0) dispatch(setExternalAuthorizationConnectorConnectedAction(providersConnected));

                if (providers?.[ExternalConnectorTypes.ATTENTIVE]?.status === ExternalAuthStatus.AUTHORIZED) {
                    dispatch(externalAuthProviderImportCSVStatusAction(providers?.[ExternalConnectorTypes.ATTENTIVE].authId ?? 0));
                }
                if (provider === ExternalConnectorTypes.KLAVIYO
                    && providers[ExternalConnectorTypes.KLAVIYO]?.status === ExternalAuthStatus.AUTHORIZED
                    && providers[ExternalConnectorTypes.KLAVIYO].authId
                ) {
                    dispatch(verifyKlaviyoAuthorizationAction(providers[ExternalConnectorTypes.KLAVIYO].authId));
                }
                if (provider === ExternalConnectorTypes.GOOGLE_ANALYTICS) {
                    const GoogleToken = response.data.find((data) => data.provider === ExternalConnectorTypes.GOOGLE_ANALYTICS);
                    if (GoogleToken) {
                        const tokenObject = {
                            accessToken: GoogleToken?.credentials.accessToken,
                            expiresIn: GoogleToken?.credentials.expiresIn,
                            idToken: GoogleToken?.credentials.idToken,
                            refreshToken: GoogleToken?.credentials.refreshToken,
                            scope: GoogleToken?.credentials.scope,
                            tokenType: GoogleToken?.credentials.tokenType,
                            created: GoogleToken?.credentials.created
                        };

                        // 3. Stringify and Encode to Base64
                        const encodedBase64 = btoa(unescape(encodeURIComponent(JSON.stringify(tokenObject))));
                        dispatch(setEncodedAccessTokenAction(encodedBase64 as string));
                    } else {
                        dispatch(setEncodedAccessTokenAction(null));
                    }
                }

            }
        } catch (err) {
            dispatch(setProvidersLoadFailed(true));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getProvidersByProviderAccountIdAction = (providerAccountId: string): AppThunk =>
    async (dispatch: any, getState: any) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getSummaryByProviderAccountId({ siteId, providerAccountId });
            if (response.status === 200) {
                return response.data;
            }
            return null;
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleProviderAccountIdLoadingAction(false));
        }
    };

export const getAttentiveByProviderAccountIdAction = (providerAccountId: string): AppThunk =>
    async (dispatch: any) => {
        try {
            const providers = await dispatch(getProvidersByProviderAccountIdAction(providerAccountId));
            const attentiveProvider = providers[0] ?? null;

            dispatch(setFormLinkDialogStateAction({
                type: 'OPEN_DIALOG',
                linkedProvider: attentiveProvider,
                linkedProviderAccountId: providerAccountId
            }));
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const getProviderForWebsiteAction = (provider: string, siteId: string): AppThunk =>
    async (dispatch: any) => {
        try {
            const response = await getSummary(siteId, provider);
            if (response.status === 200) {
                return response.data;
            }
            return null;
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const linkAttentiveProviderAccountAction = (targetAuthId: number, siteIds: string[], revokeAuthId: number): AppThunk =>
    async (dispatch: any, getState: any) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await revoke(siteId, revokeAuthId);
            if (response.status === 200) {
                await dispatch(updateExternalAuthorizationAction(targetAuthId, { siteIds }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const updateExternalAuthorizationAction = (authId: number, data: { siteIds: string[], credentials?: string }): AppThunk =>
    async (dispatch: any, getState) => {
        const {
            translationState: { translations },
            websitesState: { selectedWebsite: { siteId } }
        } = getState();
        try {
            const response = await update(authId, { siteId, ...data });

            if (response.status === 200) {
                dispatch(getProvidersAction());
                dispatch(handleSuccessAction({
                    messages: [translations.externalAuthorizations!.updateSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const createExternalAuthorizationAuthorizeAction = (data: { siteIds: string[], provider: ProviderResponse['provider'], appType: string, authId?: ProviderResponse['authId'] }): AppThunk => {
    return async (dispatch: any, getState) => {
        const {
            websitesState: { selectedWebsite: { siteId } }
        } = getState();
        try {
            const response = await authorize({ siteId, ...data });

            if (response.status === 200) {
                dispatch(getProvidersAction());
                return response.data.url;
            }
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };
};

export const createExternalAuthorizationAction = (data: { siteIds: string[], provider: ProviderResponse['provider'], appType: string, credentials: string, status: ExternalAuthStatus }): AppThunk => {
    return async (dispatch: any, getState) => {
        const {
            translationState: { translations },
            websitesState: { selectedWebsite: { siteId } }
        } = getState();
        try {

            const response = await create({ siteId, ...data });

            if (response.status === 200) {
                dispatch(getProvidersAction());
                dispatch(handleSuccessAction({
                    messages: [translations.externalAuthorizations!.snackbarSuccessLabel]
                }));

                return response.data.url;
            }
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };
};

export const revokeExternalAuthorizationAction = (authId: number, provider?: ExternalConnectorTypes | undefined): AppThunk =>
    async (dispatch: any, getState) => {
        const {
            translationState: { translations },
            websitesState: { selectedWebsite: { siteId } }
        } = getState();
        try {
            if (provider === ExternalConnectorTypes.ATTENTIVE) {
                await revokeExternalAuthProviderAuthorization(authId);
            }
            const response = await revoke(siteId, authId);
            if (response.status === 200) {
                dispatch(getProvidersAction());
                dispatch(handleSuccessAction({
                    messages: [translations.externalAuthorizations!.revokeSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const verifyExternalAuthorizationAction = (authId: number, showSnackbar: boolean = true): AppThunk =>
    async (dispatch: any, getState) => {
        const {
            translationState: { translations },
            websitesState: { selectedWebsite: { siteId } }
        } = getState();
        try {
            const response = await verify(siteId, authId);

            if (response.status === 200) {
                await dispatch(getProvidersAction());
                if (showSnackbar) {
                    dispatch(handleSuccessAction({
                        messages: [translations.externalAuthorizations!.verifySnackbarSuccessLabel]
                    }));
                }
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const refreshExpiredTokenAction = (authId: number): AppThunk =>
    async (dispatch: any, getState: any) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            try {
                const response = await verify(siteId, authId);
                if (response.status === 200) {
                    await dispatch(getProvidersAction(ExternalConnectorTypes.GOOGLE_ANALYTICS));
                }
            } catch (error) {
                await dispatch(getProvidersAction(ExternalConnectorTypes.GOOGLE_ANALYTICS));
                throw error;
            }
        } catch (err) {
            throw err;
        }
    };

export const verifyKlaviyoAuthorizationAction = (authId: number): AppThunk =>
    async (dispatch: any, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            await verify(siteId, authId);
        } catch (err) {
            // A failed verify marks the token revoked; re-fetch so the list shows it. Unscoped, so it
            // does not trigger this check again.
            await dispatch(getProvidersAction());
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const reconnectGoogleAuthorizationAction = (): AppThunk =>
    async (dispatch: any, getState) => {
        const { externalAuthorizationsState: { providers } } = getState();
        try {
            const GAProvider = providers[ExternalConnectorTypes.GOOGLE_ANALYTICS];
            const siteIds = GAProvider?.websites?.map((website: { siteId: string; }) => website.siteId) || [];
            const authId = GAProvider?.authId;

            const authUrl = await dispatch(
                createExternalAuthorizationAuthorizeAction({
                    siteIds,
                    provider: ExternalConnectorTypes.GOOGLE_ANALYTICS,
                    appType: ExternalAuthAppTypes.GOOGLE_ANALYTICS,
                    authId: authId ?? 0
                })
            );

            return authUrl.toString();
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
