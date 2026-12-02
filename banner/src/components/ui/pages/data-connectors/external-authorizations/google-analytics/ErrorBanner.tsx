import { Box } from '@mui/material';
import React, { ReactNode } from 'react';
import Link from '@/components/ui/common/link/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { reconnectGoogleAuthorizationAction } from '@/store/external-authorizations/action';
import { GoogleAnalyticsInsightsErrorType } from '@/enums/google-analytics-insights-error-type';
import { Container, Title } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/style/ErrorBanner.style';

export const ErrorBanner: React.FC = () => {
    const { translations } = useTranslation();
    const { errorNote } = useAppSelector((state: RootState) => state.insightsState);
    const appDispatch = useAppDispatch();

    const handleAuthRedirect = async () => {
        const authUrl = await appDispatch(reconnectGoogleAuthorizationAction());
        if (authUrl) window.location.href = authUrl.toString();
    };

    // If there is no error note, don't occupy space in the UI
    if (!errorNote) return null;

    const getErrorNote = (): ReactNode => {
        switch (errorNote) {
            case GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_NOT_SET:
            case GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_NAME_INCORRECT:
                return <ReplaceStringKeyword
                    inputText={translations.googleAnalyticsConfigurations!.errorNoteGAAudienceNameIncorrect}
                    searchText='__LINK__'>
                    <Link
                        href={translations.googleAnalyticsConfigurations!.errorNoteGAAudienceNameIncorrectLink}
                        target='_blank'
                        label={translations.googleAnalyticsConfigurations!.errorNoteGAAudienceNameIncorrectLinkText}
                    />
                </ReplaceStringKeyword>;
            case GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_NOT_DETECTED:
                return (
                    <>
                        <Title>{translations.googleAnalyticsConfigurations!.errorNoteGAAudienceNotDetectedTitle}</Title>
                        <ReplaceStringKeyword
                            inputText={translations.googleAnalyticsConfigurations!.errorNoteGAAudienceNotDetected}
                            searchText='__LINK__'>
                            <Link
                                href={translations.googleAnalyticsConfigurations!.errorNoteGAAudienceNotDetectedLink}
                                target='_blank'
                                label={translations.googleAnalyticsConfigurations!.errorNoteGAAudienceNotDetectedLinkText}
                            />
                        </ReplaceStringKeyword>
                    </>
                );

            case GoogleAnalyticsInsightsErrorType.GA_AUTHORIZATION_FAILED:
                return (
                    <ReplaceStringKeyword
                        inputText={translations.googleAnalyticsConfigurations!.errorNoteGAAudienceFailed}
                        searchText='__LINK__'>
                        <Link
                            href={''}
                            onClick={(e) => {
                                e.preventDefault();
                                handleAuthRedirect();
                            }}
                            label={translations.googleAnalyticsConfigurations!.errorNoteGAAudienceFailedLinkText}
                        />
                    </ReplaceStringKeyword>
                );

            case GoogleAnalyticsInsightsErrorType.GA_PROPERTY_ID_REQUIRED:
            case GoogleAnalyticsInsightsErrorType.GA_CONFIG_NOT_FOUND:
                return translations.googleAnalyticsConfigurations!.errorNoteGAConfigNotFound;
            case GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_SCOPE_INCORRECT:
                return <ReplaceStringKeyword
                    inputText={translations.googleAnalyticsConfigurations!.errorNoteGAScopesFailed}
                    searchText='__LINK__'>
                    <Link
                        href={translations.googleAnalyticsConfigurations!.errorNoteGAScopesLink}
                        target='_blank'
                        label={translations.googleAnalyticsConfigurations!.errorNoteGAScopesFailedLinkText}
                    />
                </ReplaceStringKeyword>;
            case GoogleAnalyticsInsightsErrorType.GA_INCORRECT_SCOPES:
                return (
                    <>
                        <ReplaceStringKeyword
                            inputText={translations.googleAnalyticsConfigurations!.errorNoteGAIncorrectScopes}
                            searchText='__LINK__'>
                            <Link
                                href={translations.googleAnalyticsConfigurations!.errorNoteGAIncorrectScopesLink}
                                target='_blank'
                                label={translations.googleAnalyticsConfigurations!.errorNoteGAAudienceNotDetectedLinkText}
                            />
                        </ReplaceStringKeyword>
                        <Link
                            href={''}
                            onClick={(e) => {
                                e.preventDefault();
                                handleAuthRedirect();
                            }}
                            label={translations.googleAnalyticsConfigurations!.errorNoteGAIncorrectScopesReconnectLinkText}
                        />
                    </>
                );
            default:
                return translations.googleAnalyticsConfigurations!.errorNoteGADefault;
        }
    };
    return (
        <Container>
            <Box>{getErrorNote()}</Box>
        </Container>
    );
};
