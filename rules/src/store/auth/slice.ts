import dayjs from 'dayjs';
import { removeCookie, setCookie } from '@/utils/cookie';
import { AuthMFADetails } from '@/models/AuthMfaDetails';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type AuthState = {
    isAuthSuccessful: boolean | null;
    loggedInUser: string | null;
    authUser: { firstName: string, lastName: string, email: string, sub: string } | null;
    encodedFrontToken: string | null;
    isSignInPreviouslyAttempted: boolean
    isSessionRefreshLoading: boolean | null;
    isSignoutLoading: boolean | null;
    authMFADetails: AuthMFADetails | null;
}

const initialState: AuthState = {
    isAuthSuccessful: null, //TODO: Change this later to false once auth is in place
    loggedInUser: null,
    authUser: null,
    encodedFrontToken: null,
    isSignInPreviouslyAttempted: false,
    isSessionRefreshLoading: null,
    isSignoutLoading: null,
    authMFADetails: null
};

const authSlice = createSlice({
    name: 'authState',
    initialState,
    reducers: {
        setAuthState(state, action: PayloadAction<{ isAuthSuccessful: boolean | null; loggedInUser: string | null }>) {
            return {
                ...state,
                isAuthSuccessful: action.payload.isAuthSuccessful,
                loggedInUser: action.payload.loggedInUser
            };
        },
        setIsSessionRefreshLoadingState(state, action: PayloadAction<boolean>) {
            return {
                ...state,
                isSessionRefreshLoading: action.payload
            };
        },
        setIsSignoutLoadingState(state, action: PayloadAction<boolean>) {
            return {
                ...state,
                isSignoutLoading: action.payload
            };
        },
        setEncodeTokenState(state, action: PayloadAction<string>) {
            const decodedToken = JSON.parse(Buffer.from(action.payload as string, 'base64').toString('utf-8'));
            const expiry = dayjs.unix(decodedToken.up.exp).add(2, 'hour').toDate().toUTCString();
            //TODO: Check later if samesite is needed
            // Remove existing cookie across domain levels before setting the updated value
            removeCookie('front-token');
            setCookie('front-token', action.payload, { expires: expiry, secure: true, sameSite: 'Lax' });

            return {
                ...state,
                encodedFrontToken: action.payload,
                authUser: {
                    ...state.authUser,
                    firstName: decodedToken.up.firstName,
                    lastName: decodedToken.up.lastName,
                    email: decodedToken.up.email,
                    sub: decodedToken.up.sub
                }
            };
        },
        setAuthMFADetailsState(state, action: PayloadAction<AuthMFADetails | null>) {
            return {
                ...state,
                authMFADetails: action.payload
            };
        },
    }
});

export const {
    setAuthState,
    setEncodeTokenState,
    setIsSignoutLoadingState,
    setIsSessionRefreshLoadingState,
    setAuthMFADetailsState
} = authSlice.actions;

export default authSlice;
