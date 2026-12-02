import { useRouter } from 'next/router';
import { ReportName } from '@/enums/report-name';
import CurrencyCode from '@/enums/currency-list';
import React, { useEffect, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { setBreadcrumbsAction } from '@/store/page/action';
import Liveboard from '@/components/ui/common/liveboard/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import AuthExpiry from '@/components/ui/pages/merchandising-reports/category/AuthExpiry';
import { init, AuthType, AuthStatus, RuntimeFilterOp } from '@thoughtspot/visual-embed-sdk';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { useAppSelector, useSelectedWebsite, RootState, useAppDispatch, useTranslation } from '@/store';
import { Container, SwitchBox, InfoText } from '@/components/ui/pages/merchandising-reports/category/styles/PageContent.style';
import { getAuthTokenAction, initTsConfigAction, setReportingViewStateAction, getDefaultCategoryAction } from '@/store/reporting-config/action';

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
        const [customRuntimeFilters, setCustomRuntimeFilters] = useState([] as CustomRuntimeFilter[]);
        const { locale } = useAppSelector((state: RootState) => state.translationState);
        const { reportingViewState, isLegacyReport, defaultCategory } = useAppSelector((state: RootState) => state.reportingConfigState);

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
            if (siteId)
                appDispatch(getDefaultCategoryAction());

            if (query.collection) {
                setCustomRuntimeFilters([{
                    columnName: 'Category',
                    operator: RuntimeFilterOp.EQ,
                    values: [String(query.category)]
                },
                {
                    columnName: 'Collection',
                    operator: RuntimeFilterOp.EQ,
                    values: [String(query.collection)]
                }]);

                appDispatch(setBreadcrumbsAction(
                    {
                        state: 'ACTIVE',
                        segments: [translations.categoryReport!.pageHeader, String(query.collection)],
                        backwardNavigation: { url: `/merchandising-reports/category${isLegacyReport ? '/legacy' : ''}` }
                    }
                ));
            } else if (!query.collection) {
                appDispatch(setBreadcrumbsAction({ state: 'INACTIVE' }));
                setCustomRuntimeFilters([]);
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
                                            {(migrationCode && !query.collection) &&
                                                <SwitchBox>
                                                    <InfoText>
                                                        <Icons.ReportGmailerrorredOutlined />
                                                        {
                                                            isLegacyReport
                                                                ? translations.categoryReport!.athosReportsGeneralLabel
                                                                : translations.categoryReport!.legacyReportsGeneralLabel
                                                        }
                                                    </InfoText>
                                                    <Button
                                                        size="large"
                                                        variant="contained"
                                                        onClick={() => router.push(`/merchandising-reports/category${!isLegacyReport ? '/legacy' : ''}`)}
                                                    >
                                                        {
                                                            isLegacyReport
                                                                ? translations.categoryReport!.athosReportsToggleButtonLabel
                                                                : translations.categoryReport!.legacyReportsToggleButtonLabel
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
                                                defaultFilters={defaultCategory ? [{
                                                    column: 'Category',
                                                    oper: RuntimeFilterOp.EQ,
                                                    values: [defaultCategory]
                                                }] : []}
                                                customRuntimeFilters={customRuntimeFilters}
                                                currencyCode={
                                                    currencyCode &&
                                                    `${currencyCode} - ${translations.currencyCodes?.[CurrencyCode[currencyCode as keyof typeof CurrencyCode]]}`
                                                }
                                                hideLoader={() => appDispatch(setReportingViewStateAction({ type: 'SET_LIVEBOARD' }))}
                                                runtimeParameters={[
                                                    {
                                                        name: 'category_product_link',
                                                        value: `${window.location.host}/merchandising-reports/category${isLegacyReport ? '/legacy' : ''}`,
                                                    },
                                                    {
                                                        name: 'category_product_performance_link',
                                                        value: `${window.location.host}/merchandising-reports/category-product-performance-report${isLegacyReport ? '/legacy' : ''}`
                                                    },
                                                    {
                                                        name: 'create_campaign_link',
                                                        value: `${window.location.host}/visual-merchandising/campaigns?`
                                                    },
                                                    {
                                                        name: 'edit_campaign_link',
                                                        value: `${window.location.host}/visual-merchandising/campaigns?edit=`
                                                    }]}
                                            />
                                        }
                                    </>
                                );
                            default: return (<></>);
                        }
                    })()
                }
            </Container >
        );
    };

export default PageContent;
