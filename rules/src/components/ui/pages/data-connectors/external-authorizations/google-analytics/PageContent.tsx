import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import { getProvidersAction, setFormAction } from '@/store/external-authorizations/action';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { getGoogleAnalyticsInsightAction, setEncodedAccessTokenAction } from '@/store/insights/action';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { ErrorBanner } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/ErrorBanner';
import SelectProfileDialog from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/SelectProfileDialog';
import GoogleAnalyticsList from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/GoogleAnalyticsList';
import { TabContentBox } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/style/PageContent.style';
import { getGoogleAnalyticsAccountSummariesAction, getGoogleAnalyticsSettingsV2Action } from '@/store/google-analytics-settings-v2/action';
import GoogleAnalyticsDialog from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/GoogleAnalyticsDialog';
import ManualConfigurationDialog from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/ManualConfigurationDialog';
import ManageRecordIdentifierDialog from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/ManageRecordIdentifierDialog';

const PageContent: React.FC = () => {
    const { isLoading } = useAppSelector((state: RootState) => state.googleAnalyticsSettingsV2State);
    const { isLoading: isLoadingInsights } = useAppSelector((state: RootState) => state.insightsState);
    const { providers, providersLoadFailed, isLoading: isLoadingExternalAuth } = useAppSelector((state: RootState) => state.externalAuthorizationsState);
    const { translations } = useTranslation();
    const selectedWebsite = useSelectedWebsite();
    const router = useRouter();
    const appDispatch = useAppDispatch();

    useEffect(() => {
        const accessToken = router.query.accesstoken;
        if (selectedWebsite.siteId) {
            appDispatch(getProvidersAction(ExternalConnectorTypes.GOOGLE_ANALYTICS));
            appDispatch(getGoogleAnalyticsSettingsV2Action());
            appDispatch(getGoogleAnalyticsInsightAction());
            if (accessToken) {
                appDispatch(setEncodedAccessTokenAction(accessToken as string));
                appDispatch(getGoogleAnalyticsAccountSummariesAction(accessToken as string));
            }

        }
    }, [appDispatch, router, selectedWebsite, translations.externalAuthorizations]);

    useEffect(() => {
        if (
            selectedWebsite.siteId &&
            !isLoadingExternalAuth &&
            !providersLoadFailed &&
            !providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]
        ) {
            appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
        }
    }, [appDispatch, selectedWebsite, isLoadingExternalAuth, providersLoadFailed, providers]);


    return (
        <PageSkeleton
            loading={
                isLoading ||
                isLoadingExternalAuth ||
                (Boolean(router.query.accessToken) && isLoadingInsights)
            }
            type={skeletonType.MARKETING_PAGE_SKELETON} >
            <TabContentBox>
                {
                    providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]
                    && <>
                        <ErrorBanner />
                        <GoogleAnalyticsList />
                    </>
                }
                <SelectProfileDialog />
                <GoogleAnalyticsDialog />
                <ManageRecordIdentifierDialog />
                <ManualConfigurationDialog />
            </TabContentBox>
        </PageSkeleton >
    );
};

export default PageContent;
