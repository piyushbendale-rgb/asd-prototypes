import { useRouter } from 'next/router';
import { ReportName } from '@/enums/report-name';
import CurrencyCode from '@/enums/currency-list';
import React, { useEffect, useState } from 'react';
import { setBreadcrumbsAction } from '@/store/page/action';
import Liveboard from '@/components/ui/common/liveboard/Index';
import FeaturePermissionName from '@/enums/feature-permission-name';
import { init, AuthType, AuthStatus } from '@thoughtspot/visual-embed-sdk';
import AuthExpiry from '@/components/ui/pages/search-reports/auto-complete/AuthExpiry';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { initTsConfigAction, setReportingViewStateAction } from '@/store/reporting-config/action';
import { Container } from '@/components/ui/pages/search-reports/conversational-assistant/styles/PageContent.style';
import { useAppSelector, useSelectedWebsite, RootState, useAppDispatch, useTranslation, useFeaturePermissions } from '@/store';

const PageContent: React.FC<
    {
        report: ReportName,
        liveboardId: string
    }
> = (
    {
        liveboardId
    }
) => {
        const router = useRouter();
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { siteId, currencyCode } = useSelectedWebsite();
        const [isTokenActive, setTokenActive] = useState(false);
        const { featurePermissions, isLoading } = useFeaturePermissions();
        const { locale } = useAppSelector((state: RootState) => state.translationState);
        const { reportingViewState, authToken } = useAppSelector((state: RootState) => state.reportingConfigState);

        useEffect(() => {
            if (isLoading === false && !featurePermissions[FeaturePermissionName.CONVERSATIONAL_SEARCH_ENABLED]) {
                router.push('/');
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [siteId, featurePermissions, isLoading]);

        useEffect(() => {
            if (!siteId || isTokenActive) return;

            if (!authToken)
                appDispatch(initTsConfigAction());
            else {
                const authStatus = init({
                    thoughtSpotHost: `${process.env.NEXT_PUBLIC_THOUGHT_SPOT_CLOUD_URL}`,
                    authType: AuthType.TrustedAuthTokenCookieless,
                    getAuthToken: async () => authToken,
                });
                setTokenActive(true);

                authStatus?.on(AuthStatus.FAILURE, async () => {
                    setTokenActive(false);
                    appDispatch(initTsConfigAction());
                });
            }
            appDispatch(setBreadcrumbsAction({ state: 'INACTIVE' }));
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [appDispatch, authToken, siteId]);

        return (
            <Container>
                {
                    (() => {
                        switch (reportingViewState) {
                            case 'AUTH_EXPIRY_BANNER_VIEW':
                                return <AuthExpiry />;
                            case 'LIVEBOARD_VIEW':
                            case 'LIVEBOARD_LOADER_VIEW':
                                return (
                                    <>
                                        <PageSkeleton
                                            loading={reportingViewState === 'LIVEBOARD_LOADER_VIEW'}
                                            type={skeletonType.REPORTING_SKELETON}
                                        />
                                        {
                                            isTokenActive
                                            && <Liveboard
                                                locale={locale}
                                                liveboardId={liveboardId}
                                                siteId={siteId}
                                                currencyCode={
                                                    currencyCode &&
                                                    `${currencyCode} - ${translations.currencyCodes?.[CurrencyCode[currencyCode as keyof typeof CurrencyCode]]}`
                                                }
                                                hideLoader={() => appDispatch(setReportingViewStateAction({ type: 'SET_LIVEBOARD' }))}
                                            />
                                        }
                                    </>
                                );
                            default: return (<></>);
                        }
                    })()
                }
            </Container>
        );
    };

export default PageContent;
