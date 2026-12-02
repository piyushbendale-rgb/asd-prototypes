import { AppThunk } from '@/store';
import { getList } from '@/services/api/migrated-resources';
import { MigratedResource } from '@/models/MigratedResource';
import { handleErrorAction } from '@/store/responseHandling/action';
import { MigratedResourceType } from '@/enums/migrated-resource-type';
import { setIsLoadingState, setMigratedResources, setCursorPaginationState } from '@/store/migrated-resources/slice';

export const toggleIsLoadingAction = (isLoading: boolean) =>
    (dispatch: any) => {
        dispatch(setIsLoadingState(isLoading));
    };

export const getMigratedResourcesAction = (resourceType: MigratedResourceType): AppThunk =>
    async (dispatch, getState) => {
        const { websitesState: { selectedWebsite: { siteId } } } = getState();
        try {
            dispatch(toggleIsLoadingAction(true));

            const allResources: MigratedResource[] = [];
            let pageToken: string | null = null;

            do {
                const { migratedResourcesState: { cursorPaginationState: { pageSize } } } = getState();
                const response = await getList(siteId, { resourceType, pageSize, pageToken });

                if (response.status === 200) {
                    allResources.push(...response.data.migratedResources);
                    pageToken = response.data.nextPageToken || null;
                    dispatch(setCursorPaginationState({ nextPageToken: pageToken }));
                }
            } while (pageToken);

            dispatch(setMigratedResources({
                resourceType,
                resources: allResources.flatMap(resource => resource.data)
            }));
        } catch (err) {
            dispatch(setCursorPaginationState({ nextPageToken: null }));
            dispatch(setMigratedResources({ resourceType, resources: [] }));
            dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch(toggleIsLoadingAction(false));
        }
    };
