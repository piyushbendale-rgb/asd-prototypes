import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Translations } from '@/store/translations/translation-types/';

export type TranslationState = {
    translations: Partial<Translations>;
    locale: string;
    fullTranslationsReady? : boolean;
}

const initialState: TranslationState = {
    translations: {} as Partial<Translations>,
    locale: 'en-US',
    fullTranslationsReady: false
};

const TranslationsSlice = createSlice({
    name: 'translationState',
    initialState,
    reducers: {
        setTranslations: (state, action: PayloadAction<TranslationState>) => {
            return {
                ...state,
                translations: action.payload.translations,
                locale: action.payload.locale,
                fullTranslationsReady: action.payload.fullTranslationsReady
            };
        }
    }
});

export const { setTranslations } = TranslationsSlice.actions;
export default TranslationsSlice;
