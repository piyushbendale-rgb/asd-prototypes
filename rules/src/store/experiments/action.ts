import { AppThunk } from '@/store';
import { Experiment } from '@/models/Experiment';
import { handleErrorAction } from '@/store/responseHandling/action';
import { setIsLoadingState, setExperiments } from '@/store/experiments/slice';
import { createExperiment, getExperimentForId, getExperiments, terminate, updateExperiment } from '@/services/api/experiments';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const getExperimentsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            const response = await getExperiments(siteId);
            if (response.status === 200) {
                dispatch(setExperiments(response.data.experiments));
            }
        } catch (err) {
            dispatch(setExperiments([]));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
        finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };

export const getExperimentForIdAction = (experimentID: number): AppThunk =>
    async (dispatch, getState) => {
        const {
            experimentsState: { experimentMapById },
            websitesState: { selectedWebsite: { siteId } },
        } = getState();

        try {
            const response = await getExperimentForId(siteId, experimentID);
            if (response.status === 200) {
                dispatch(setExperiments(Object.values(experimentMapById).map(e => e.id === experimentID ? response.data : e)));
            }
            return response;
        } catch (err) {
            throw err;
        }
    };

export const createExperimentsAction = (experiment: Experiment): AppThunk =>
    async (dispatch, getState) => {
        const {
            experimentsState: { experimentMapById },
            websitesState: { selectedWebsite: { siteId } },
        } = getState();
        try {
            const response = await createExperiment(siteId, experiment);
            if (response.status === 200) {
                dispatch(setExperiments([...Object.values(experimentMapById), response.data]));
            }
            return response;
        } catch (err) {
            throw err;
        }
    };

export const updateExperimentsAction = (experimentId: number, experiment: Experiment): AppThunk =>
    async (dispatch, getState) => {
        const {
            experimentsState: { experimentMapById },
            websitesState: { selectedWebsite: { siteId } },
        } = getState();

        try {
            const response = await updateExperiment(siteId, experimentId, experiment);
            if (response.status === 200) {
                dispatch(setExperiments(Object.values(experimentMapById).map(e => e.id === experimentId ? { ...e, ...response.data } : e)));
            }
            return response;
        } catch (err) {
            throw err;
        }
    };

export const terminateExperimentAction = (experimentId: number, winningVariationId: number): AppThunk =>
    async (_, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            return await terminate(siteId, experimentId, { winningVariationId });
        } catch (err) {
            throw err;
        }
    };
