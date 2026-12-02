import { AppThunk } from '@/store';
import { UserRole } from '@/enums/user-roles';
import { ServicePlan } from '@/models/ServicePlan';
import { getForSiteId, update } from '@/services/api/service-plan';
import { handleErrorAction } from '@/store/responseHandling/action';
import { setServicePlan, setIsLoadingState } from '@/store/service-plan/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const getServicePlanAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } },
            usersState: { orgLevelRoles, siteLevelRoles }, } = getState();
        try {
            if (
                !(
                    orgLevelRoles?.includes(UserRole.ROLE_SUPERUSER)
                    || orgLevelRoles?.includes(UserRole.ROLE_DEVELOPER)
                    || siteLevelRoles?.includes(UserRole.ROLE_BILLING)
                )
            ) return;
            const response = await getForSiteId(siteId);
            if (response.status === 200) {
                dispatch(setServicePlan(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const updateServicePlanAction = (updatedServicePlan: ServicePlan): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await update(siteId, updatedServicePlan);
            if (response.status === 200) {
                dispatch(setServicePlan(response.data));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
