import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { getBoostRulesAction } from '@/store/personalization-settings-boost-rules/action';
import { getBrandRulesAction } from '@/store/personalization-settings-brand-rules/action';
import { getCategoryRulesAction } from '@/store/personalization-settings-category-rules/action';
import { getExcludedRulesAction } from '@/store/personalization-settings-global-exclusions/action';
import { getContextualGroupsAction } from '@/store/personalization-settings-contextual-groupings/action';
import { getSimilarProductRulesAction } from '@/store/personalization-settings-similar-product-rules/action';
import { getCrossSellProductRulesAction } from '@/store/personalization-settings-cross-sell-product-rules/action';
import Add from '@mui/icons-material/Add';
import { openSnackbarAction } from '@/store/snackbar/action';
import ArrowForwardIos from '@mui/icons-material/ArrowForwardIos';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import ActionButton from '@/components/ui/common/action-button/Index';
import AdminButton from '@/components/ui/common/admin-button/Index';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@/components/ui/common/elements/input/TextField';
import Icons from '@/components/ui/common/elements/Icons';
import { cancelStatusUpdateAction, getSystemStatusAction } from '@/store/boost-admin/action';
import InstantMixPrimaryIcon from '@/assets/images/rules-home/instant-mix-primary.svg';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import StartUpdateButton from '@/components/ui/pages/personalization-settings/rules-settings/StartUpdateButton';
import { RuleGroup, ruleGroups, RuleType } from '@/components/ui/pages/personalization-settings/rules-home/rule-types';
import { GroupIcon, ruleTypePath, shownInIcons, shownInLabelKeys } from '@/components/ui/pages/personalization-settings/rules-home/rule-type-parts';
import { useRuleCounts } from '@/components/ui/pages/personalization-settings/rules-home/useRuleCounts';
import EffectDiagram from '@/components/ui/pages/personalization-settings/rules-home/EffectDiagram';
import { groupTones } from '@/components/ui/pages/personalization-settings/rules-home/group-tones';
import {
    BannerLink, Breadcrumbs, Content, Header, HeaderText, Page, SearchBox, SubTitle, Title, UpdatePausedBanner
} from '@/components/ui/pages/personalization-settings/rules-home/styles/Index.style';
import {
    End, GroupBox, GroupHeader, GroupIconTile, HeadRow, Main, Muted, NoResults, NoRules, Picture, Row, RowActionLabel,
    RowActions, RuleCount, RuleName, Table, Uses, UseTag, Where
} from '@/components/ui/pages/personalization-settings/rules-home/styles/RuleTable.style';

// PROTOTYPE: new page — the Recommendation Rules home (Figma "Design Improvements" 80:5641).
// Reuses the console's StartUpdateButton, AdminButton, ActionButton and snackbar. The table follows the
// illustrated reference (rules-settings-illustrated.html): a "what happens" picture per rule type and one tone per group.

const SIMILARITY_SETTINGS_PATH = '/personalization-settings/rules-settings/similarity-settings';

const RulesHome: React.FC = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const t = translations.personalizationRulesHome!;
    const counts = useRuleCounts();
    const [searchTerm, setSearchTerm] = useState('');
    // Bumped when the pointer enters a row; used as the diagram's key so it remounts and its animation replays.
    const [diagramPlays, setDiagramPlays] = useState<Record<string, number>>({});
    const replayDiagram = (key: string) => setDiagramPlays((plays) => ({ ...plays, [key]: (plays[key] ?? 0) + 1 }));
    const { generatorStatusValues, status: { systemStatus } } = useAppSelector((state: RootState) => state.boostAdminState);
    const selectedWebsite = useSelectedWebsite();
    const { isLoading: isFeaturePermissionLoading } = useAppSelector((state: RootState) => state.featurePermissionsState);

    // Same load the rules-settings PageContent does, limited to the status and the rule lists counted here.
    useEffect(() => {
        if (!selectedWebsite.siteId || isFeaturePermissionLoading) return;
        appDispatch(getSystemStatusAction());
        appDispatch(getExcludedRulesAction());
        appDispatch(getBoostRulesAction());
        appDispatch(getContextualGroupsAction());
        appDispatch(getBrandRulesAction());
        appDispatch(getSimilarProductRulesAction());
        appDispatch(getCrossSellProductRulesAction());
        appDispatch(getCategoryRulesAction());
    }, [appDispatch, selectedWebsite, isFeaturePermissionLoading]);

    // The rows open pages with router.push, which Next does not prefetch the way it does <Link>s.
    // Fetch them up front so clicking a rule opens its page straight away (production builds only).
    useEffect(() => {
        ruleGroups.forEach((group) => group.ruleTypes.forEach((ruleType) => {
            router.prefetch(ruleType.isSettings ? SIMILARITY_SETTINGS_PATH : ruleTypePath(ruleType.key));
        }));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const isPaused = systemStatus?.status === generatorStatusValues.UPDATES_PAUSED;
    const isUpdateEnabled = [
        undefined,
        generatorStatusValues.COMPLETED,
        generatorStatusValues.UNKNOWN,
        generatorStatusValues.CANCELLED_BY_USER,
        generatorStatusValues.UPDATES_PAUSED
    ].includes(systemStatus?.status) || systemStatus?.status.includes('Failed');

    const ruleTypeText = (ruleType: RuleType) => {
        const useCases = Array.from({ length: ruleType.useCaseCount }, (_, i) => t[`${ruleType.key}UseCase${i + 1}`] as string);
        return { name: t[`${ruleType.key}Name`] as string, description: t[`${ruleType.key}Description`] as string, useCases };
    };

    const term = searchTerm.trim().toLowerCase();
    const visibleGroups: Array<RuleGroup> = ruleGroups
        .map((group) => ({
            ...group,
            ruleTypes: group.ruleTypes.filter((ruleType) => {
                if (!term) return true;
                const { name, description, useCases } = ruleTypeText(ruleType);
                return [t[group.key], t[`${group.key}Blurb`], name, description, ...useCases].some((text) => text.toLowerCase().includes(term));
            })
        }))
        .filter((group) => group.ruleTypes.length > 0);

    // Screens behind these links are not prototyped yet; say so instead of failing silently.
    const notPrototyped = (target: string) => appDispatch(openSnackbarAction('info', [t.notPrototypedMessage.replace('__target__', target)]));

    return (
        <Page>
            {isPaused &&
                <UpdatePausedBanner data-automationtestid='rules-home-update-paused-banner'>
                    <span>{t.updatePausedBannerText}</span>
                    <BannerLink
                        component='button'
                        underline='hover'
                        data-automationtestid='rules-home-update-paused-settings'
                        onClick={() => notPrototyped(t.updatePausedBannerAction)}
                    >
                        {t.updatePausedBannerAction}
                    </BannerLink>
                </UpdatePausedBanner>
            }
            <Header data-automationtestid='page-header'>
                <HeaderText>
                    <Breadcrumbs>
                        <span>{t.breadcrumbParent}</span>
                        <ArrowForwardIos />
                        <span>{t.breadcrumbCurrent}</span>
                    </Breadcrumbs>
                    <div>
                        <Title data-automationtestid='page-headerName'>{t.pageHeader}</Title>
                        <SubTitle data-automationtestid='page-subHeaderName'>{t.pageSubHeader}</SubTitle>
                    </div>
                </HeaderText>
                {isUpdateEnabled
                    ? <StartUpdateButton />
                    : <AdminButton
                        variant='outlined'
                        color='error'
                        endIcon={<Icons.CancelOutlined />}
                        disabled={systemStatus?.status === generatorStatusValues.QUEUED_FOR_CANCELLATION}
                        onClick={() => appDispatch(cancelStatusUpdateAction())}
                    >
                        {translations.personalizationSettings!.cancelUpdateButtonLabel}
                    </AdminButton>
                }
            </Header>
            <Content>
                <SearchBox data-automationtestid='rules-home-search'>
                    <TextField
                        fullWidth
                        size='small'
                        variant='outlined'
                        value={searchTerm}
                        placeholder={t.searchPlaceholder}
                        inputProps={{ 'aria-label': t.searchPlaceholder }}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        InputProps={{
                            startAdornment: <InputAdornment position='start'><Icons.SearchOutlined /></InputAdornment>
                        }}
                    />
                </SearchBox>
                {visibleGroups.length === 0
                    ? <NoResults data-automationtestid='rules-home-no-results'>
                        <p>{t.noResultsTitle.replace('__searchTerm__', searchTerm.trim())}</p>
                        <p>{t.noResultsDescription}</p>
                    </NoResults>
                    : <Table role='table' data-automationtestid='rules-home-table'>
                        <HeadRow role='row'>
                            <div role='columnheader'>{t.columnWhatHappens}</div>
                            <div role='columnheader'>{t.columnRuleType}</div>
                            <div role='columnheader'>{t.columnShownIn}</div>
                            <End role='columnheader'>{t.columnRules}</End>
                            <div role='columnheader' />
                        </HeadRow>
                        {visibleGroups.map((group) => {
                            const tone = groupTones[group.key];
                            return (
                                <GroupBox key={group.key} role='rowgroup' data-automationtestid={`rules-home-group-${group.key}`}>
                                    <GroupHeader tone={tone} role='row'>
                                        <GroupIconTile tone={tone} aria-hidden='true'><GroupIcon icon={group.icon} /></GroupIconTile>
                                        <div role='rowheader'>
                                            <h2>{t[group.key]}</h2>
                                            <p>{t[`${group.key}Blurb`]}</p>
                                        </div>
                                    </GroupHeader>
                                    {group.ruleTypes.map((ruleType) => {
                                        const { name, description, useCases } = ruleTypeText(ruleType);
                                        const count = counts[ruleType.key];
                                        return (
                                            <Row
                                                key={ruleType.key}
                                                tone={tone}
                                                role='row'
                                                data-automationtestid={`rules-home-${ruleType.key}-row`}
                                                onMouseEnter={ruleType.isSettings ? undefined : () => replayDiagram(ruleType.key)}
                                            >
                                                {/* Settings rows have no picture, so their text starts in the first column. */}
                                                {!ruleType.isSettings &&
                                                    <Picture role='cell'>
                                                        <EffectDiagram key={diagramPlays[ruleType.key] ?? 0} ruleType={ruleType.key} tone={tone} />
                                                    </Picture>
                                                }
                                                <Main role='cell' sx={ruleType.isSettings ? { gridColumn: '1 / 3' } : undefined}>
                                                    <RuleName
                                                        component='button'
                                                        underline='hover'
                                                        data-automationtestid={`rules-home-${ruleType.key}-name`}
                                                        onClick={() => router.push(ruleType.isSettings ? SIMILARITY_SETTINGS_PATH : ruleTypePath(ruleType.key))}
                                                    >
                                                        {name}
                                                    </RuleName>
                                                    <p>{description}</p>
                                                    <Uses>
                                                        <Muted>{t.exampleUseCasesLabel}</Muted>
                                                        {useCases.map((useCase) => <UseTag key={useCase} tone={tone}>{useCase}</UseTag>)}
                                                    </Uses>
                                                </Main>
                                                <div role='cell'>
                                                    {ruleType.shownIn.length > 0 &&
                                                        <Where>
                                                            {ruleType.shownIn.map((shownIn) => (
                                                                <span key={shownIn}>{shownInIcons[shownIn]}{t[shownInLabelKeys[shownIn]]}</span>
                                                            ))}
                                                        </Where>
                                                    }
                                                </div>
                                                <End role='cell'>
                                                    {!ruleType.isSettings && (count === undefined
                                                        ? <NoRules>–</NoRules>
                                                        : count > 0
                                                            ? <RuleCount>{count.toLocaleString('en-US')}</RuleCount>
                                                            : <NoRules>{t.noRulesYet}</NoRules>)}
                                                </End>
                                                <RowActions role='cell'>
                                                    {ruleType.isSettings
                                                        ? <ActionButton onClick={() => router.push(SIMILARITY_SETTINGS_PATH)}>
                                                            <RowActionLabel data-automationtestid={`rules-home-${ruleType.key}-manage`}>
                                                                <InstantMixPrimaryIcon width={18} height={18} />{t.actionManage}
                                                            </RowActionLabel>
                                                        </ActionButton>
                                                        : <>
                                                            <ActionButton onClick={() => router.push(ruleTypePath(ruleType.key))}>
                                                                <RowActionLabel data-automationtestid={`rules-home-${ruleType.key}-view`}>
                                                                    <VisibilityOutlined />{t.actionView}
                                                                </RowActionLabel>
                                                            </ActionButton>
                                                            <ActionButton onClick={() => router.push(ruleTypePath(ruleType.key, true))}>
                                                                <RowActionLabel data-automationtestid={`rules-home-${ruleType.key}-create`}>
                                                                    <Add />{t.actionCreate}
                                                                </RowActionLabel>
                                                            </ActionButton>
                                                        </>
                                                    }
                                                </RowActions>
                                            </Row>
                                        );
                                    })}
                                </GroupBox>
                            );
                        })}
                    </Table>
                }
            </Content>
        </Page>
    );
};

export default RulesHome;
