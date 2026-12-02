import { useRouter } from 'next/router';
import React, { useReducer } from 'react';
import { SecretKey } from '@/enums/SecretKey';
import { getSafeCallbackPath } from '@/utils/url';
import { signInAction } from '@/store/auth/action';
import { ErrorMessage, Form, Formik } from 'formik';
import LoginProviderType from '@/enums/login-provider';
import { useAppDispatch, useTranslation } from '@/store';
import { getUserForIdAction } from '@/store/users/action';
import Icons from '@/components/ui/common/elements/Icons';
import { setLocalStorageItem } from '@/utils/localStorage';
import Box from '@/components/ui/common/elements/layout/Box';
import { isUserflowEnabled } from '@/utils/userflow/enabled';
import { getSecretByKeyAction } from '@/store/secrets/action';
import { broadcastMessage } from '@/hooks/useBroadcastChannel';
import { isChurnZeroEnabled } from '@/utils/churnzero/enabled';
import { ProcessedError } from '@/store/responseHandling/action';
import { initializeUserFlowAction } from '@/store/user-flow/action';
import { getTranslationsAction } from '@/store/translations/action';
import { initializeChurnZeroAction } from '@/store/churn-zero/action';
import TextField from '@/components/ui/common/elements/input/TextField';
import FormEditedTracker from '@/components/ui/common/form-edited-tracker/Index';
import { validationSchema } from '@/components/ui/pages/signin/validation-schema';
import { GoogleButton } from '@/components/ui/pages/signin/styles/SigninPageContent.style';
import { FormError, SubmitButton, FormControl } from '@/components/ui/pages/signin/styles/SigninForm.style';

type FormData = { userEmail: string, userPassword: string };

type RequestState = {
    iSRequestSuccessFul: boolean | null
    signInError: string
    isSaving: boolean;
};

type Action =
    | { type: 'SET_SIGIN_STARTED'; }
    | { type: 'SET_SIGIN_ERROR'; payload: string }
    | { type: 'SET_SIGIN_SUCCESS' }
    | { type: 'RESET' };

const initialState: RequestState = {
    iSRequestSuccessFul: null,
    signInError: '',
    isSaving: false,
};

function reducer(state: RequestState, action: Action): RequestState {
    switch (action.type) {
        case 'SET_SIGIN_STARTED':
            return { ...state, isSaving: true };
        case 'SET_SIGIN_SUCCESS':
            return { ...state, isSaving: true, iSRequestSuccessFul: true };
        case 'SET_SIGIN_ERROR':
            return { ...state, isSaving: false, signInError: action.payload };
        default: //RESET state
            return initialState;
    }
}

const SigninForm: React.FC = () => {
    const router = useRouter();
    const { callbackUrl } = router.query;
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [state, dispatch] = useReducer(reducer, initialState);
    const { isSaving, signInError } = state;

    const handleSubmit = async (formData: FormData) => {
        try {
            dispatch({ type: 'SET_SIGIN_STARTED' });
            const userId = await appDispatch(signInAction(formData.userEmail, formData.userPassword));

            // MFA flow: signInAction returns undefined when MFA is required; PageContent will swap to the OTP screen.
            if (!userId) return;

            await appDispatch(getUserForIdAction(Number(userId)));
            await appDispatch(getTranslationsAction());
            setLocalStorageItem('SignedIn', true);
            broadcastMessage('SUCCESSFUL_SIGNIN');
            dispatch({ type: 'SET_SIGIN_SUCCESS' });
            await appDispatch(getSecretByKeyAction(SecretKey.SERVICE_PLANS_CHARGEBEE_COMPANY_ID));
            if (isUserflowEnabled()) appDispatch(initializeUserFlowAction('SIGN_IN'));
            if (isChurnZeroEnabled()) appDispatch(initializeChurnZeroAction('SIGN_IN'));
            router.replace(getSafeCallbackPath(callbackUrl as string | undefined, window.location.origin));
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            dispatch({
                type: 'SET_SIGIN_ERROR',
                payload: errorStringSet?.[0] || translations.signIn!.SignInError
            });
        }
    };
    const handleGoogleLogin = () => {
        window.location.href = `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/oidc/login/${LoginProviderType.GOOGLE}`;
    };

    const initialValues: FormData = {
        userEmail: '',
        userPassword: '',
    };

    return (
        <>
            <Formik
                validateOnBlur={true}
                validateOnChange={false}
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
                                    <label htmlFor='userEmail'>
                                        {translations.signIn!.signInEmailLabel}
                                    </label>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        id='userEmail'
                                        name='userEmail'
                                        variant='outlined'
                                        value={values.userEmail}
                                        onChange={handleChange}
                                        onBlur={() => setFieldTouched('userEmail', true)}
                                        placeholder={translations.signIn!.signInEmailPlaceholder}
                                        error={
                                            (errors.userEmail && touched.userEmail) ||
                                            false
                                        }
                                        helperText={<ErrorMessage name='userEmail' />}
                                    />
                                </FormControl>
                                <FormControl>
                                    <label htmlFor='userPassword'>
                                        {translations.signIn!.signInPasswordLabel}
                                    </label>
                                    <TextField
                                        fullWidth
                                        size='small'
                                        id='userPassword'
                                        name='userPassword'
                                        type='password'
                                        variant='outlined'
                                        value={values.userPassword}
                                        onChange={handleChange}
                                        onBlur={() => setFieldTouched('userPassword', true)}
                                        placeholder={translations.signIn!.signInPasswordPlaceholder}
                                        error={
                                            (errors.userPassword && touched.userPassword) ||
                                            false
                                        }
                                        helperText={<ErrorMessage name='userPassword' />}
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
                                    {translations.signIn!.signInButtonText}
                                </Box>
                            </SubmitButton>
                        </Box>
                        <FormEditedTracker
                            formEdited={() => dispatch({ type: 'RESET' })}
                            enableHandleFormEdited={false} />
                    </Form>
                )}
            </Formik>
            <GoogleButton
                startIcon={<Icons.GoogleIcon />}
                onClick={handleGoogleLogin}
            >
                {translations.signIn!.signInGoogleButtonText}
            </GoogleButton>
            <FormError>
                {
                    signInError.length > 0
                    && <span>{signInError}</span>
                }
            </FormError>
        </>
    );
};

export default SigninForm;
