import { Experiment } from '@/models/Experiment';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type ExperimentsState = {
    isLoading: boolean;
    experiments: Array<number> | null;
    experimentMapById: { [id: number]: Experiment };
    experimentByCampaignId: { [campaignId: number]: number };
    activeExperimentByCampaignId: { [campaignId: number]: number };
}

const initialState: ExperimentsState = {
    isLoading: true,
    experiments: null,
    experimentMapById: {},
    experimentByCampaignId: {},
    activeExperimentByCampaignId: {}
};

const experimentsSlice = createSlice({
    name: 'experimentsState',
    initialState,
    reducers: {
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setExperiments: (state, action: PayloadAction<Array<Experiment>>) => {
            return {
                ...state,
                experiments: action.payload.map(experiment => experiment.id ?? 0),
                experimentMapById: action.payload.reduce((acc, experiment) => ({ ...acc, [experiment.id as number]: experiment }), {}),
                experimentByCampaignId: action.payload.reduce((acc, experiment) => ({ ...acc, [experiment.originalResourceId as number]: experiment.id }), {}),
                activeExperimentByCampaignId: action.payload
                    .filter(experiment => experiment.winner?.selectionStatus === 'default')
                    .reduce((acc, experiment) => ({ ...acc, [experiment.originalResourceId as number]: experiment.id }), {}),
            };
        },
    }
});

export const {
    setIsLoadingState,
    setExperiments,
} = experimentsSlice.actions;

export default experimentsSlice;
