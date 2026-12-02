import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useRef, useState } from 'react';
import Add from '@mui/icons-material/Add';
import Replay from '@mui/icons-material/Replay';
import ArrowForwardIos from '@mui/icons-material/ArrowForwardIos';
import Button from '@/components/ui/common/elements/input/Button/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { useTranslation } from '@/store';
import { RuleTypeKey } from '@/components/ui/pages/personalization-settings/rules-home/rule-types';
import EffectDiagram from '@/components/ui/pages/personalization-settings/rules-home/EffectDiagram';
import { groupTones } from '@/components/ui/pages/personalization-settings/rules-home/group-tones';
import { useRulesData } from '@/components/ui/pages/personalization-settings/rule-type/useRulesData';
import { useRuleCounts } from '@/components/ui/pages/personalization-settings/rules-home/useRuleCounts';
import RulesTable, { ListToolButtons } from '@/components/ui/pages/personalization-settings/rule-type/RulesTable';
import { KNOWLEDGE_BASE_ARTICLES } from '@/components/ui/pages/personalization-settings/rule-type/knowledge-base';
import OpenInNew from '@mui/icons-material/OpenInNew';
import { isTableRuleType, LIST_TOOL_ICON, LIST_TOOLS, ListTool } from '@/components/ui/pages/personalization-settings/rule-type/rule-rows';
import {
    findRuleType, RULES_HOME_PATH, shownInIcons, shownInLabelKeys
} from '@/components/ui/pages/personalization-settings/rules-home/rule-type-parts';
import ExcludedRules from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ExcludedRules/PageContent';
import InactiveRules from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/InactiveRules/PageContent';
import BlockedBrands from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/PageContent';
import BoostedProducts from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BoostedProducts/PageContent';
import ContextualGroups from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/PageContent';
import SimilarRules from '@/components/ui/pages/personalization-settings/rules-settings/SimilarRules/PageContent';
import CrossSellProductRules from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/PageContent';
import CategoryCrossSellRules from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/PageContent';
import BrandCrossSellRules from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/PageContent';
import { Breadcrumbs, Header, HeaderText, Page, SubTitle, Title } from '@/components/ui/pages/personalization-settings/rules-home/styles/Index.style';
import { BreadcrumbLink, Content } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Index.style';
import { Card, Cards } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Cards.style';
import {
    ExampleChip, HiddenList, KnowMore, Layout, ListBody, MiniStage, NotFound, Place, Side, SideBody, SideGroup, SideHead
} from '@/components/ui/pages/personalization-settings/rule-type/styles/Index.style';

// PROTOTYPE: new page — one page per rule type, opened by a rule type's name, View or Create on the rules
// home (/personalization-settings/rules-settings/<slug>, ?create=1 opens the create form). Same card style as
// Similarity / Generator / Updates, tinted in the rule's group colour: what the rule does with the rules
// table's diagram, then the console's own list for that type (rules-settings/**/PageContent) with its
// create, edit, import and delete dialogs.

const RULE_LISTS: Partial<Record<RuleTypeKey, React.FC>> = {
    excludedProducts: ExcludedRules,
    inactiveProducts: InactiveRules,
    boostedProducts: BoostedProducts,
    contextualGroups: ContextualGroups,
    blockedBrands: BlockedBrands,
    similarProductRules: SimilarRules,
    crossSellProductRules: CrossSellProductRules,
    categoryCrossSellRules: CategoryCrossSellRules,
    brandCrossSellRules: BrandCrossSellRules,
};

const upperFirst = (key: string) => key.charAt(0).toUpperCase() + key.slice(1);

const RuleTypePage: React.FC<{ slug: string }> = ({ slug }) => {
    const router = useRouter();
    const { translations } = useTranslation();
    const t = translations.personalizationRuleType!;
    const home = translations.personalizationRulesHome!;
    const isLoaded = useRulesData();
    const counts = useRuleCounts();
    const [plays, setPlays] = useState(0);
    const rulesRef = useRef<HTMLDivElement>(null);
    const found = findRuleType(slug);
    const wantsCreate = router.query.create === '1';

    // The console's list owns the create form; its own New Rule button is hidden (ListBody), so the page
    // header's New rule, the example chips and ?create=1 from the rules home all press it.
    const openCreateForm = () => {
        rulesRef.current?.querySelector<HTMLButtonElement>('button.MuiButton-contained:has(svg[data-testid="AddIcon"])')?.click();
    };

    // Import, Export and Delete all live in the console list's header (hidden); the page header and the table's
    // toolbar press them.
    // Only the hidden list is searched, so the toolbar's own look-alike buttons are never matched.
    const hiddenListRef = useRef<HTMLDivElement>(null);
    const [listTools, setListTools] = useState<Array<ListTool>>([]);
    const listToolButton = (tool: ListTool) =>
        hiddenListRef.current?.querySelector<HTMLButtonElement>(`button:has(svg[data-testid="${LIST_TOOL_ICON[tool]}"])`) ?? null;
    const pressListTool = (tool: ListTool) => listToolButton(tool)?.click();

    // Offer only the tools the console list shows this user: Delete all is for superusers and developers.
    useEffect(() => {
        if (!isLoaded) return;
        const timer = window.setTimeout(() => setListTools(LIST_TOOLS.filter((tool) => listToolButton(tool))), 0);
        return () => window.clearTimeout(timer);
    }, [isLoaded, slug]);

    useEffect(() => {
        if (!isLoaded || !wantsCreate) return;
        const timer = window.setTimeout(() => {
            openCreateForm();
            router.replace({ pathname: router.pathname, query: { ruleType: slug } }, undefined, { shallow: true });
        }, 300);
        return () => window.clearTimeout(timer);
    }, [isLoaded, wantsCreate, router, slug]);

    const breadcrumbs = (current?: string) => (
        <Breadcrumbs>
            <span>{t.breadcrumbRoot}</span>
            <ArrowForwardIos />
            <BreadcrumbLink component={Link} href={RULES_HOME_PATH} underline='hover' data-automationtestid='rule-type-breadcrumb-rules'>
                {t.breadcrumbParent}
            </BreadcrumbLink>
            {current && <><ArrowForwardIos /><span>{current}</span></>}
        </Breadcrumbs>
    );

    if (!found || !RULE_LISTS[found.ruleType.key]) {
        return (
            <Page>
                <Header><HeaderText>{breadcrumbs()}</HeaderText></Header>
                <Content>
                    <Cards>
                        <Card>
                            <NotFound>
                                <h2>{t.notFoundTitle}</h2>
                                <p>{t.notFoundDescription}</p>
                                <Button variant='outlined' onClick={() => router.push(RULES_HOME_PATH)}>{t.breadcrumbParent}</Button>
                            </NotFound>
                        </Card>
                    </Cards>
                </Content>
            </Page>
        );
    }

    const { group, ruleType } = found;
    const tone = groupTones[group.key];
    const RuleList = RULE_LISTS[ruleType.key]!;
    const name = home[`${ruleType.key}Name`] as string;
    const useCases = Array.from({ length: ruleType.useCaseCount }, (_, i) => home[`${ruleType.key}UseCase${i + 1}`] as string);
    const count = counts[ruleType.key];
    // Import and Export sit with New rule; Delete all stays in the table's toolbar.
    const headerTools = isTableRuleType(ruleType.key) ? listTools.filter((tool) => tool !== 'purge') : [];
    const countText = count === undefined ? '' : count === 1 ? t.ruleCountOne : t.ruleCountOther.replace('__count__', count.toLocaleString('en-US'));

    return (
        <Page>
            <Header data-automationtestid='page-header'>
                <HeaderText>
                    {breadcrumbs(name)}
                    <div>
                        <Title data-automationtestid='page-headerName'>{name}</Title>
                        <SubTitle data-automationtestid='page-subHeaderName'>
                            {home[`${ruleType.key}Description`] as string}{countText && ` ${countText}`}
                        </SubTitle>
                    </div>
                </HeaderText>
                {headerTools.length > 0 &&
                    <ListToolButtons tools={headerTools} empty={!count} onTool={pressListTool} />
                }
                <Button
                    variant='contained'
                    startIcon={<Add />}
                    disabled={!isLoaded}
                    onClick={openCreateForm}
                    data-automationtestid='rule-type-new-rule'
                >
                    {t.newRule}
                </Button>
            </Header>
            <Content>
                <Layout>
                    <Card ref={rulesRef} aria-label={name} data-automationtestid={`rule-type-${ruleType.key}-rules`}>
                        {!isLoaded
                            ? <ListBody><PageSkeleton type={skeletonType.ADMIN_TABLE_SKELETON} loading><div /></PageSkeleton></ListBody>
                            : isTableRuleType(ruleType.key)
                                ? <>
                                    <RulesTable ruleType={ruleType.key} tone={tone} onCreate={openCreateForm} tools={listTools} onTool={pressListTool} />
                                    {/* The console's list stays mounted, unseen, for its create and edit dialogs (they open in portals). */}
                                    <HiddenList ref={hiddenListRef} aria-hidden='true'><RuleList /></HiddenList>
                                </>
                                // Contextual groups keep the console's drag-and-drop group editor.
                                : <ListBody><RuleList /></ListBody>}
                    </Card>
                    <Side>
                        <Card aria-labelledby='rule-type-how-title' data-automationtestid={`rule-type-${ruleType.key}-explain`}>
                            <SideBody>
                                <SideHead>
                                    <h2 id='rule-type-how-title'>{t.howItWorks}</h2>
                                    <Button
                                        size='small'
                                        variant='text'
                                        startIcon={<Replay />}
                                        aria-label={t.replayLabel}
                                        onClick={() => setPlays((n) => n + 1)}
                                        data-automationtestid='rule-type-replay'
                                    >
                                        {t.replay}
                                    </Button>
                                </SideHead>
                                <MiniStage tone={tone} onMouseEnter={() => setPlays((n) => n + 1)}>
                                    <EffectDiagram key={plays} ruleType={ruleType.key} tone={tone} />
                                </MiniStage>
                                <p>{t[`explain${upperFirst(ruleType.key)}`] as string}</p>
                                <SideGroup>
                                    <b>{t.startFromExample}</b>
                                    <span>
                                        {useCases.map((useCase) => (
                                            <ExampleChip
                                                key={useCase}
                                                type='button'
                                                tone={tone}
                                                disabled={!isLoaded}
                                                aria-label={t.startFromExampleLabel.replace('__useCase__', useCase)}
                                                onClick={openCreateForm}
                                            >
                                                <Add aria-hidden='true' />{useCase}
                                            </ExampleChip>
                                        ))}
                                    </span>
                                </SideGroup>
                                <SideGroup>
                                    <b>{t.shownIn}</b>
                                    <span>
                                        {ruleType.shownIn.map((where) => (
                                            <Place key={where}>{shownInIcons[where]}{home[shownInLabelKeys[where]] as string}</Place>
                                        ))}
                                    </span>
                                </SideGroup>
                                {KNOWLEDGE_BASE_ARTICLES[ruleType.key] &&
                                    <KnowMore
                                        href={KNOWLEDGE_BASE_ARTICLES[ruleType.key]}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        aria-label={t.knowMoreLabel.replace('__name__', name)}
                                        data-automationtestid='rule-type-know-more'
                                    >
                                        {t.knowMore}<OpenInNew aria-hidden='true' />
                                    </KnowMore>
                                }
                            </SideBody>
                        </Card>
                    </Side>
                </Layout>
            </Content>
        </Page>
    );
};

export default RuleTypePage;
