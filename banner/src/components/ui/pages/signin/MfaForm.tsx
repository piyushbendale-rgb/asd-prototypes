import throttle from 'lodash/throttle';
import { useRouter } from 'next/router';
import { SecretKey } from '@/enums/SecretKey';
import { ErrorMessage, Form, Formik } from 'formik';
import { getCookie, setCookie } from '@/utils/cookie';
import { getUserForIdAction } from '@/store/users/action';
import Icons from '@/components/ui/common/elements/Icons';
import { setLocalStorageItem } from '@/utils/localStorage';
import React, { useEffect, useReducer, useRef } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { getSecretByKeyAction } from '@/store/secrets/action';
import { broadcastMessage } from '@/hooks/useBroadcastChannel';
import { isChurnZeroEnabled } from '@/utils/churnzero/enabled';
import { ProcessedError } from '@/store/responseHandling/action';
import { getTranslationsAction } from '@/store/translations/action';
import { initializeUserFlowAction } from '@/store/user-flow/action';
import { initializeChurnZeroAction } from '@/store/churn-zero/action';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import FormEditedTracker from '@/components/ui/common/form-edited-tracker/Index';
import FormHelperText from '@/components/ui/common/elements/form/FormHelperText';
import { verifyMfaOtpAction, verifyMfaResendOtpAction } from '@/store/auth/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { validationSchema } from '@/components/ui/pages/signin/mfa-otp-validation-schema';
import { ResetSection, ResetOtpInfo } from '@/components/ui/pages/signin/styles/MfaPageContent.style';
import { VerifyNote, SubmitButton, FormControl, StyledInput } from '@/components/ui/pages/signin/styles/MfaForm.style';

const OTP_LENGTH = 6;
const OTP_COOLDOWN_SEC = 60;
const MAX_ATTEMPTS = 5;
const LOCKOUT_SEC = 30 * 60;
// 'molu' is a shortened name for the 'mfa-otp-lock-until' cookie.
const LOCKOUT_COOKIE = 'molu';

const enableUserFlow = process.env.NEXT_PUBLIC_USERFLOW_ENABLE as string;
type FormData = { otp: string };

type RequestState = {
    iSRequestSuccessFul: boolean | null
    signInError: string
    isSaving: boolean;
    attempts: number;
    remainingSeconds: number;
    isResendOtpLocked: boolean;
    isResendOtpError: string;
    isResendOtpSuccess: boolean;
    maxLimit: boolean;
};

type Action =
    | { type: 'SET_MFA_SIGIN_STARTED'; }
    | { type: 'SET_MFA_SIGIN_ERROR'; payload: string }
    | { type: 'SET_MFA_SIGIN_SUCCESS' }
    | { type: 'RESET' }
    | { type: 'START_TIMER'; payload: number }
    | { type: 'TICK' }
    | { type: 'SET_MFA_RESEND_OTP_SUCCESS' }
    | { type: 'SET_MFA_RESEND_OTP_ERROR'; payload: string }
    | { type: 'INCREMENT_ATTEMPT' }
    | { type: 'LOCKOUT' };

const initialState: RequestState = {
    iSRequestSuccessFul: null,
    signInError: '',
    isSaving: false,
    attempts: 0,
    remainingSeconds: OTP_COOLDOWN_SEC,
    isResendOtpLocked: true,
    isResendOtpError: '',
    isResendOtpSuccess: false,
    maxLimit: false
};

function reducer(state: RequestState, action: Action): RequestState {
    switch (action.type) {
        case 'SET_MFA_SIGIN_STARTED':
            return { ...state, isSaving: true };
        case 'SET_MFA_SIGIN_SUCCESS':
            return { ...state, isSaving: true, iSRequestSuccessFul: true };
        case 'SET_MFA_SIGIN_ERROR':
            return { ...state, isSaving: false, signInError: action.payload, isResendOtpSuccess: false };
        case 'START_TIMER':
            return {
                ...state,
                remainingSeconds: action.payload,
                isResendOtpLocked: true,
                isResendOtpError: ''
            };
        case 'TICK': {
            const nextRemaining = Math.max(0, state.remainingSeconds - 1);
            return {
                ...state,
                remainingSeconds: nextRemaining,
                isResendOtpLocked: nextRemaining > 0,
                isResendOtpSuccess: nextRemaining > 0 ? state.isResendOtpSuccess : false,
                maxLimit: nextRemaining > 0 ? state.maxLimit : false
            };
        };
        case 'INCREMENT_ATTEMPT':
            return { ...state, attempts: state.attempts + 1 };
        case 'LOCKOUT':
            return {
                ...state,
                attempts: 0,
                isResendOtpLocked: true,
                isResendOtpSuccess: false,
                isResendOtpError: '',
                maxLimit: true
            };
        case 'SET_MFA_RESEND_OTP_SUCCESS':
            return { ...state, isResendOtpSuccess: true, signInError: '', isResendOtpError: '' };
        case 'SET_MFA_RESEND_OTP_ERROR':
            return { ...state, isResendOtpError: action.payload, isResendOtpSuccess: false, signInError: '' };
        default: //RESET state
            return initialState;
    }
}

const MfaForm: React.FC = () => {
    const router = useRouter();
    const { callbackUrl } = router.query;
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [state, dispatch] = useReducer(reducer, initialState);
    const { authMFADetails } = useAppSelector((state: RootState) => state.authState);
    const stateRef = useRef(state);
    useEffect(() => {
        stateRef.current = state;
    }, [state]);
    const { isSaving, signInError, isResendOtpError, isResendOtpSuccess, maxLimit, isResendOtpLocked } = state;
    const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const startTimer = (seconds: number) => {
        dispatch({ type: 'START_TIMER', payload: seconds });
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
            dispatch({ type: 'TICK' });
        }, 1000);
    };

    useEffect(() => {
        const lockUntil = Number(getCookie(LOCKOUT_COOKIE));
        if (lockUntil && lockUntil > Date.now()) {
            const remaining = Math.ceil((lockUntil - Date.now()) / 1000);
            dispatch({ type: 'LOCKOUT' });
            startTimer(remaining);
        } else {
            startTimer(OTP_COOLDOWN_SEC);
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    const resendOtp = useRef(
        throttle(async () => {
            try {
                const nextAttempts = stateRef.current.attempts + 1;
                if (nextAttempts >= MAX_ATTEMPTS) {
                    const lockUntil = Date.now() + LOCKOUT_SEC * 1000;
                    setCookie(LOCKOUT_COOKIE, lockUntil.toString(), { expires: new Date(lockUntil).toUTCString(), secure: true, sameSite: 'Lax' });
                    dispatch({ type: 'LOCKOUT' });
                    startTimer(LOCKOUT_SEC);
                    return;
                }
                dispatch({ type: 'INCREMENT_ATTEMPT' });
                await appDispatch(verifyMfaResendOtpAction());
                dispatch({ type: 'SET_MFA_RESEND_OTP_SUCCESS' });
                startTimer(OTP_COOLDOWN_SEC);
            } catch (e) {
                const { errorStringSet } = e as ProcessedError;
                dispatch({
                    type: 'SET_MFA_SIGIN_ERROR',
                    payload: errorStringSet?.[0]
                        || translations.signIn!.mfaVerificationCodeError
                });
            }
        }, OTP_COOLDOWN_SEC * 1000, { trailing: false })
    ).current;

    const focusInput = (index: number) => {
        inputRefs.current[index]?.focus();
        inputRefs.current[index]?.select();
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            dispatch({ type: 'SET_MFA_SIGIN_STARTED' });
            const userId = await appDispatch(verifyMfaOtpAction(formData.otp));
            if (!userId) return;
            await appDispatch(getUserForIdAction(Number(userId)));
            await appDispatch(getTranslationsAction());
            setLocalStorageItem('SignedIn', true);
            broadcastMessage('SUCCESSFUL_SIGNIN');
            dispatch({ type: 'SET_MFA_SIGIN_SUCCESS' });
            await appDispatch(getSecretByKeyAction(SecretKey.SERVICE_PLANS_CHARGEBEE_COMPANY_ID));
            if (enableUserFlow === 'true') appDispatch(initializeUserFlowAction('SIGN_IN'));
            if (isChurnZeroEnabled()) appDispatch(initializeChurnZeroAction('MFA_SIGN_IN'));
            router.replace(decodeURIComponent(callbackUrl as string ?? '/'));
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            dispatch({
                type: 'SET_MFA_SIGIN_ERROR',
                payload: errorStringSet?.[0]
                    || translations.signIn!.mfaVerificationCodeError
            });
        }
    };

    const initialValues: FormData = {
        otp: ''
    };

    return (
        <>
            <Box sx={{ display: 'block' }}>
                <VerifyNote isError={Boolean(signInError) || Boolean(isResendOtpError)}>
                    {signInError
                        && <span>{signInError}</span>}
                    {isResendOtpError && <span>{isResendOtpError}</span>}
                    {isResendOtpSuccess && (
                        <span>
                            {translations.signIn!
                                .mfaVerificationCodeBannerText.replace(
                                    '__CODETYPE__',
                                    authMFADetails?.mfaType ?? ''
                                )}
                        </span>
                    )}
                </VerifyNote>
                <Formik
                    validateOnChange={true}
                    onSubmit={handleSubmit}
                    initialValues={initialValues}
                    validationSchema={validationSchema(translations)}
                >
                    {({ values, setFieldValue, setFieldTouched, errors, touched }) => (
                        <Form>
                            {/* Dialog Body */}
                            <Box data-dialog='body'>
                                <Box>
                                    <FormControl>
                                        <label htmlFor='otp'>
                                            {translations.signIn!.mfaVerificationOtpLabelText}
                                        </label>
                                        <Box display='flex' gap={1}>
                                            {Array.from({ length: OTP_LENGTH }).map((_, index) => (
                                                <StyledInput
                                                    key={index}
                                                    inputRef={(el) => (inputRefs.current[index] = el)}
                                                    value={values.otp[index] || ''}
                                                    onChange={(e) => {
                                                        const char = e.target.value.replace(/\D/g, '').slice(-1);
                                                        if (!char) return;
                                                        const otpArray = values.otp.split('');
                                                        otpArray[index] = char;
                                                        setFieldValue('otp', otpArray.join(''));
                                                        if (index < OTP_LENGTH - 1) focusInput(index + 1);
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Backspace') {
                                                            e.preventDefault();
                                                            const otpArray = values.otp.split('');
                                                            otpArray[index] = '';
                                                            setFieldValue('otp', otpArray.join(''));
                                                            if (index > 0) focusInput(index - 1);
                                                        }
                                                        if (e.key === 'ArrowLeft' && index > 0) focusInput(index - 1);
                                                        if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1)
                                                            focusInput(index + 1);
                                                    }}
                                                    onPaste={(e) => {
                                                        e.preventDefault();

                                                        const pasted = e.clipboardData
                                                            .getData('text')
                                                            .replace(/\D/g, '')
                                                            .slice(0, OTP_LENGTH);

                                                        setFieldValue('otp', pasted, true);
                                                        setFieldTouched('otp', true, false);
                                                    }}
                                                    onBlur={() => setFieldTouched('otp', true)}
                                                    inputProps={{
                                                        maxLength: 1,
                                                        inputMode: 'numeric',
                                                        pattern: '[0-9]*',
                                                        'aria-label': `OTP digit ${index + 1}`
                                                    }}
                                                />
                                            ))}
                                        </Box>
                                        <FormHelperText error sx={{ mt: 1, minHeight: 20 }}>
                                            {errors.otp && touched.otp && <ErrorMessage name='otp' />}
                                        </FormHelperText>
                                    </FormControl>
                                </Box>
                            </Box>
                            {/* Dialog Action */}
                            <Box data-dialog='action'>
                                <SubmitButton
                                    isSaving={isSaving}
                                >
                                    <Box>
                                        {translations.signIn!.mfaVerificationButtonText}
                                    </Box>
                                </SubmitButton>
                            </Box>
                            <FormEditedTracker
                                formEdited={() => dispatch({ type: 'RESET' })}
                                enableHandleFormEdited={false} />
                            <ResetSection>
                                <Typography>
                                    {translations.signIn!.mfaVerificationCodeResentText}
                                </Typography>
                                <Button
                                    size='small'
                                    variant='text'
                                    disabled={isResendOtpLocked}
                                    onClick={() => {
                                        resendOtp();
                                        setFieldValue('otp', '');
                                    }}
                                    endIcon={<Icons.RefreshOutlined />}
                                >
                                    {translations.signIn!.mfaVerificationCodeResentTextLink}
                                </Button>
                            </ResetSection>
                            <ResetOtpInfo>
                                {isResendOtpLocked
                                    && !maxLimit
                                    && translations.signIn!
                                        .mfaVerificationOtpResendAvailable.replace(
                                            '__OTPSEC__',
                                            state.remainingSeconds.toString()
                                        )}
                                {maxLimit && translations.signIn!.mfaVerificationOtpResendLimit}
                            </ResetOtpInfo>
                        </Form>
                    )}
                </Formik>
            </Box>
        </>
    );
};

export default MfaForm;
