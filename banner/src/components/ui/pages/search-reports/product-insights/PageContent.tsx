import { useRouter } from 'next/router';
import { ReportName } from '@/enums/report-name';
import CurrencyCode from '@/enums/currency-list';
import React, { useEffect, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { setBreadcrumbsAction } from '@/store/page/action';
import Liveboard from '@/components/ui/common/liveboard/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import AuthExpiry from '@/components/ui/pages/search-reports/product-insights/AuthExpiry';
import { init, AuthType, AuthStatus, RuntimeFilterOp } from '@thoughtspot/visual-embed-sdk';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { useAppSelector, useSelectedWebsite, RootState, useAppDispatch, useTranslation } from '@/store';
import { getAuthTokenAction, initTsConfigAction, setReportingViewStateAction } from '@/store/reporting-config/action';
import { Container, SwitchBox, InfoText } from '@/components/ui/pages/search-reports/product-insights/styles/PageContent.style';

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
        const token = useAppSelector(getAuthTokenAction);
        const [isTokenActive, setTokenActive] = useState(false);
        const { siteId, currencyCode, migrationCode } = useSelectedWebsite();
        const { locale } = useAppSelector((state: RootState) => state.translationState);
        const [customRuntimeFilters, setCustomRuntimeFilters] = useState([] as CustomRuntimeFilter[]);
        const { reportingViewState, isLegacyReport } = useAppSelector((state: RootState) => state.reportingConfigState);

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
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [appDispatch, token, siteId]);

        useEffect(() => {
            if (query.sku) {
                setCustomRuntimeFilters([{
                    columnName: 'Sku',
                    operator: RuntimeFilterOp.EQ,
                    values: [String(query.sku)]
                }]);

                appDispatch(setBreadcrumbsAction(
                    {
                        state: 'ACTIVE',
                        segments: [translations.productInsightsReport!.pageHeader, String(query.sku)],
                        backwardNavigation: { url: `/search-reports/product-insights${isLegacyReport ? '/legacy' : ''}` }
                    }
                ));
            } else if (!query.sku) {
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
                                            {(migrationCode && !query.sku) &&
                                                <SwitchBox>
                                                    <InfoText>
                                                        < Icons.ReportGmailerrorredOutlined />
                                                        {
                                                            isLegacyReport
                                                                ? translations.productInsightsReport!.athosReportsGeneralLabel
                                                                : translations.productInsightsReport!.legacyReportsGeneralLabel
                                                        }
                                                    </InfoText>
                                                    <Button
                                                        size="large"
                                                        variant="contained"
                                                        onClick={() => router.push(`/search-reports/product-insights${!isLegacyReport ? '/legacy' : ''}`)}
                                                    >
                                                        {
                                                            isLegacyReport
                                                                ? translations.productInsightsReport!.athosReportsToggleButtonLabel
                                                                : translations.productInsightsReport!.legacyReportsToggleButtonLabel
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
                                                siteId={isLegacyReport ? migrationCode : siteId}
                                                customRuntimeFilters={customRuntimeFilters}
                                                currencyCode={
                                                    currencyCode &&
                                                    `${currencyCode} - ${translations.currencyCodes?.[CurrencyCode[currencyCode as keyof typeof CurrencyCode]]}`
                                                }
                                                hideLoader={() => appDispatch(setReportingViewStateAction({ type: 'SET_LIVEBOARD' }))}
                                                runtimeParameters={[
                                                    {
                                                        name: 'product_insights_detail_link',
                                                        value: `${window.location.host}/search-reports/product-insights${isLegacyReport ? '/legacy' : ''}`
                                                    }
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
