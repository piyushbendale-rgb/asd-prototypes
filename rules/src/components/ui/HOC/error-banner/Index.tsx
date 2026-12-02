import React, { ReactNode } from 'react';
import { useTranslation } from '@/store';
import ErrorBannerCommon from '@/components/ui/common/error-banner/Index';

// HOC to add static translations
const withStaticTranslations = () => {
    const EnhancedComponent: React.FC<
        {
            messages: Array<string> | ReactNode[]
        }
    > = (
        {
            messages,
        }
    ) => {
            const { translations } = useTranslation();

            // Pass both static and dynamic props
            return <ErrorBannerCommon
                messages={messages}
                seeMoreButtonLabel={translations.application!.button.seeMoreLabel}
                responseDialogTitle={translations.application!.errorFramework.errorDialogTitle}
                responseDialogDismissButtonLabel={translations.application!.errorFramework.responseDialogDismissButtonLabel}
                multipleErrorMessageString={translations.application!.error.multipleErrors}
                prefixErrorText={translations.application!.errorFramework.prefixErrorText}
            />;
        };

    // Set display name for the HOC
    EnhancedComponent.displayName = 'ErrorBanner';
    return EnhancedComponent;
};

// Usage of the HOC with ErrorBanner
const ErrorBanner = withStaticTranslations();
export default ErrorBanner;
