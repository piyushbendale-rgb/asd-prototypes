import { MigratedResource } from '@/models/MigratedResource';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import CursorPaginationState from '@/models/CursorPaginationState';
import { MigratedResourceType } from '@/enums/migrated-resource-type';

type MigratedResourcesState = {
    isLoading: boolean;
    resourceIdsByType: Partial<Record<MigratedResourceType, Array<number>>>;
    resourceMapByTypeAndId: Partial<Record<MigratedResourceType, Record<number, MigratedResource['data'][number]>>>;
    cursorPaginationState: CursorPaginationState;
}

const initialState: MigratedResourcesState = {
    isLoading: true,
    resourceIdsByType: {},
    resourceMapByTypeAndId: {},
    cursorPaginationState: {
        pageSize: 1000,
        nextPageToken: null
    }
};

const migratedResourcesSlice = createSlice({
    name: 'migratedResourcesState',
    initialState,
    reducers: {
        setIsLoadingState: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoading: action.payload
            };
        },
        setMigratedResources: (state, action: PayloadAction<{ resourceType: MigratedResourceType, resources: MigratedResource['data'] }>) => {
            const { resourceType, resources } = action.payload;
            return {
                ...state,
                resourceIdsByType: {
                    ...state.resourceIdsByType,
                    [resourceType]: resources.map(resource => resource.id ?? 0)
                },
                resourceMapByTypeAndId: {
                    ...state.resourceMapByTypeAndId,
                    [resourceType]: resources.reduce<Record<number, MigratedResource['data'][number]>>((acc, resource) => {
                        acc[resource.id as number] = resource;
                        return acc;
                    }, {})
                }
            };
        },
        setCursorPaginationState: (state, action: PayloadAction<{ nextPageToken: string | null }>) => {
            return {
                ...state,
                cursorPaginationState: {
                    ...state.cursorPaginationState,
                    nextPageToken: action.payload.nextPageToken
                }
            };
        },
    }
});

export const {
    setIsLoadingState,
    setMigratedResources,
    setCursorPaginationState,
} = migratedResourcesSlice.actions;

export default migratedResourcesSlice;
