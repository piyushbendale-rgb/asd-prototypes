import { useRouter } from 'next/router';
import { ReportName } from '@/enums/report-name';
import CurrencyCode from '@/enums/currency-list';
import React, { useEffect, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { setBreadcrumbsAction } from '@/store/page/action';
import Liveboard from '@/components/ui/common/liveboard/Index';
import FeaturePermissionName from '@/enums/feature-permission-name';
import { BundleRecTypes } from '@/enums/bundle-recommendation-types';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { init, AuthType, AuthStatus, RuntimeFilterOp } from '@thoughtspot/visual-embed-sdk';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import AuthExpiry from '@/components/ui/pages/personalization-reports/bundle-recommendations/AuthExpiry';
import { getAuthTokenAction, initTsConfigAction, setReportingViewStateAction } from '@/store/reporting-config/action';
import { useAppSelector, useSelectedWebsite, RootState, useAppDispatch, useTranslation, useFeaturePermissions } from '@/store';
import { Container, SwitchBox, InfoText } from '@/components/ui/pages/personalization-reports/bundle-recommendations/styles/PageContent.style';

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
        const token = useAppSelector(getAuthTokenAction);
        const { featurePermissions, isLoading } = useFeaturePermissions();
        const [isTokenActive, setTokenActive] = useState(false);
        const { siteId, currencyCode, migrationCode } = useSelectedWebsite();
        const { locale } = useAppSelector((state: RootState) => state.translationState);
        const { reportingViewState, isLegacyReport } = useAppSelector((state: RootState) => state.reportingConfigState);

        useEffect(() => {
            if (isLoading === false && !featurePermissions[FeaturePermissionName.BUNDLE_RECOMMENDATIONS]) {
                router.push('/');
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [siteId, featurePermissions, isLoading]);

        useEffect(() => {
            if (!siteId || isTokenActive) return;

            if (!token)
                appDispatch(initTsConfigAction());
            else {
                const authStatus = init({
                    thoughtSpotHost: `${process.env.NEXT_PUBLIC_THOUGHT_SPOT_CLOUD_URL}`,
                    authType: AuthType.TrustedAuthTokenCookieless,
                    getAuthToken: async () => token,
                });
                setTokenActive(true);

                authStatus?.on(AuthStatus.FAILURE, async () => {
                    setTokenActive(false);
                    appDispatch(initTsConfigAction());
                });
            }
            appDispatch(setBreadcrumbsAction({ state: 'INACTIVE' }));
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [appDispatch, token, siteId]);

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
                                            loading={!siteId}
                                            type={skeletonType.BOX_SKELETON}
                                        >
                                            {migrationCode &&
                                                <SwitchBox>
                                                    <InfoText>
                                                        < Icons.ReportGmailerrorredOutlined />
                                                        {
                                                            isLegacyReport
                                                                ? translations.bundleRecommendationsReport!.athosReportsGeneralLabel
                                                                : translations.bundleRecommendationsReport!.legacyReportsGeneralLabel
                                                        }
                                                    </InfoText>
                                                    <Button
                                                        size="large"
                                                        variant="contained"
                                                        onClick={() => router.push(`/personalization-reports/bundle-recommendations${!isLegacyReport ? '/legacy' : ''}`)}
                                                    >
                                                        {
                                                            isLegacyReport
                                                                ? translations.bundleRecommendationsReport!.athosReportsToggleButtonLabel
                                                                : translations.bundleRecommendationsReport!.legacyReportsToggleButtonLabel
                                                        }
                                                    </Button>
                                                </SwitchBox>
                                            }
                                        </PageSkeleton>
                                        <PageSkeleton
                                            loading={reportingViewState === 'LIVEBOARD_LOADER_VIEW'}
                                            type={skeletonType.REPORTING_SKELETON}
                                        />
                                        {
                                            isTokenActive
                                            && <Liveboard
                                                locale={locale}
                                                liveboardId={liveboardId}
                                                customRuntimeFilters={[{
                                                    columnName: 'Profile Type',
                                                    operator: RuntimeFilterOp.IN,
                                                    values: [
                                                        'bundle',
                                                        BundleRecTypes.CROSS_SELL_BUNDLE,
                                                        BundleRecTypes.CART_CROSS_SELL_BUNDLE,
                                                        BundleRecTypes.SEARCH_CROSS_SELL_BUNDLE,
                                                        BundleRecTypes.SESSION_BUNDLE,
                                                        BundleRecTypes.TRENDING_BUNDLE,
                                                        BundleRecTypes.CUSTOM_BUNDLE,
                                                        BundleRecTypes.HAND_PICKED_BUNDLE
                                                    ]
                                                }]}
                                                siteId={isLegacyReport ? migrationCode : siteId}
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
