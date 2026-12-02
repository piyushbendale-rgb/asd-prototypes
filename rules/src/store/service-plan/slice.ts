import { ServicePlan } from '@/models/ServicePlan';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ServicePlanState = {
    servicePlan: ServicePlan | null;
    isLoading: boolean;
}

const initialState: ServicePlanState = {
    servicePlan: null,
    isLoading: true,
};

const servicePlanSlice = createSlice({
    name: 'servicePlanState',
    initialState,
    reducers: {
        setServicePlan: (state, action: PayloadAction<ServicePlan>) => {
            return {
                ...state,
                servicePlan: action.payload
            };
        },
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
    }
});

export const {
    setServicePlan,
    setIsLoadingState
} = servicePlanSlice.actions;
export default servicePlanSlice;
