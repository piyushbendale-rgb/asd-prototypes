//TODO: create all actions.
import { AppThunk } from '@/store';
import { getThoughtspotToken } from '@/services/api/auth-external';
import { handleErrorAction } from '@/store/responseHandling/action';

export const getThoughtSpotTokenAction = (siteId: string): AppThunk<Promise<string | void>> =>
    async (dispatch) => {
        try {
            const response = await getThoughtspotToken(siteId);
            if (response.status === 200)
                return response.data.token;
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true, throwError: true }));
        }
    };
