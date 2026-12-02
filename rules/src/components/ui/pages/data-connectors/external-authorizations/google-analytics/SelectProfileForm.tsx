import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from '@/components/ui/common/link/Index';
import { AxiosError } from '@/services/api/http/types';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { AccountSummaries, PropertySummary } from '@/models/AccountSummaries';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { getGoogleAnalyticsAudienceAction, setOpenSetProfileDialogAction, toggleSingleConfigurationIsLoadingStateAction } from '@/store/google-analytics-settings-v2/action';
import { Container, NoProfilesContainer, ProfileBox, SectionTitle, Title } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/style/SelectProfileForm.style';

const SelectProfileForm = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const selectedWebsite = useSelectedWebsite();
    const { accountSummaries, currentSiteId } = useAppSelector((state: RootState) => state.googleAnalyticsSettingsV2State);
    const { providers } = useAppSelector((state: RootState) => state.externalAuthorizationsState);
    const { encodedAccessToken } = useAppSelector((state: RootState) => state.insightsState);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const [loadingIds, setLoadingIds] = useState<Set<string>>(new Set());
    const { translations } = useTranslation();

    const handleSubmit = async (propertyId: string, accountId: string) => {
        try {
            setLoadingIds(prevLoadingIds => new Set<string>(prevLoadingIds).add(propertyId));
            const websiteIds = currentSiteId
                ? [currentSiteId]
                : (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.websites?.map(w => w.siteId) ?? []);
            await appDispatch(getGoogleAnalyticsAudienceAction(encodedAccessToken as string, propertyId, accountId, websiteIds, false));
            appDispatch(setOpenSetProfileDialogAction(false));
            appDispatch(toggleSingleConfigurationIsLoadingStateAction(true));
            router.replace(
                router.pathname,
                undefined,
                { shallow: true }
            );
        } catch (err) {
            const wrappedError = err as {
                error?: AxiosError<{
                    type?: string;
                    errorStringSet?: string[];
                }>;
            };

            const axiosError = wrappedError.error;
            const errorType = axiosError?.response?.data?.type ?? '';

            if (errorType.includes('audience/incorrectMembershipDuration')) {
                setDialogErrors([translations.googleAnalyticsConfigurations!.errorIncorrectAudienceSetup]);
            } else if (errorType.includes('audience/audienceNotFound')) {
                setDialogErrors([translations.googleAnalyticsConfigurations!.errorIncorrectNameSetup]);
            } else if (errorType.includes('audience/incorrectIncludeScope')) {
                setDialogErrors([translations.googleAnalyticsConfigurations!.errorIncorrectScopesSetup]);
            }

        } finally {
            setLoadingIds(prevLoadingIds => {
                const newLoadingIds = new Set<string>(prevLoadingIds);
                newLoadingIds.delete(propertyId);
                return newLoadingIds;
            });

        }
    };

    return (
        <Box>
            <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
            {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
            <Container>
                {
                    accountSummaries && accountSummaries.length > 0 ? (
                        <>
                            <Title>{translations.googleAnalyticsConfigurations!.selectAProfileTitle.replace('__websiteId__', selectedWebsite!.name)}</Title>

                            {
                                accountSummaries.map((accountSummary: AccountSummaries) => (
                                    <Box key={accountSummary.Account}>
                                        <SectionTitle>
                                            {accountSummary.DisplayName} (
                                            {accountSummary.Account.split('accounts/')[1]})
                                        </SectionTitle>

                                        {
                                            accountSummary.PropertySummaries?.map((propertySummary: PropertySummary) => (
                                                <ProfileBox key={propertySummary.Property}>
                                                    <Typography>
                                                        <span>{translations.googleAnalyticsConfigurations!.selectProfileSummaryIDLabel}</span> {propertySummary.DisplayName}
                                                    </Typography>
                                                    <SubmitButton
                                                        variant="contained"
                                                        {...(loadingIds.has(propertySummary.Property.split('properties/')[1])
                                                            ? {}
                                                            : { endIcon: <Icons.Add /> }
                                                        )}
                                                        isSaving={loadingIds.has(propertySummary.Property.split('properties/')[1])}
                                                        onClick={() =>
                                                            handleSubmit(
                                                                propertySummary.Property.split('properties/')[1],
                                                                accountSummary.Account.split('accounts/')[1])
                                                        }
                                                    >
                                                        {translations.googleAnalyticsConfigurations!.selectProfileUseThisPropertyButtonLabel}
                                                    </SubmitButton>
                                                </ProfileBox>
                                            )
                                            )
                                        }
                                    </Box>
                                ))
                            }
                        </>
                    ) : (
                        <NoProfilesContainer>
                            <Icons.Google />
                            <Typography>
                                <ReplaceStringKeyword
                                    inputText={translations.googleAnalyticsConfigurations!.selectProfileNoProfileFound}
                                    searchText="__GoogleAnalyticsLink__"
                                >
                                    <Link
                                        href={'https://analytics.google.com/'}
                                        target="_blank"
                                    >
                                        {translations.googleAnalyticsConfigurations!.selectProfileNoProfileGoogleAnalyticsLink}
                                    </Link>
                                </ReplaceStringKeyword>
                            </Typography>
                        </NoProfilesContainer>
                    )
                }
            </Container>
        </Box>
    );
};

export default SelectProfileForm;
