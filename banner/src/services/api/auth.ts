import { post } from '@/services/api/http';
import { AuthMFADetails } from '@/models/AuthMfaDetails';
import { AxiosResponse, Data } from '@/services/api/http/types';
import { VerifyMfaOtpRequest, VerifyMfaOtpResponse, VerifyMfaResendOtpRequest, VerifyMfaResendOtpResponse } from '@/dto/auth-mfa-details';

// TODO: Split this file for pre auth and post auth APIs into separate files

export const signIn = async (email: string, password: string): Promise<AxiosResponse<{ userId: string } | AuthMFADetails>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/user/signin`;
        const response = await post(url, { email, password });
        return response;
    } catch (error) {
        throw error;
    }
};

export const signOut = async (): Promise<AxiosResponse<any> | any> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/user/signout`;
        const response = await post(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const changePassword = async (data: { newPassword: string; token: string; }): Promise<AxiosResponse<any> | any> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/user/change-password`;
        const response = await post(url, data);
        return response;
    } catch (error) {
        throw error;
    }
};

export const resetPassword = async (data: Data): Promise<AxiosResponse<any> | any> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/user/reset-password`;
        const response = await post(url, data);
        return response;
    } catch (error) {
        throw error;
    }
};

export const refreshSession = async (): Promise<AxiosResponse<any> | any> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/session/refresh`;
        const response = await post(url);
        return response;
    } catch (error) {
        throw error;
    }
};

export const signupRequest = async (data: Data): Promise<AxiosResponse<any> | any> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/user/signup-request`;
        const response = await post(url, data);
        return response;
    } catch (error) {
        throw error;
    }
};

export const signupConfirm = async (data: { password: string; token: string; }): Promise<AxiosResponse<any> | any> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/user/signup-confirm`;
        const response = await post(url, data);
        return response;
    } catch (error) {
        throw error;
    }
};

export const verifyMfaOtp = async (data: VerifyMfaOtpRequest): Promise<AxiosResponse<VerifyMfaOtpResponse>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/user/mfa/verify-otp`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};

export const verifyMfaResendOtp = async (data: VerifyMfaResendOtpRequest): Promise<AxiosResponse<VerifyMfaResendOtpResponse>> => {
    try {
        const url: string = `${process.env.NEXT_PUBLIC_AUTH_API_BASE_URL}/user/mfa/resend-otp`;
        const response = await post(url, { ...data });
        return response;
    } catch (error) {
        throw error;
    }
};
