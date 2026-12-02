import { Box } from '@mui/material';
import React, { ReactNode } from 'react';
import Link from '@/components/ui/common/link/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { reconnectGoogleAuthorizationAction } from '@/store/external-authorizations/action';
import { GoogleAnalyticsInsightsErrorType } from '@/enums/google-analytics-insights-error-type';
import { Container, Title } from '@/components/ui/pages/dashboard/google-analytics-insights/styles/ErrorBanner.style';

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
                    inputText={translations.dashboard!.errorNoteGAAudienceNameIncorrect}
                    searchText='__LINK__'>
                    <Link
                        href={translations.dashboard!.errorNoteGAAudienceNameIncorrectLink}
                        target='_blank'
                        label={translations.dashboard!.errorNoteGAAudienceNameIncorrectLinkText}
                    />
                </ReplaceStringKeyword>;
            case GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_NOT_DETECTED:
                return (
                    <>
                        <Title>{translations.dashboard!.errorNoteGAAudienceNotDetectedTitle}</Title>
                        <ReplaceStringKeyword
                            inputText={translations.dashboard!.errorNoteGAAudienceNotDetected}
                            searchText='__LINK__'>
                            <Link
                                href={translations.dashboard!.errorNoteGAAudienceNotDetectedLink}
                                target='_blank'
                                label={translations.dashboard!.errorNoteGAAudienceNotDetectedLinkText}
                            />
                        </ReplaceStringKeyword>
                    </>
                );

            case GoogleAnalyticsInsightsErrorType.GA_AUTHORIZATION_FAILED:
                return (
                    <ReplaceStringKeyword
                        inputText={translations.dashboard!.errorNoteGAAudienceFailed}
                        searchText='__LINK__'>
                        <Link
                            href={''}
                            onClick={(e) => {
                                e.preventDefault();
                                handleAuthRedirect();
                            }}
                            label={translations.dashboard!.errorNoteGAAudienceFailedLinkText}
                        />
                    </ReplaceStringKeyword>
                );
            case GoogleAnalyticsInsightsErrorType.GA_INCORRECT_SCOPES:
                return (
                    <>
                        <ReplaceStringKeyword
                            inputText={translations.dashboard!.errorNoteGAIncorrectScopes}
                            searchText='__LINK__'>
                            <Link
                                href={translations.dashboard!.errorNoteGAIncorrectScopesLink}
                                target='_blank'
                                label={translations.dashboard!.errorNoteGAAudienceNotDetectedLinkText}
                            />
                        </ReplaceStringKeyword>
                        <Link
                            href={''}
                            onClick={(e) => {
                                e.preventDefault();
                                handleAuthRedirect();
                            }}
                            label={translations.dashboard!.errorNoteGAIncorrectScopesReconnectLinkText}
                        />
                    </>
                );
            case GoogleAnalyticsInsightsErrorType.GA_PROPERTY_ID_REQUIRED:
            case GoogleAnalyticsInsightsErrorType.GA_CONFIG_NOT_FOUND:
                return translations.dashboard!.errorNoteGAConfigNotFound;
            case GoogleAnalyticsInsightsErrorType.GA_AUDIENCE_SCOPE_INCORRECT:
                return <ReplaceStringKeyword
                    inputText={translations.dashboard!.errorNoteGAScopesFailed}
                    searchText='__LINK__'>
                    <Link
                        href={translations.dashboard!.errorNoteGAScopesLink}
                        target='_blank'
                        label={translations.dashboard!.errorNoteGAScopesFailedLinkText}
                    />
                </ReplaceStringKeyword>;
            default:
                return translations.dashboard!.errorNoteGADefault;
        }
    };
    return (
        <Container>
            <Box>{getErrorNote()}</Box>
        </Container>
    );
};
