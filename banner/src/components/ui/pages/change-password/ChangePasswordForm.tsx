import { useRouter } from 'next/router';
import React, { useReducer } from 'react';
import { ErrorMessage, Form, Formik } from 'formik';
import { useAppDispatch, useTranslation } from '@/store';
import { changePasswordAction } from '@/store/auth/action';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import TextField from '@/components/ui/common/elements/input/TextField';
import FormEditedTracker from '@/components/ui/common/form-edited-tracker/Index';
import { validationSchema } from '@/components/ui/pages/change-password/validation-schema';
import { FormError, SubmitButton, FormControl } from '@/components/ui/pages/change-password/styles/ChangePasswordForm.style';

type FormData = { password: string, repeatPassword: string };

type RequestState = {
    iSRequestSuccessFul: boolean | null
    passwordSetError: string
    isSaving: boolean;
};

type Action =
    | { type: 'SET_PASSWORD_SAVE_STARTED'; }
    | { type: 'SET_PASSWORD_SAVE_ERROR'; payload: string }
    | { type: 'SET_PASSWORD_SAVE_SUCCESS' }
    | { type: 'RESET' };

const initialState: RequestState = {
    iSRequestSuccessFul: null,
    passwordSetError: '',
    isSaving: false,
};

function reducer(state: RequestState, action: Action): RequestState {
    switch (action.type) {
        case 'SET_PASSWORD_SAVE_STARTED':
            return { ...state, isSaving: true };
        case 'SET_PASSWORD_SAVE_SUCCESS':
            return { ...state, isSaving: true, iSRequestSuccessFul: true };
        case 'SET_PASSWORD_SAVE_ERROR':
            return { ...state, isSaving: false, passwordSetError: action.payload };
        default: //RESET state
            return initialState;
    }
}

const ChangePasswordForm: React.FC = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [state, dispatch] = useReducer(reducer, initialState);
    const { isSaving, passwordSetError } = state;

    const handleSubmit = async (formData: FormData) => {
        try {
            dispatch({ type: 'SET_PASSWORD_SAVE_STARTED' });
            await appDispatch(changePasswordAction(formData.password, router.query.token as string));
            dispatch({ type: 'SET_PASSWORD_SAVE_SUCCESS' });
            //TODO: We should show some success message to user to show if password change is successful.
            router.push('/signin'); //TODO: Once we show success message then add 300ms of delay before redirec.
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;

            dispatch({
                type: 'SET_PASSWORD_SAVE_ERROR',
                payload: errorStringSet?.[0] || translations.changePassword!.changePasswordError
            });
        }
    };

    const initialValues: FormData = {
        password: '',
        repeatPassword: ''
    };

    return (
        <>
            <Formik
                validateOnBlur={true}
                onSubmit={handleSubmit}
                initialValues={initialValues}
                validationSchema={validationSchema(translations)}
            >
                {({ errors, values, touched, handleChange, setFieldTouched }) => (
                    <Form method="post">
                        {/* Dialog Body */}
                        <Box data-dialog='body'>
                            <Box>
                                <FormControl>
                                    <label htmlFor='password'>
                                        {translations.changePassword!.changePasswordLabel}
                                    </label>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        id='password'
                                        name='password'
                                        type='password'
                                        autoFocus={true}
                                        variant='outlined'
                                        value={values.password}
                                        onChange={handleChange}
                                        onBlur={() => setFieldTouched('password')}
                                        placeholder={translations.changePassword!.changePasswordPlaceholder}
                                        error={
                                            (errors.password && touched.password) ||
                                            false
                                        }
                                        helperText={<ErrorMessage name='password' />}
                                    />
                                </FormControl>
                                <FormControl>
                                    <label htmlFor='repeatPassword'>
                                        {translations.changePassword!.changePasswordRepeatLabel}
                                    </label>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        type='password'
                                        autoFocus={true}
                                        variant='outlined'
                                        id='repeatPassword'
                                        name='repeatPassword'
                                        onChange={handleChange}
                                        value={values.repeatPassword}
                                        onBlur={() => setFieldTouched('repeatPassword')}
                                        placeholder={translations.changePassword!.changePasswordRepeatPlaceholder}
                                        error={
                                            (errors.repeatPassword && touched.repeatPassword) ||
                                            false
                                        }
                                        helperText={<ErrorMessage name='repeatPassword' />}
                                    />
                                </FormControl>
                            </Box>
                        </Box>
                        {/* Dialog Action */}
                        <Box data-dialog="action">
                            <SubmitButton
                                isSaving={isSaving}
                            >
                                <Box>
                                    {translations.changePassword!.changePasswordButtonText}
                                </Box>
                            </SubmitButton>
                        </Box>
                        <FormEditedTracker
                            formEdited={() => dispatch({ type: 'RESET' })}
                            enableHandleFormEdited={false} />
                    </Form>
                )}
            </Formik>
            <FormError>{passwordSetError.length > 0 && <span>{passwordSetError}</span>}</FormError>
        </>
    );
};

export default ChangePasswordForm;
