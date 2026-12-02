import { Cluster } from '@/models/Cluster';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ClusterDesignations } from '@/models/ClusterDesignations';

type ClustersState = {
    clusters: Array<Cluster>;
    clusterDesignations: ClusterDesignations;
    isClustersLoading: boolean;
    isClusterDesignationsLoading: boolean;
    openDialog: boolean;
}

const initialState: ClustersState = {
    clusters: [],
    clusterDesignations: {} as ClusterDesignations,
    isClustersLoading: true,
    isClusterDesignationsLoading: true,
    openDialog: false
};

const clustersSlice = createSlice({
    name: 'clustersState',
    initialState,
    reducers: {
        setClusters: (state, action: PayloadAction<Array<Cluster>>) => {
            return {
                ...state,
                clusters: action.payload
            };
        },
        setClusterDesignations: (state, action: PayloadAction<ClusterDesignations>) => {
            return {
                ...state,
                clusterDesignations: action.payload
            };
        },
        setIsClustersLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isClustersLoading: action.payload
            };
        },
        setIsClusterDesignationsLoading: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isClusterDesignationsLoading: action.payload
            };
        },
        setOpenDialog: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                openDialog: action.payload,
            };
        },
    }
});

export const {
    setClusters,
    setClusterDesignations,
    setIsClustersLoading,
    setIsClusterDesignationsLoading,
    setOpenDialog,
} = clustersSlice.actions;

export default clustersSlice;
