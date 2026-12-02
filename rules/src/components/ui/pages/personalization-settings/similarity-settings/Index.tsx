import uniq from 'lodash/uniq';
import Link from 'next/link';
import React, { ChangeEvent, useEffect, useState } from 'react';
import InputAdornment from '@mui/material/InputAdornment';
import ArrowUpward from '@mui/icons-material/ArrowUpward';
import LocalOfferOutlined from '@mui/icons-material/LocalOfferOutlined';
import Icons from '@/components/ui/common/elements/Icons';
import { openSnackbarAction } from '@/store/snackbar/action';
import ArrowForwardIos from '@mui/icons-material/ArrowForwardIos';
import { ProcessedError } from '@/store/responseHandling/action';
import Switch from '@/components/ui/common/elements/input/Switch';
import TextField from '@/components/ui/common/elements/input/TextField';
import { getPersonalizationCategoriesAction } from '@/store/boost-admin/action';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { createOrUpdateCategorySettingsAction, getCategorySettingsAction } from '@/store/personalization-settings-category-settings/action';
import { createOrUpdateUpsellFilterEnabledAction, getSimilarProductRulesAction } from '@/store/personalization-settings-similar-product-rules/action';
import IgnoreAllButton from '@/components/ui/pages/personalization-settings/rules-settings/CategorySettings/IgnoreAllButton';
import IncludeAllButton from '@/components/ui/pages/personalization-settings/rules-settings/CategorySettings/IncludeAllButton';
import UpsellPreview from '@/components/ui/pages/personalization-settings/similarity-settings/UpsellPreview';
import ShopperPreview from '@/components/ui/pages/personalization-settings/similarity-settings/ShopperPreview';
import { Breadcrumbs, Header, HeaderText, Page, SearchBox, SubTitle, Title } from '@/components/ui/pages/personalization-settings/rules-home/styles/Index.style';
import { BreadcrumbLink, Content } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Index.style';
import {
    BulkActions, Card, Cards, CategoryGrid, CategoryName, CategoryRow, ControlBox, Demo, Explain, Hint, IgnoredTag, Kicker,
    NoCategories, Split, Summary, TableBar, TableSection, Td, Th
} from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Cards.style';

// PROTOTYPE: new page — Similarity Settings, opened from the rules home's "Manage" action. First built from
// Figma 120:2672; now laid out as the "shopper view" reference (similarity-settings-shopper.html): one card
// per setting, each with a live preview. Brings the console's Upsell Filter (Similar Rules tab) and Category
// Settings (Category Settings tab) together, reusing their thunks, Switch and Ignore/Include All buttons.

export const RULES_HOME_PATH = '/personalization-settings/rules-settings';

const SimilaritySettings: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const t = translations.personalizationSimilaritySettings!;
    const selectedWebsite = useSelectedWebsite();
    const { isLoading: isFeaturePermissionLoading } = useAppSelector((state: RootState) => state.featurePermissionsState);
    const { categorySettings, ignoredCategories } = useAppSelector((state: RootState) => state.personalizationSettingsCategorySettingsState);
    const { upsellFilterEnabled } = useAppSelector((state: RootState) => state.personalizationSettingsSimilarProductRulesState);
    const [isLoaded, setIsLoaded] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [isSavingUpsell, setIsSavingUpsell] = useState(false);
    const [savingCategoryIds, setSavingCategoryIds] = useState<Array<string>>([]);

    // Categories must be in the window cache before category settings are read (same order as the rules page).
    useEffect(() => {
        if (!selectedWebsite.siteId || isFeaturePermissionLoading) return;
        const load = async () => {
            await appDispatch(getPersonalizationCategoriesAction());
            await Promise.all([appDispatch(getCategorySettingsAction()), appDispatch(getSimilarProductRulesAction())]);
            setIsLoaded(true);
        };
        load();
    }, [appDispatch, selectedWebsite, isFeaturePermissionLoading]);

    const ignoredIds = ignoredCategories?.categoryIds ?? [];

    const saveIgnored = async (categoryIds: Array<string>) => {
        setIsSaving(true);
        try {
            await appDispatch(createOrUpdateCategorySettingsAction({ ...(ignoredCategories ?? { version: 1, categoryIds: [] }), categoryIds }));
        } catch (error) {
            appDispatch(openSnackbarAction('error', (error as ProcessedError).errorStringSet));
        } finally {
            setIsSaving(false);
        }
    };

    const toggleCategory = async (categoryId: string, ignore: boolean) => {
        setSavingCategoryIds((ids) => [...ids, categoryId]);
        await saveIgnored(ignore ? uniq([...ignoredIds, categoryId]) : ignoredIds.filter((id) => id !== categoryId));
        setSavingCategoryIds((ids) => ids.filter((id) => id !== categoryId));
    };

    const toggleUpsell = async (enabled: boolean) => {
        setIsSavingUpsell(true);
        try {
            await appDispatch(createOrUpdateUpsellFilterEnabledAction(enabled));
        } catch (error) {
            appDispatch(openSnackbarAction('error', (error as ProcessedError).errorStringSet));
        } finally {
            setIsSavingUpsell(false);
        }
    };

    const term = searchTerm.trim().toLowerCase();
    // Ignore All / Include All act on the categories in view, as the console's buttons act on the current page.
    const visibleCategories = categorySettings.filter((category) =>
        !term || category.name.toLowerCase().includes(term) || category.categoryId.includes(term));

    return (
        <Page>
            <Header data-automationtestid='page-header'>
                <HeaderText>
                    <Breadcrumbs>
                        <span>{t.breadcrumbRoot}</span>
                        <ArrowForwardIos />
                        <BreadcrumbLink component={Link} href={RULES_HOME_PATH} underline='hover' data-automationtestid='similarity-settings-breadcrumb-rules'>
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
                <Cards>
                    <Card aria-labelledby='upsell-boost-title' data-automationtestid='similarity-settings-upsell-card'>
                        <Split>
                            <Explain>
                                <Kicker><span aria-hidden='true'><ArrowUpward /></span>{t.kickerRanking}</Kicker>
                                <h2 id='upsell-boost-title'>{t.upsellBoostTitle}</h2>
                                <p>{t.upsellBoostDescription}</p>
                                <ControlBox>
                                    <b id='upsell-boost-control'>{t.upsellBoostTitle}</b>
                                    <span aria-hidden='true'>{upsellFilterEnabled ? t.switchOn : t.switchOff}</span>
                                    <Switch
                                        checked={upsellFilterEnabled}
                                        disabled={!isLoaded}
                                        isLoading={isSavingUpsell}
                                        inputProps={{ 'aria-labelledby': 'upsell-boost-control' }}
                                        data-automationtestid='similarity-settings-upsell-switch'
                                        onChange={(event: ChangeEvent<HTMLInputElement>) => toggleUpsell(event.target.checked)}
                                    />
                                </ControlBox>
                            </Explain>
                            <Demo>
                                <UpsellPreview upsell={upsellFilterEnabled} />
                            </Demo>
                        </Split>
                    </Card>

                    <Card aria-labelledby='ignored-categories-title' data-automationtestid='similarity-settings-categories-card'>
                        <Split>
                            <Explain>
                                <Kicker><span aria-hidden='true'><LocalOfferOutlined /></span>{t.kickerMatching}</Kicker>
                                <h2 id='ignored-categories-title'>{t.ignoredCategoriesTitle}</h2>
                                <p>{t.ignoredCategoriesDescription}</p>
                                <Hint>{t.ignoredCategoriesHint}</Hint>
                            </Explain>
                            <Demo>
                                <ShopperPreview
                                    categories={categorySettings}
                                    ignoredIds={ignoredIds}
                                    disabled={!isLoaded || isSaving}
                                    onToggleCategory={toggleCategory}
                                />
                            </Demo>
                        </Split>
                        <TableSection>
                            <TableBar>
                                <SearchBox sx={{ width: '424px' }} data-automationtestid='similarity-settings-search'>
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
                                <Summary data-automationtestid='similarity-settings-ignored-summary'>
                                    {isLoaded && <>
                                        <b>{ignoredIds.length}</b>{' '}
                                        {t.ignoredSummary.replace('__count__ ', '').replace('__total__', String(categorySettings.length))}
                                    </>}
                                </Summary>
                                <BulkActions>
                                    <IncludeAllButton
                                        variant='outlined'
                                        isSaving={isSaving}
                                        categories={visibleCategories}
                                        disabled={!isLoaded || !visibleCategories.some((category) => category.ignored)}
                                        updateSettings={(categoryIds) => saveIgnored(ignoredIds.filter((id) => !categoryIds.includes(id)))}
                                    />
                                    <IgnoreAllButton
                                        isSaving={isSaving}
                                        categories={visibleCategories}
                                        disabled={!isLoaded || visibleCategories.every((category) => category.ignored)}
                                        updateSettings={(categoryIds) => saveIgnored(uniq([...ignoredIds, ...categoryIds]))}
                                    />
                                </BulkActions>
                            </TableBar>
                            <PageSkeleton type={skeletonType.ADMIN_TABLE_SKELETON} loading={!isLoaded}>
                                <CategoryGrid role='table' data-automationtestid='similarity-settings-table'>
                                    <Th role='columnheader'>{t.columnCategory}</Th>
                                    <Th role='columnheader'>{t.columnCategoryId}</Th>
                                    <Th role='columnheader' alignEnd>{t.columnProducts}</Th>
                                    <Th role='columnheader' alignEnd>{t.columnIgnore}</Th>
                                    {visibleCategories.length === 0 &&
                                        <NoCategories data-automationtestid='similarity-settings-no-results'>
                                            <p>{term ? t.noResultsTitle.replace('__searchTerm__', searchTerm.trim()) : t.noCategoriesTitle}</p>
                                            <p>{term ? t.noResultsDescription : t.noCategoriesDescription}</p>
                                        </NoCategories>
                                    }
                                    {visibleCategories.map((category) => {
                                        const path = category.name.split(' > ');
                                        const leaf = path.pop();
                                        const ignored = Boolean(category.ignored);
                                        return (
                                            <CategoryRow key={category.categoryId} ignored={ignored} role='row'>
                                                <Td role='cell'>
                                                    <CategoryName ignored={ignored} title={category.name.replace(/ > /g, ' › ')}>
                                                        {path.length > 0 && <span className='parent'>{path.join(' › ')} ›</span>}
                                                        <span className='leaf'>{leaf}</span>
                                                        {ignored && <IgnoredTag>{t.ignoredTag}</IgnoredTag>}
                                                    </CategoryName>
                                                </Td>
                                                <Td role='cell' secondary>{category.categoryId}</Td>
                                                <Td role='cell' secondary alignEnd>{category.numProducts.toLocaleString('en-US')}</Td>
                                                <Td role='cell' alignEnd>
                                                    <Switch
                                                        checked={ignored}
                                                        isLoading={savingCategoryIds.includes(category.categoryId)}
                                                        inputProps={{ 'aria-label': `${t.columnIgnore} ${category.name}` }}
                                                        data-automationtestid={`similarity-settings-ignore-${category.categoryId}`}
                                                        onChange={(event: ChangeEvent<HTMLInputElement>) => toggleCategory(category.categoryId, event.target.checked)}
                                                    />
                                                </Td>
                                            </CategoryRow>
                                        );
                                    })}
                                </CategoryGrid>
                            </PageSkeleton>
                        </TableSection>
                    </Card>
                </Cards>
            </Content>
        </Page>
    );
};

export default SimilaritySettings;
