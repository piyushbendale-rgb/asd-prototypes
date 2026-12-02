import { SecretKey } from '@/enums/SecretKey';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type SecretsState = {
    values: Partial<Record<SecretKey, string>>;
    isLoadingWebsiteSecretKey: boolean;
    isLoadingChargebeeCompanyId: boolean;
}

const initialState: SecretsState = {
    values: {},
    isLoadingWebsiteSecretKey: false,
    isLoadingChargebeeCompanyId: false,
};

const secretsSlice = createSlice({
    name: 'secretsState',
    initialState,
    reducers: {
        setSecret: (state, action: PayloadAction<{ key: SecretKey; value: string }>) => {
            return {
                ...state,
                values: {
                    ...state.values,
                    [action.payload.key]: action.payload.value
                }
            };
        },
        resetSecretsState: () => {
            return initialState;
        },
        setIsLoadingWebsiteSecretKey: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoadingWebsiteSecretKey: action.payload
            };
        },
        setIsLoadingChargebeeCompanyId: (state, action: PayloadAction<boolean>) => {
            return {
                ...state,
                isLoadingChargebeeCompanyId: action.payload
            };
        },
    }
});

export const {
    setSecret,
    resetSecretsState,
    setIsLoadingWebsiteSecretKey,
    setIsLoadingChargebeeCompanyId
} = secretsSlice.actions;
export default secretsSlice;
