import React, { ReactNode } from 'react';
import ResponseContainer from '@/components/ui/common/response-container/Index';
import { ErrorAlert } from '@/components/ui/common/error-banner/styles/Index.style';

const ErrorBanner: React.FC<
    {
        messages: Array<string> | ReactNode[],
        seeMoreButtonLabel: string,
        responseDialogTitle: string,
        responseDialogDismissButtonLabel: string,
        multipleErrorMessageString: string,
        prefixErrorText: string
    }
> = (
    {
        messages,
        seeMoreButtonLabel,
        responseDialogTitle,
        responseDialogDismissButtonLabel,
        multipleErrorMessageString,
        prefixErrorText
    }
) => {
        return (
            <ErrorAlert data-automationtestid='error-alert'>
                <ResponseContainer
                    messages={messages}
                    seeMoreButtonLabel={seeMoreButtonLabel}
                    responseDialogTitle={responseDialogTitle}
                    severity='error'
                    responseDialogDismissButtonLabel={responseDialogDismissButtonLabel}
                    multipleErrorMessageString={multipleErrorMessageString}
                    prefixErrorText={prefixErrorText}
                />
            </ErrorAlert>
        );
    };

export default ErrorBanner;
