import React, { useReducer, useState } from 'react';
import { ErrorMessage, Form, Formik } from 'formik';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { resetPasswordAction } from '@/store/auth/action';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import FormEditedTracker from '@/components/ui/common/form-edited-tracker/Index';
import { validationSchema } from '@/components/ui/pages/forgot-password/validation-schema';
import { BackButton, FormSuccessAndError, SubmitButton, FormControl } from '@/components/ui/pages/forgot-password/styles/ForgotPasswordForm.style';

type FormData = { email: string };

type RequestState = {
    isRequestSuccessFull: boolean | null
    emailSentError: string
    inProcess: boolean;
};

type Action =
    | { type: 'SET_EMAIL_SEND_STARTED'; }
    | { type: 'SET_EMAIL_ERROR'; payload: string }
    | { type: 'SET_EMAIL_SEND_SUCCESS' }
    | { type: 'RESET' };

const initialState: RequestState = {
    isRequestSuccessFull: null,
    emailSentError: '',
    inProcess: false,
};

function reducer(state: RequestState, action: Action): RequestState {
    switch (action.type) {
        case 'SET_EMAIL_SEND_STARTED':
            return { ...state, inProcess: true };
        case 'SET_EMAIL_SEND_SUCCESS':
            return { ...state, inProcess: false, isRequestSuccessFull: true };
        case 'SET_EMAIL_ERROR':
            return { ...state, inProcess: false, emailSentError: action.payload };
        default: //RESET state
            return initialState;
    }
}

const ForgotPasswordForm: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [state, dispatch] = useReducer(reducer, initialState);
    const { isRequestSuccessFull, inProcess, emailSentError } = state;
    const [submittedEmail, setSubmittedEmail] = useState('');

    const handleSubmit = async (FormData: FormData) => {
        try {
            dispatch({ type: 'SET_EMAIL_SEND_STARTED' });
            await (appDispatch(resetPasswordAction(FormData.email)));
            dispatch({ type: 'SET_EMAIL_SEND_SUCCESS' });
            setSubmittedEmail(FormData.email);
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;

            dispatch({
                type: 'SET_EMAIL_ERROR',
                payload: errorStringSet?.[0] || translations.forgotPassword!.forgotPasswordError
            });
        }
    };

    const initialValues: FormData = {
        email: '',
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
                                    <label htmlFor='email'>
                                        {translations.forgotPassword!.forgotPasswordEmailLabel}
                                    </label>
                                    <TextField
                                        fullWidth
                                        id='email'
                                        name='email'
                                        size='small'
                                        autoFocus={true}
                                        variant='outlined'
                                        value={values.email}
                                        onChange={(e) => handleChange(e)}
                                        onBlur={() => setFieldTouched('email', true)}
                                        placeholder={translations.forgotPassword!.forgotPasswordEmailPlaceholder}
                                        error={
                                            (errors.email && touched.email) ||
                                            false
                                        }
                                        helperText={<ErrorMessage name='email' />}
                                    />
                                </FormControl>
                            </Box>
                        </Box>
                        {/* Dialog Action */}
                        <Box data-dialog='action'>
                            <SubmitButton
                                isSaving={inProcess}
                            >
                                <Box>
                                    {translations.forgotPassword!.forgotPasswordButtonText}
                                </Box>
                            </SubmitButton>
                        </Box>
                        <FormEditedTracker
                            formEdited={() => { dispatch({ type: 'RESET' }); }}
                            enableHandleFormEdited={false} />
                    </Form>
                )}
            </Formik>
            <BackButton>
                <Button
                    disableRipple
                    variant='text'
                    href='/signin'
                >
                    {translations.forgotPassword!.forgotPasswordBackToLoginText}
                </Button>
            </BackButton>
            <FormSuccessAndError>
                {isRequestSuccessFull && !emailSentError &&
                    <Box>
                        <Icons.CheckCircleOutline />
                        {translations.forgotPassword!.forgotPasswordSucessMessage.replace('__MAIL__', submittedEmail)}
                    </Box>
                }
                {emailSentError.length > 0 && <span>{emailSentError}</span>}
            </FormSuccessAndError>
        </>
    );
};

export default ForgotPasswordForm;
