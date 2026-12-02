import { useRouter } from 'next/router';
import { ReportName } from '@/enums/report-name';
import CurrencyCode from '@/enums/currency-list';
import React, { useEffect, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { setBreadcrumbsAction } from '@/store/page/action';
import Liveboard from '@/components/ui/common/liveboard/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { init, AuthType, AuthStatus } from '@thoughtspot/visual-embed-sdk';
import AuthExpiry from '@/components/ui/pages/search-reports/zero-result-searches/AuthExpiry';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { useAppSelector, useSelectedWebsite, RootState, useAppDispatch, useTranslation } from '@/store';
import { getAuthTokenAction, initTsConfigAction, setReportingViewStateAction } from '@/store/reporting-config/action';
import { Container, SwitchBox, InfoText } from '@/components/ui/pages/search-reports/zero-result-searches/styles/PageContent.style';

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
        const [isTokenActive, setTokenActive] = useState(false);
        const { siteId, currencyCode, migrationCode } = useSelectedWebsite();
        const { locale } = useAppSelector((state: RootState) => state.translationState);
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
                                                                ? translations.zeroResultsReport!.athosReportsGeneralLabel
                                                                : translations.zeroResultsReport!.legacyReportsGeneralLabel
                                                        }
                                                    </InfoText>
                                                    <Button
                                                        size="large"
                                                        variant="contained"
                                                        onClick={() => router.push(`/search-reports/zero-result-searches${!isLegacyReport ? '/legacy' : ''}`)}
                                                    >
                                                        {
                                                            isLegacyReport
                                                                ? translations.zeroResultsReport!.athosReportsToggleButtonLabel
                                                                : translations.zeroResultsReport!.legacyReportsToggleButtonLabel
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
                                                currencyCode={
                                                    currencyCode &&
                                                    `${currencyCode} - ${translations.currencyCodes?.[CurrencyCode[currencyCode as keyof typeof CurrencyCode]]}`
                                                }
                                                hideLoader={() => appDispatch(setReportingViewStateAction({ type: 'SET_LIVEBOARD' }))}
                                                runtimeParameters={[
                                                    {
                                                        name: 'create_redirect',
                                                        value: `${window.location.host}/search-optimizations/redirects?query=`
                                                    },
                                                    {
                                                        name: 'edit_redirect',
                                                        value: `${window.location.host}/search-optimizations/redirects?editid=`
                                                    },
                                                    {
                                                        name: 'create_synonym',
                                                        value: `${window.location.host}/search-optimizations/synonyms?query=`,
                                                    },
                                                    {
                                                        name: 'edit_synonym',
                                                        value: `${window.location.host}/search-optimizations/synonyms?editid=`,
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
