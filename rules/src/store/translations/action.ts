import { AppDispatch, AppThunk } from '@/store';
import { getTranslations } from '@/services/api/translations';
import { handleErrorAction } from '@/store/responseHandling/action';
import { TranslationState, setTranslations } from '@/store/translations/slice';

export const setTranslationsAction = ({ translations, locale, fullTranslationsReady = false }: TranslationState) =>
    (dispatch: AppDispatch) => {
        dispatch(setTranslations({ translations, locale, fullTranslationsReady }));
    };

export const getTranslationsAction = (): AppThunk =>
    async (dispatch, getState) => {
        const { translationState: { locale } } = getState();
        try {
            const response = await getTranslations(locale);
            if (response.status === 200) {
                dispatch(setTranslations({ translations: response.data, locale, fullTranslationsReady: true }));
            }
        } catch (err) {
            return dispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        }
    };
