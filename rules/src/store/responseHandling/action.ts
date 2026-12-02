import { openSnackbarAction } from '@/store/snackbar/action';
import { AxiosError, AxiosResponse } from '@/services/api/http/types';
import { Translations } from '@/store/translations/translation-types';
import { logApplicationExceptionAction } from '@/store/responseHandling/exception-logging-action';

export type ApiError = {
    detail: string;
    errors: Array<{
        detail: string;
        title: string;
        type: string;
        [extension: string]: string;
    }>;
    problems: Array<{
        detail: string;
        title: string;
        type: string;
        [extension: string]: string;
    }>;
    requestId: string;
    title: string;
    type: string;
    versionDetails: {
        core: string;
        http: string;
    };
    api?: string;
};
export type ErrorObject = {
    error: Error | AxiosError;
    messages?: Array<string>;
    action?: () => void;
    showSnackbar?: boolean;
    throwError?: boolean;
    snackbarAction?: 'dismiss' | 'refresh';
    skipErrorCodes?: Array<number>;
};
export type SuccessObject = {
    messages?: Array<string>;
    action?: () => void;
    severity?: 'success' | 'info';
};
export type ProcessedError = {
    error: Error | AxiosError;
    errorStringSet: Array<string>;
};

function extractDynamicExtensions(str: string) {
    if (!str) return [];
    // Regular expression to match placeholders of the format __extension__
    const regex = /__([^_]+)__/g;
    const extensions = [];
    // Find matches and extract extensions
    let match;
    while ((match = regex.exec(str)) !== null) {
        extensions.push(match[1]); // match[1] contains the dynamic value inside __
    }
    return extensions;
}

const prepareServerErrorStringsSet = (apiError: ApiError, translations: Translations): Array<string> | null => {
    const errorStringsSet: Array<string> = [];
    for (const error of apiError.errors || apiError.problems || []) {
        const errorType = error.type;
        let errorMessage = translations.serverErrors[errorType] || error.detail;
        const extensions = extractDynamicExtensions(errorMessage);

        for (const extension of extensions) {
            if (error[extension] !== undefined) errorMessage = errorMessage.replace(`__${extension}__`, error[extension]);
        }

        if (errorMessage) errorStringsSet.push(errorMessage);
    }

    if (errorStringsSet.length === 0 && (apiError.type || apiError.detail || apiError.title))
        errorStringsSet.push(translations.serverErrors[apiError.type] ?? apiError.detail ?? apiError.title);

    return errorStringsSet.length > 0 ? errorStringsSet : null;
};

export const handleErrorAction = (errorObject: ErrorObject) => (dispatch: any, getState: any) => {
    const { translationState } = getState();
    const translations: Translations = translationState.translations;
    let errorStringSet: Array<string> = [];
    let snackbarAction: 'dismiss' | 'refresh' = 'dismiss';

    // eslint-disable-next-line no-console
    console.log('error occurred', errorObject);
    logApplicationExceptionAction(errorObject.error);

    if (errorObject.skipErrorCodes?.includes(Number((errorObject?.error as AxiosError)?.response?.status))) {
        return;
    }

    if (errorObject.error.name !== 'AxiosError') {
        errorStringSet = errorObject.messages
            || [errorObject.error.message];
    } else {
        const error = errorObject.error as AxiosError;
        const errorData = error.response as AxiosResponse;

        if (error?.code === 'ERR_NETWORK') {
            errorStringSet = [translations.application!.error.network];
            snackbarAction = 'refresh';
        } else {
            errorStringSet = errorObject.messages
                || prepareServerErrorStringsSet(errorData.data, translations)
                || [translations.application!.error[errorData.status] || translations.application!.error.genericError];
            snackbarAction = [401, 403].includes(errorData.status) ? 'refresh' : 'dismiss';
        }
    }

    if (errorObject.showSnackbar) dispatch(openSnackbarAction('error', errorStringSet, errorObject.snackbarAction ?? snackbarAction));

    // Custom action for custom error type
    if (errorObject.action) errorObject.action();

    if (errorObject.throwError) {
        throw {
            error: errorObject.error,
            errorStringSet: errorStringSet || []
        } as ProcessedError;
    }
};

export const handleSuccessAction = (successObject: SuccessObject) => (dispatch: any, getState: any) => {
    const { translationState } = getState();
    const translations: Translations = translationState.translations;

    if (successObject.messages) {
        dispatch(openSnackbarAction(
            successObject.severity || 'success',
            successObject.messages || [translations.application!.success.genericMessage]
        ));
    }

    // Custom action
    if (successObject.action) {
        successObject.action();
    }
};
