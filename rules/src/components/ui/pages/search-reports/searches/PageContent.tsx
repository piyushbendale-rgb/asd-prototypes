import { useRouter } from 'next/router';
import { isEmpty } from '@/utils/object';
import { ReportName } from '@/enums/report-name';
import CurrencyCode from '@/enums/currency-list';
import React, { useEffect, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { setBreadcrumbsAction } from '@/store/page/action';
import Liveboard from '@/components/ui/common/liveboard/Index';
import FeaturePermissionName from '@/enums/feature-permission-name';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { init, AuthType, AuthStatus } from '@thoughtspot/visual-embed-sdk';
import AuthExpiry from '@/components/ui/pages/search-reports/searches/AuthExpiry';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { getAuthTokenAction, initTsConfigAction, setReportingViewStateAction } from '@/store/reporting-config/action';
import { Container, SwitchBox, InfoText } from '@/components/ui/pages/search-reports/searches/styles/PageContent.style';
import { useAppSelector, useSelectedWebsite, RootState, useAppDispatch, useTranslation, useFeaturePermissions } from '@/store';

const PageContent: React.FC<
    {
        report: ReportName,
        liveboardId: string,
        optionalLiveBoardIds?: string[];
    }
> = (
    {
        liveboardId,
        optionalLiveBoardIds
    }
) => {
        const router = useRouter();
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const token = useAppSelector(getAuthTokenAction);
        const [isTokenActive, setTokenActive] = useState(false);
        const { featurePermissions } = useFeaturePermissions();
        const { siteId, currencyCode, migrationCode } = useSelectedWebsite();
        const { locale } = useAppSelector((state: RootState) => state.translationState);
        const { reportingViewState, isLegacyReport } = useAppSelector((state: RootState) => state.reportingConfigState);

        useEffect(() => {
            if (!siteId || isTokenActive || isEmpty(featurePermissions)) return;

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
        }, [appDispatch, token, siteId, featurePermissions]);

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
                                                                ? translations.searchReport!.athosReportsGeneralLabel
                                                                : translations.searchReport!.legacyReportsGeneralLabel
                                                        }
                                                    </InfoText>
                                                    <Button
                                                        size="large"
                                                        variant="contained"
                                                        onClick={() => router.push(`/search-reports/searches${!isLegacyReport ? '/legacy' : ''}`)}
                                                    >
                                                        {
                                                            isLegacyReport
                                                                ? translations.searchReport!.athosReportsToggleButtonLabel
                                                                : translations.searchReport!.legacyReportsToggleButtonLabel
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
                                            && (!featurePermissions[FeaturePermissionName.HYBRID_SEARCH_ENABLED]
                                                ? <Liveboard
                                                    locale={locale}
                                                    liveboardId={liveboardId}
                                                    siteId={isLegacyReport ? migrationCode : siteId}
                                                    currencyCode={
                                                        currencyCode &&
                                                        `${currencyCode} - ${translations.currencyCodes?.[CurrencyCode[currencyCode as keyof typeof CurrencyCode]]}`
                                                    }
                                                    hideLoader={() => appDispatch(setReportingViewStateAction({ type: 'SET_LIVEBOARD' }))}
                                                    runtimeParameters={[
                                                        {
                                                            name: 'create_campaign',
                                                            value: `${window.location.host}/visual-merchandising/campaigns?query=`
                                                        },
                                                        {
                                                            name: 'edit_campaign',
                                                            value: `${window.location.host}/visual-merchandising/campaigns?edit=`
                                                        }
                                                    ]}
                                                />
                                                : <Liveboard
                                                    locale={locale}
                                                    liveboardId={optionalLiveBoardIds?.[0] ?? liveboardId}
                                                    siteId={isLegacyReport ? migrationCode : siteId}
                                                    currencyCode={
                                                        currencyCode &&
                                                        `${currencyCode} - ${translations.currencyCodes?.[CurrencyCode[currencyCode as keyof typeof CurrencyCode]]}`
                                                    }
                                                    hideLoader={() => appDispatch(setReportingViewStateAction({ type: 'SET_LIVEBOARD' }))}
                                                    runtimeParameters={[
                                                        {
                                                            name: 'hybrid_lift_link',
                                                            value: `${window.location.host}/search-reports/hybrid-lift-search`
                                                        },
                                                        {
                                                            name: 'create_campaign',
                                                            value: `${window.location.host}/visual-merchandising/campaigns?query=`
                                                        },
                                                        {
                                                            name: 'edit_campaign',
                                                            value: `${window.location.host}/visual-merchandising/campaigns?edit=`
                                                        }
                                                    ]}
                                                />
                                            )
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
