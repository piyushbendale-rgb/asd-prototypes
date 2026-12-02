import { FieldMasking } from '@/models/FieldMasking';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { GeneratorSettings } from '@/models/PersonalizationSettingsGeneratorSettings';

export type FormAction =
    | { type: 'FORM_EDITED' }
    | { type: 'FORM_RESETED' }
    | { type: 'OPEN_DISCARD_DIALOG' }
    | { type: 'CLOSE_DISCARD_DIALOG' };

type FormState = {
    edited: boolean;
    openDiscardDialog: boolean;
};

type GeneratorSettingsState = {
    fieldMasking: FieldMasking;
    generatorSettings: GeneratorSettings | null;
    formState: FormState;
};

const initialState: GeneratorSettingsState = {
    fieldMasking: {
        read: {
            fields: 'generatorSettings'
        },
        update: {
            fields: 'generatorSettings',
            updateMask: 'generatorSettings'
        }
    },
    generatorSettings: null,
    formState: {
        edited: false,
        openDiscardDialog: false,
    },
};

const generatorSettingsSlice = createSlice({
    name: 'personalizationSettingsGeneratorSettingsState',
    initialState,
    reducers: {
        setGeneratorSettings: (state, action: PayloadAction<GeneratorSettings>) => {
            return {
                ...state,
                generatorSettings: action.payload
            };
        },
        setFormState: (state, action: PayloadAction<FormAction>) => {
            switch (action.payload.type) {
                case 'FORM_EDITED':
                    return {
                        ...state,
                        formState:
                        {
                            ...state.formState,
                            edited: true
                        }
                    };
                case 'FORM_RESETED':
                    return {
                        ...state, formState:
                        {
                            ...state.formState,
                            edited: false
                        }
                    };
                case 'OPEN_DISCARD_DIALOG':
                    return {
                        ...state, formState:
                        {
                            ...state.formState,
                            edited: true, openDiscardDialog: true
                        }
                    };
                case 'CLOSE_DISCARD_DIALOG':
                    return {
                        ...state, formState:
                        {
                            ...state.formState,
                            openDiscardDialog: false
                        }
                    };
                default:
                    return state;
            }
        }
    }
});

export const {
    setGeneratorSettings,
    setFormState,
} = generatorSettingsSlice.actions;

export default generatorSettingsSlice;
