import { AppThunk } from '@/store';
import { SecretKey } from '@/enums/SecretKey';
import { UserRole } from '@/enums/user-roles';
import { getSecret } from '@/services/api/secrets';
import { handleErrorAction } from '@/store/responseHandling/action';
import { setSecret, setIsLoadingWebsiteSecretKey, setIsLoadingChargebeeCompanyId, resetSecretsState } from '@/store/secrets/slice';

export const toggleIsSecretsLoadingAction = (key: SecretKey, isLoading: boolean) =>
    (dispatch: any) => {
        switch (key) {
            case SecretKey.WEBSITE_SECRET_KEY:
                dispatch(setIsLoadingWebsiteSecretKey(isLoading));
                break;
            case SecretKey.SERVICE_PLANS_CHARGEBEE_COMPANY_ID:
                dispatch(setIsLoadingChargebeeCompanyId(isLoading));
                break;
        }
    };

export const resetSecretsAction = (): AppThunk =>
    async (dispatch) => {
        dispatch(resetSecretsState());
    };

export const getSecretByKeyAction = (key: SecretKey): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, secretsState: { values }, usersState: { orgLevelRoles, activeSiteId } } = getState();
        if (values[key]) return;
        try {
            dispatch(toggleIsSecretsLoadingAction(key, true));
            if (key === SecretKey.WEBSITE_SECRET_KEY && !(orgLevelRoles?.includes(UserRole.ROLE_SUPERUSER))) return;
            const response = await getSecret(siteId || activeSiteId || '', key);
            if (response.status === 200) {
                dispatch(setSecret({ key, value: response.data.value }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsSecretsLoadingAction(key, false));
        }
    };
