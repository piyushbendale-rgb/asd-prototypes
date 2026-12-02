import { Box } from '@mui/material';
import React, { ReactNode } from 'react';
import Link from '@/components/ui/common/link/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { reconnectGoogleAuthorizationAction } from '@/store/external-authorizations/action';
import { GoogleAnalyticsInsightsErrorType } from '@/enums/google-analytics-insights-error-type';
import { Container, Title } from '@/components/ui/pages/insights-reports/google-analytics-insights/styles/ErrorBanner.style';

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
                    inputText={translations.googleAnalyticsInsightsReport!.errorNoteGAAudienceNameIncorrect}
                    searchText='__LINK__'>
                    <Link
                        href={translations.googleAnalyticsInsightsReport!.errorNoteGAAudienceNameIncorrectLink}
                        target='_blank'
                        label={translations.googleAnalyticsInsightsReport!.errorNoteGAAudienceNameIncorrectLinkText}
                    />
                </ReplaceStringKeyword>;
            case GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_NOT_DETECTED:
                return (
                    <>
                        <Title>{translations.googleAnalyticsInsightsReport!.errorNoteGAAudienceNotDetectedTitle}</Title>
                        <ReplaceStringKeyword
                            inputText={translations.googleAnalyticsInsightsReport!.errorNoteGAAudienceNotDetected}
                            searchText='__LINK__'>
                            <Link
                                href={translations.googleAnalyticsInsightsReport!.errorNoteGAAudienceNotDetectedLink}
                                target='_blank'
                                label={translations.googleAnalyticsInsightsReport!.errorNoteGAAudienceNotDetectedLinkText}
                            />
                        </ReplaceStringKeyword>
                    </>
                );

            case GoogleAnalyticsInsightsErrorType.GA_AUTHORIZATION_FAILED:
                return (
                    <ReplaceStringKeyword
                        inputText={translations.googleAnalyticsInsightsReport!.errorNoteGAAudienceFailed}
                        searchText='__LINK__'>
                        <Link
                            href={''}
                            onClick={(e) => {
                                e.preventDefault();
                                handleAuthRedirect();
                            }}
                            label={translations.googleAnalyticsInsightsReport!.errorNoteGAAudienceFailedLinkText}
                        />
                    </ReplaceStringKeyword>
                );

            case GoogleAnalyticsInsightsErrorType.GA_INCORRECT_SCOPES:
                return (
                    <>
                        <ReplaceStringKeyword
                            inputText={translations.googleAnalyticsInsightsReport!.errorNoteGAIncorrectScopes}
                            searchText='__LINK__'>
                            <Link
                                href={translations.googleAnalyticsInsightsReport!.errorNoteGAIncorrectScopesLink}
                                target='_blank'
                                label={translations.googleAnalyticsInsightsReport!.errorNoteGAAudienceNotDetectedLinkText}
                            />
                        </ReplaceStringKeyword>
                        <Link
                            href={''}
                            onClick={(e) => {
                                e.preventDefault();
                                handleAuthRedirect();
                            }}
                            label={translations.googleAnalyticsInsightsReport!.errorNoteGAIncorrectScopesReconnectLinkText}
                        />
                    </>
                );

            case GoogleAnalyticsInsightsErrorType.GA_PROPERTY_ID_REQUIRED:
            case GoogleAnalyticsInsightsErrorType.GA_CONFIG_NOT_FOUND:
                return translations.googleAnalyticsInsightsReport!.errorNoteGAConfigNotFound;

            case GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_SCOPE_INCORRECT:
                return <ReplaceStringKeyword
                    inputText={translations.googleAnalyticsInsightsReport!.errorNoteGAScopesFailed}
                    searchText='__LINK__'>
                    <Link
                        href={translations.googleAnalyticsInsightsReport!.errorNoteGAScopesLink}
                        target='_blank'
                        label={translations.googleAnalyticsInsightsReport!.errorNoteGAScopesFailedLinkText}
                    />
                </ReplaceStringKeyword>;
            default:
                return translations.googleAnalyticsInsightsReport!.errorNoteGADefault;
        }
    };
    return (
        <Container>
            <Box>{getErrorNote()}</Box>
        </Container>
    );
};
