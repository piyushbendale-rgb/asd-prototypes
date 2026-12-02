// PROTOTYPE: new thunks for the banner library, modelled on store/badges/action.ts and store/redirects/action.ts.
import { AppThunk } from '@/store';
import { Banner, BannerStats, BannerStatsPeriod, SaveBanner } from '@/models/Banner';
import { create, getList, getStats, getStatsDetail, remove, update } from '@/services/api/banners';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { FormAction, setBanners, setFormState, setIsLoadingState, setPerformanceBannerId, setPerformanceDetail, setPerformanceLoading, setStats, setStatsLoading, setStatsPeriod, setTableState } from '@/store/banners/slice';

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };

export const setTableStateAction = (
    activeId: number | string | null,
    pagination?: { pageIndex: number; pageSize: number } | null,
    sorting?: Array<{ desc: boolean, id: string }> | null): AppThunk =>
    async (dispatch: any) =>
        await dispatch(setTableState({
            activeId,
            // The table passes null for "unchanged" (as store/redirects keeps the previous value).
            ...(pagination ? { pagination } : {}),
            ...(sorting ? { sorting } : {})
        }));

export const getBannersAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getList(siteId);
            if (response.status === 200) {
                dispatch(setBanners(response.data.banners));
            }
        } catch (err) {
            // Keep what is on screen (as badges does); the error snackbar says the reload failed.
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(setIsLoadingState(false));
        }
    };

// Reload with the skeleton showing (prototype controls and site switches), then the Performance numbers for the
// period on screen.
export const reloadBannersAction = (): AppThunk =>
    async (dispatch, getState) => {
        dispatch(setIsLoadingState(true));
        await dispatch(getBannersAction());
        dispatch(getBannerStatsAction(getState().bannersState.statsPeriod));
    };

// Resolves with the new banner's id, so the Add New Banner page can hand it back to the list.
export const createBannerAction = (banner: SaveBanner): AppThunk<Promise<number | null>> =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await create(siteId, banner);
            if (response.status === 200) {
                dispatch(setTableStateAction(response.data.id));
                await dispatch(getBannersAction());
                dispatch(handleSuccessAction({ messages: [translations.banners!.createSnackbarSuccessLabel] }));
                return response.data.id;
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
        return null;
    };

export const updateBannerAction = (bannerId: number, banner: SaveBanner, successMessage?: string): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await update(siteId, bannerId, banner);
            if (response.status === 200) {
                dispatch(setTableStateAction(bannerId));
                await dispatch(getBannersAction());
                dispatch(handleSuccessAction({ messages: [successMessage ?? translations.banners!.editSnackbarSuccessLabel] }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, throwError: true }));
        }
    };

export const duplicateBannerAction = (banner: Banner): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        const { id: _id, campaigns: _campaigns, createdAt: _createdAt, updatedAt: _updatedAt, ...rest } = banner;
        try {
            const response = await create(siteId, {
                ...rest,
                name: translations.banners!.duplicateNameFormat.replace('__name__', banner.name),
                // A copy starts as a draft in no campaigns, so it never shows up on the site by surprise.
                draft: true,
                enabled: false,
                campaigns: [],
            });
            if (response.status === 200) {
                dispatch(setTableStateAction(response.data.id));
                await dispatch(getBannersAction());
                dispatch(handleSuccessAction({ messages: [translations.banners!.duplicateSnackbarSuccessLabel] }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

export const removeBannerAction = (bannerId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, translationState: { translations } } = getState();
        try {
            const response = await remove(siteId, bannerId);
            if (response.status === 200) {
                await dispatch(getBannersAction());
                dispatch(handleSuccessAction({
                    severity: 'info',
                    messages: [translations.banners!.deleteSnackbarSuccessLabel]
                }));
            }
        } catch (err) {
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };

// The list's Performance column for the chosen period. The table keeps showing while they load (each number is a
// skeleton); if the request fails the columns show "—" and the error snackbar says why.
export const getBannerStatsAction = (period: BannerStatsPeriod): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        dispatch(setStatsPeriod(period));
        dispatch(setStatsLoading(true));
        try {
            const response = await getStats(siteId, period);
            if (response.status === 200 && getState().bannersState.statsPeriod === period) {
                dispatch(setStats(Object.fromEntries(response.data.stats.map((stats: BannerStats) => [stats.bannerId, stats]))));
            }
        } catch (err) {
            dispatch(setStats(null));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            if (getState().bannersState.statsPeriod === period) dispatch(setStatsLoading(false));
        }
        // The drawer follows the same period.
        const { performanceBannerId } = getState().bannersState;
        if (performanceBannerId !== null) dispatch(getPerformanceDetailAction(performanceBannerId));
    };

// The Performance drawer for one banner, over the list's period. A failed request shows the error snackbar and the
// drawer says the numbers couldn't load.
export const getPerformanceDetailAction = (bannerId: number): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } }, bannersState: { statsPeriod } } = getState();
        dispatch(setPerformanceLoading(true));
        try {
            const response = await getStatsDetail(siteId, bannerId, statsPeriod);
            const current = getState().bannersState;
            if (response.status === 200 && current.performanceBannerId === bannerId && current.statsPeriod === statsPeriod) {
                dispatch(setPerformanceDetail(response.data));
            }
        } catch (err) {
            dispatch(setPerformanceDetail(null));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(setPerformanceLoading(false));
        }
    };

export const openPerformanceAction = (bannerId: number): AppThunk =>
    async (dispatch) => {
        dispatch(setPerformanceDetail(null));
        dispatch(setPerformanceBannerId(bannerId));
        await dispatch(getPerformanceDetailAction(bannerId));
    };

// The numbers stay while the drawer slides out; the next open clears them.
export const closePerformanceAction = (): AppThunk =>
    async (dispatch) => {
        dispatch(setPerformanceBannerId(null));
    };
