import { useRouter } from 'next/router';
import { ReportName } from '@/enums/report-name';
import CurrencyCode from '@/enums/currency-list';
import React, { useEffect, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { setBreadcrumbsAction } from '@/store/page/action';
import Liveboard from '@/components/ui/common/liveboard/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import AuthExpiry from '@/components/ui/pages/merchandising-reports/campaigns/AuthExpiry';
import { init, AuthType, AuthStatus, RuntimeFilterOp } from '@thoughtspot/visual-embed-sdk';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { useAppSelector, useSelectedWebsite, RootState, useAppDispatch, useTranslation } from '@/store';
import { getAuthTokenAction, initTsConfigAction, setReportingViewStateAction } from '@/store/reporting-config/action';
import { Container, SwitchBox, InfoText } from '@/components/ui/pages/merchandising-reports/campaigns/styles/PageContent.style';

type CustomRuntimeFilter = {
    columnName: string,
    operator: RuntimeFilterOp,
    values: string[]
};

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
        const { query } = router;
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const authToken = useAppSelector(getAuthTokenAction);
        const [isTokenActive, setTokenActive] = useState(false);
        const { siteId, currencyCode, migrationCode } = useSelectedWebsite();
        const { locale } = useAppSelector((state: RootState) => state.translationState);
        const [customRuntimeFilters, setCustomRuntimeFilters] = useState([] as CustomRuntimeFilter[]);
        const { reportingViewState, isLegacyReport } = useAppSelector((state: RootState) => state.reportingConfigState);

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
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [appDispatch, authToken, siteId]);

        useEffect(() => {
            if (query['campaign-id']) {
                const campaignID = String(query['campaign-id']);

                appDispatch(setBreadcrumbsAction(
                    {
                        state: 'ACTIVE',
                        segments: [translations.campaignsReport!.pageHeader, campaignID],
                        backwardNavigation: { url: `/merchandising-reports/campaigns${isLegacyReport ? '/legacy' : ''}` }
                    }
                ));

                setCustomRuntimeFilters([{
                    columnName: 'Campaign_id',
                    operator: RuntimeFilterOp.EQ,
                    values: [campaignID]
                }]);
            } else if (!query['campaign-id']) {
                setCustomRuntimeFilters([]);
                appDispatch(setBreadcrumbsAction({ state: 'INACTIVE' }));
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [appDispatch, siteId, query]);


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
                                            {(migrationCode && !query['campaign-id']) &&
                                                <SwitchBox>
                                                    <InfoText>
                                                        < Icons.ReportGmailerrorredOutlined />
                                                        {
                                                            isLegacyReport
                                                                ? translations.campaignsReport!.athosReportsGeneralLabel
                                                                : translations.campaignsReport!.legacyReportsGeneralLabel
                                                        }
                                                    </InfoText>
                                                    <Button
                                                        data-automationtestid='campaigns-report-toggle-button'
                                                        size="large"
                                                        variant="contained"
                                                        onClick={() => router.push(`/merchandising-reports/campaigns${!isLegacyReport ? '/legacy' : ''}`)}
                                                    >
                                                        {
                                                            isLegacyReport
                                                                ? translations.campaignsReport!.athosReportsToggleButtonLabel
                                                                : translations.campaignsReport!.legacyReportsToggleButtonLabel
                                                        }
                                                    </Button>
                                                </SwitchBox >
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
                                                siteId={isLegacyReport ? migrationCode : siteId}
                                                customRuntimeFilters={customRuntimeFilters}
                                                currencyCode={
                                                    currencyCode &&
                                                    `${currencyCode} - ${translations.currencyCodes?.[CurrencyCode[currencyCode as keyof typeof CurrencyCode]]}`
                                                }
                                                hideLoader={() => appDispatch(setReportingViewStateAction({ type: 'SET_LIVEBOARD' }))}
                                                runtimeParameters={[
                                                    {
                                                        name: 'campaign_product_link',
                                                        value: `${window.location.host}/merchandising-reports/campaigns${isLegacyReport ? '/legacy' : ''}`
                                                    },
                                                    {
                                                        name: 'campaign_product_performance_link',
                                                        value: `${window.location.host}/merchandising-reports/campaign-product-performance-report${isLegacyReport ? '/legacy' : ''}`
                                                    },
                                                    {
                                                        name: 'view_campaign_link',
                                                        value: `${window.location.host}/visual-merchandising/campaigns?edit=`
                                                    },
                                                ]}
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
