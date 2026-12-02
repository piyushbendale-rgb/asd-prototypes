import { setFormState, FormAction } from '@/store/hybrid-search/slice';

export const setFormAction = (formAction: FormAction) =>
    (dispatch: any) => {
        dispatch(setFormState(formAction));
    };
