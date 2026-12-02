import { useRouter } from 'next/router';
import CurrencyCode from '@/enums/currency-list';
import { ReportName } from '@/enums/report-name';
import React, { useEffect, useState } from 'react';
import { dateCompare, getYesterday } from '@/utils/date';
import Icons from '@/components/ui/common/elements/Icons';
import { setBreadcrumbsAction } from '@/store/page/action';
import { MigratedResource } from '@/models/MigratedResource';
import Liveboard from '@/components/ui/common/liveboard/Index';
import { MigratedResourceType } from '@/enums/migrated-resource-type';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { getMigratedResourcesAction } from '@/store/migrated-resources/action';
import AuthExpiry from '@/components/ui/pages/merchandising-reports/experiments/AuthExpiry';
import { init, AuthType, AuthStatus, RuntimeFilterOp } from '@thoughtspot/visual-embed-sdk';
import Experiments from '@/components/ui/pages/merchandising-reports/experiments/Experiments';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { useAppSelector, useSelectedWebsite, RootState, useAppDispatch, useTranslation } from '@/store';
import LegacyExperiments from '@/components/ui/pages/merchandising-reports/experiments/LegacyExperiments';
import { Container, SwitchBox, InfoText } from '@/components/ui/pages/merchandising-reports/experiments/styles/PageContent.style';
import { getAuthTokenAction, getExperimentsAndCampaignsAction, initTsConfigAction, setReportingViewStateAction } from '@/store/reporting-config/action';

type LegacyExperiment = MigratedResource['data'][number];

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
        const { query } = useRouter();
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const token = useAppSelector(getAuthTokenAction);
        const [isTokenActive, setTokenActive] = useState(false);
        const [fetchedForKey, setFetchedForKey] = useState<string | null>(null);
        const { siteId, currencyCode, migrationCode } = useSelectedWebsite();
        const { locale } = useAppSelector((state: RootState) => state.translationState);
        const [customRuntimeFilters, setCustomRuntimeFilters] = useState([] as CustomRuntimeFilter[]);
        const { isLoading: isCampaignsLoading } = useAppSelector((state: RootState) => state.campaignsState);
        const { reportingViewState, isLegacyReport } = useAppSelector((state: RootState) => state.reportingConfigState);
        const { experimentMapById, isLoading: isExperimentsLoading } = useAppSelector((state: RootState) => state.experimentsState);
        const { isLoading: isLegacyExperimentsLoading, resourceMapByTypeAndId } = useAppSelector((state: RootState) => state.migratedResourcesState);
        const legacyExperimentMapById: Record<number, LegacyExperiment> = resourceMapByTypeAndId[MigratedResourceType.EXPERIMENT] ?? {};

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
            if (!siteId) return;

            const fetchKey = `${siteId}-${isLegacyReport}`;
            if (fetchedForKey !== fetchKey) {
                setFetchedForKey(fetchKey);
                appDispatch(isLegacyReport ? getMigratedResourcesAction(MigratedResourceType.EXPERIMENT) : getExperimentsAndCampaignsAction());
            }

            if (!(isLegacyReport ? isLegacyExperimentsLoading : (isCampaignsLoading || isExperimentsLoading))) {
                if (query.id) {//Load experiments list when experimentId query is not present in url
                    appDispatch(setReportingViewStateAction({ type: 'SET_LIVEBOARD_LOADING' }));

                    const experiment = isLegacyReport ? legacyExperimentMapById[Number(query.id)] : experimentMapById[Number(query.id)];
                    if (!experiment) {
                        router.push(`/merchandising-reports/experiments${isLegacyReport ? '/legacy' : ''}`, undefined, { shallow: true });
                        return;
                    }

                    const experimentId = String(experiment.id);
                    const isExperimentChosen = experiment.winner?.selectionStatus === 'chosen';
                    const experimentEndDateIfDefault = dateCompare(experiment.endAt, new Date()) ? getYesterday() : experiment.endAt;
                    const experimentEndDateIfChosen = dateCompare(experiment.updatedAt, experiment.endAt) ? experiment.endAt : experiment.updatedAt;
                    const determineEndDate = isExperimentChosen ? experimentEndDateIfChosen : experimentEndDateIfDefault;

                    setCustomRuntimeFilters([{
                        columnName: 'Experiment_ID',
                        operator: RuntimeFilterOp.EQ,
                        values: [experimentId]
                    },
                    {
                        columnName: 'Datestamp',
                        operator: RuntimeFilterOp.LE,
                        values: [determineEndDate]
                    }]);

                    appDispatch(setBreadcrumbsAction(
                        {
                            state: 'ACTIVE',
                            segments: [translations.experimentsReport!.pageHeader, experiment?.name || experimentId],
                            backwardNavigation: { url: `/merchandising-reports/experiments${isLegacyReport ? '/legacy' : ''}`, transitionOptions: { shallow: true } }
                        }
                    ));

                } else if (!query.id) { //Load experiments list when experimentId query is not present in url
                    setCustomRuntimeFilters([]);
                    appDispatch(setReportingViewStateAction({ type: 'SET_CUSTOM_DATA' }));
                    appDispatch(setBreadcrumbsAction({ state: 'INACTIVE' }));
                }
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [appDispatch, siteId, isLegacyReport, isLegacyExperimentsLoading, isCampaignsLoading, isExperimentsLoading, query]);

        return (
            <Container>
                {
                    (() => {
                        switch (reportingViewState) {
                            case 'CUSTOM_DATA_VIEW':
                            case 'CUSTOM_DATA_LOADER_VIEW':
                                return (
                                    <>
                                        {(migrationCode && !query.id) &&
                                            <SwitchBox>
                                                <InfoText>
                                                    <Icons.ReportGmailerrorredOutlined />
                                                    {
                                                        isLegacyReport
                                                            ? translations.experimentsReport!.athosReportsGeneralLabel
                                                            : translations.experimentsReport!.legacyReportsGeneralLabel
                                                    }
                                                </InfoText>
                                                <Button
                                                    data-automationtestid='experiments-report-toggle-button'
                                                    size='large'
                                                    variant='contained'
                                                    onClick={() => router.push(`/merchandising-reports/experiments${!isLegacyReport ? '/legacy' : ''}`)}
                                                >
                                                    {
                                                        isLegacyReport
                                                            ? translations.experimentsReport!.athosReportsToggleButtonLabel
                                                            : translations.experimentsReport!.legacyReportsToggleButtonLabel
                                                    }
                                                </Button>
                                            </SwitchBox>
                                        }
                                        {isLegacyReport ? <LegacyExperiments /> : <Experiments />}
                                    </>
                                );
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
                                                siteId={isLegacyReport ? migrationCode : siteId}
                                                customRuntimeFilters={customRuntimeFilters}
                                                currencyCode={
                                                    currencyCode &&
                                                    `${currencyCode} - ${translations.currencyCodes?.[CurrencyCode[currencyCode as keyof typeof CurrencyCode]]}`
                                                }
                                                hideLoader={() => appDispatch(setReportingViewStateAction({ type: 'SET_LIVEBOARD' }))}
                                                runtimeParameters={[
                                                    {
                                                        name: 'view_campaign',
                                                        value: `${window.location.host}/visual-merchandising/campaigns?edit=`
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
            </Container >
        );
    };

export default PageContent;
