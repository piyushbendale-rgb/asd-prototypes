import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import InputAdornment from '@mui/material/InputAdornment';
import CheckCircleOutline from '@mui/icons-material/CheckCircleOutline';
import ArrowForwardIos from '@mui/icons-material/ArrowForwardIos';
import Icons from '@/components/ui/common/elements/Icons';
import TextField from '@/components/ui/common/elements/input/TextField';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import {
    getExclusionStatsAction, getOverallStatsAction, getPullSalesStatusAction, getSystemStatusAction,
    pollPullSalesFromPlatformAction, pollSystemStatusAction, stopPullSalesPolling, stopSystemStatusPolling
} from '@/store/boost-admin/action';
import { resumePolling } from '@/utils/polling';
import { PollingKeys } from '@/enums/polling-keys';
import { isUpdateEnabled } from '@/components/ui/pages/personalization-settings/recommendation-updates/status';
import UpdateCard from '@/components/ui/pages/personalization-settings/recommendation-updates/UpdateCard';
import StatsTable from '@/components/ui/pages/personalization-settings/recommendation-updates/StatsTable';
import CatalogCard, { formatCount, percentText } from '@/components/ui/pages/personalization-settings/recommendation-updates/CatalogCard';
import { RULES_HOME_PATH } from '@/components/ui/pages/personalization-settings/similarity-settings/Index';
import { BreadcrumbLink, Content } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Index.style';
import { Card, Cards } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Cards.style';
import { Breadcrumbs, Header, HeaderText, Page, SearchBox, SubTitle, Title } from '@/components/ui/pages/personalization-settings/rules-home/styles/Index.style';
import {
    AllClear, Column, Columns, Note, StatsCard, StatsHead, SubSection
} from '@/components/ui/pages/personalization-settings/recommendation-updates/styles/Index.style';

// PROTOTYPE: new page — Recommendation Updates, opened from the "Recommendation updates" sub-nav leaf
// (reference: recommendation-updates-two-columns.html). Replaces the console's System Status tab
// (rules-settings/SystemStatus) with the same data: generator status and polling, sales pull, overall stats
// and the per-rule stats from the last update, reusing the console's thunks, StartUpdateButton, Cancel
// Update, Pull Sales Data dialog and All Stats dialog.

const RecommendationUpdates: React.FC = () => {
    const appDispatch = useAppDispatch();
    const selectedWebsite = useSelectedWebsite();
    const { translations } = useTranslation();
    const t = translations.personalizationRecommendationUpdates!;
    const { isLoading: isFeaturePermissionLoading } = useAppSelector((state: RootState) => state.featurePermissionsState);
    const { exclusionStats, overallStats, systemStatus } = useAppSelector((state: RootState) => state.boostAdminState.status);
    const [isLoaded, setIsLoaded] = useState(false);
    const [groupSearch, setGroupSearch] = useState('');

    useEffect(() => {
        if (!selectedWebsite.siteId || isFeaturePermissionLoading) return;
        const load = async () => {
            await Promise.all([
                appDispatch(getSystemStatusAction()),
                appDispatch(getPullSalesStatusAction()),
                appDispatch(getExclusionStatsAction()),
                appDispatch(getOverallStatsAction()),
            ]);
            setIsLoaded(true);
            // Same polling as the console's System Status tab: fast while an update or pull runs.
            appDispatch(pollSystemStatusAction());
            appDispatch(pollPullSalesFromPlatformAction());
        };
        load();
        return () => {
            stopSystemStatusPolling();
            stopPullSalesPolling();
        };
    }, [appDispatch, selectedWebsite, isFeaturePermissionLoading]);

    // The status poller backs off to 30 s while nothing runs; when an update starts (here, in the header or
    // the tweak panel) poll right away so the steps advance every 5 s.
    const isRunning = isLoaded && !isUpdateEnabled(systemStatus?.status);
    useEffect(() => {
        if (isRunning) resumePolling(PollingKeys.RULES_SETTINGS_SYSTEM_STATUS);
    }, [isRunning]);

    const total = Number(String(overallStats?.find((s) => s.name === 'NumExportedItems')?.stat ?? '0').replace(/[^\d]/g, '')) || 0;
    const boosted = exclusionStats?.boostRules ?? [];
    const groups = exclusionStats?.contextualGroupings ?? [];
    const excluded = exclusionStats?.globalExclusions.filter((row) => !row.headRow) ?? [];
    const inactive = exclusionStats?.inactiveProducts ?? [];
    const count = (n: number, one: string, many: string) => (n === 1 ? one : many.replace('__count__', formatCount(n)));
    const productsTotal = (n: number) => t.productsTotal.replace('__count__', formatCount(n)).replace('__percent__', percentText(n, total));

    return (
        <Page>
            <Header data-automationtestid='page-header'>
                <HeaderText>
                    <Breadcrumbs>
                        <span>{t.breadcrumbRoot}</span>
                        <ArrowForwardIos />
                        <BreadcrumbLink component={Link} href={RULES_HOME_PATH} underline='hover' data-automationtestid='recommendation-updates-breadcrumb-rules'>
                            {t.breadcrumbParent}
                        </BreadcrumbLink>
                        <ArrowForwardIos />
                        <span>{t.breadcrumbCurrent}</span>
                    </Breadcrumbs>
                    <div>
                        <Title data-automationtestid='page-headerName'>{t.pageHeader}</Title>
                        <SubTitle data-automationtestid='page-subHeaderName'>{t.pageSubHeader}</SubTitle>
                    </div>
                </HeaderText>
            </Header>
            <Content>
                {!isLoaded ? <PageSkeleton type={skeletonType.TAB_FORM_VIEW_SKELETON} loading></PageSkeleton> : (
                    <Cards>
                        <UpdateCard />
                        <CatalogCard />
                        <Columns>
                            <Column>
                                <Card aria-labelledby='boosted-title' data-automationtestid='recommendation-updates-boosted-card'>
                                    <StatsCard>
                                        <StatsHead>
                                            <h2 id='boosted-title'>{t.boostedTitle}</h2>
                                            <span>{count(boosted.length, t.ruleCount, t.rulesCount)}</span>
                                        </StatsHead>
                                        <Note>{t.boostedNote}</Note>
                                        <StatsTable
                                            rows={boosted}
                                            nameLabel={t.columnRule}
                                            label={t.boostedTitle}
                                            automationId='recommendation-updates-boosted-table'
                                            empty={{ title: t.noBoosted, detail: t.noBoostedDetail }}
                                        />
                                    </StatsCard>
                                </Card>
                                <Card aria-labelledby='left-out-title' data-automationtestid='recommendation-updates-excluded-card'>
                                    <StatsCard>
                                        <StatsHead>
                                            <h2 id='left-out-title'>{t.excludedInactiveTitle}</h2>
                                            <span>{t.fromLastUpdate}</span>
                                        </StatsHead>
                                        {[
                                            { key: 'excluded', title: t.excludedTitle, note: t.excludedNote, none: t.noExcluded, rows: excluded, totalCount: exclusionStats?.totalExcluded ?? 0 },
                                            { key: 'inactive', title: t.inactiveTitle, note: t.inactiveNote, none: t.noInactive, rows: inactive, totalCount: exclusionStats?.totalInactive ?? 0 },
                                        ].map((part) => (
                                            <SubSection key={part.key}>
                                                {part.rows.length === 0
                                                    ? <AllClear>
                                                        <CheckCircleOutline aria-hidden='true' />
                                                        <span><b>{part.none}</b>{part.note}</span>
                                                    </AllClear>
                                                    : <>
                                                        <StatsHead>
                                                            <h3>{part.title}</h3>
                                                            <span>{productsTotal(part.totalCount)}</span>
                                                        </StatsHead>
                                                        <Note>{part.note}</Note>
                                                        <StatsTable
                                                            rows={part.rows}
                                                            nameLabel={t.columnRule}
                                                            label={part.title}
                                                            automationId={`recommendation-updates-${part.key}-table`}
                                                            empty={{ title: part.none, detail: '' }}
                                                        />
                                                    </>
                                                }
                                            </SubSection>
                                        ))}
                                    </StatsCard>
                                </Card>
                            </Column>
                            <Card aria-labelledby='groups-title' data-automationtestid='recommendation-updates-groups-card'>
                                <StatsCard>
                                    <StatsHead>
                                        <h2 id='groups-title'>{t.groupsTitle}</h2>
                                        <span>{count(groups.length, t.groupCount, t.groupsCount)}</span>
                                    </StatsHead>
                                    <Note>{t.groupsNote}</Note>
                                    {groups.length > 0 && (
                                        <SearchBox sx={{ width: '100%', maxWidth: '360px' }} data-automationtestid='recommendation-updates-group-search'>
                                            <TextField
                                                fullWidth
                                                size='small'
                                                variant='outlined'
                                                value={groupSearch}
                                                placeholder={t.searchGroups}
                                                inputProps={{ 'aria-label': t.searchGroups }}
                                                onChange={(event) => setGroupSearch(event.target.value)}
                                                InputProps={{ startAdornment: <InputAdornment position='start'><Icons.SearchOutlined /></InputAdornment> }}
                                            />
                                        </SearchBox>
                                    )}
                                    <StatsTable
                                        rows={groups}
                                        nameLabel={t.columnGroup}
                                        label={t.groupsTitle}
                                        searchTerm={groupSearch}
                                        automationId='recommendation-updates-groups-table'
                                        empty={{ title: t.noGroups, detail: t.noGroupsDetail }}
                                    />
                                </StatsCard>
                            </Card>
                        </Columns>
                    </Cards>
                )}
            </Content>
        </Page>
    );
};

export default RecommendationUpdates;
