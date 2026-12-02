// PROTOTYPE: round 1 of the Banners list exploration (archived 2026-12-01, kept for comparison; see list-variants/archive/README.md).
import React, { useState } from 'react';
import { Banner, BANNER_PLACEMENTS, BannerStatus } from '@/models/Banner';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import Switch from '@/components/ui/common/elements/input/Switch';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import { RootState, useAppSelector, useTranslation } from '@/store';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import MenuAction from '@/components/ui/pages/visual-promotions/banners/MenuAction';
import useOpenBanner from '@/components/ui/pages/visual-promotions/banners/useOpenBanner';
import UsedIn from '@/components/ui/pages/visual-promotions/banners/list-variants/UsedIn';
import BannerMedia from '@/components/ui/pages/visual-promotions/banners/list-variants/BannerMedia';
import SearchField from '@/components/ui/pages/visual-promotions/banners/list-variants/SearchField';
import useEnabledToggle from '@/components/ui/pages/visual-promotions/banners/list-variants/useEnabledToggle';
import { formatSchedule, getBannerStatus } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { countByStatus, matchesQuery, SortKey, sortBanners, STATUS_ORDER } from '@/components/ui/pages/visual-promotions/banners/list-variants/filters';
import { ChipBox, PlacementChip, StatusText } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';
import { Card, CardBody, CardFooter, CardGrid, CardMeta, CardTitleRow, ListArea, MediaButton, NameButton, SortControl, StatusTabs, Toolbar } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/ListVariants.style';

type TabValue = 'all' | BannerStatus;

// Direction 2, "Gallery" (layout: visual-first). One card per banner with its artwork large enough to recognise,
// status tabs with counts instead of column filters, search and a sort.
const Gallery: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const { banners, tableState } = useAppSelector((state: RootState) => state.bannersState);
    const [tab, setTab] = useState<TabValue>('all');
    const [query, setQuery] = useState('');
    const [sort, setSort] = useState<SortKey>('updated');
    const { loadingIds, toggle } = useEnabledToggle();
    const openBanner = useOpenBanner();

    const counts = countByStatus(banners);
    const visible = sortBanners(
        banners.filter((b: Banner) => (tab === 'all' || getBannerStatus(b) === tab) && matchesQuery(b, query)),
        sort
    );

    const emptyText = query.trim()
        ? t.listNoResultsText.replace('__query__', query.trim())
        : t.listNoStatusText.replace('__status__', tab === 'all' ? '' : t[`status-${tab}`].toLowerCase());

    return (
        <ListArea data-automationtestid='list'>
            <Toolbar>
                <SearchField value={query} placeholder={t.searchPlaceholder} onChange={setQuery} />
                <SortControl>
                    <label id='banner-sort-label'>{t.listSortLabel}</label>
                    <StandardSelect
                        size='small'
                        variant='outlined'
                        value={sort}
                        SelectDisplayProps={{ 'aria-labelledby': 'banner-sort-label' } as React.HTMLAttributes<HTMLDivElement>}
                        onChange={(event) => setSort(event.target.value as SortKey)}
                        data-automationtestid='banner-sort'
                    >
                        <MenuItem value='updated'>{t.listSortUpdated}</MenuItem>
                        <MenuItem value='name'>{t.listSortName}</MenuItem>
                        <MenuItem value='usage'>{t.listSortUsage}</MenuItem>
                    </StandardSelect>
                </SortControl>
            </Toolbar>
            <StatusTabs>
                <Tabs value={tab} onChange={(_event: React.SyntheticEvent, value: TabValue) => setTab(value)} aria-label={t.listColumnStatusLabel}>
                    <Tab value='all' label={`${t.listTabAll} (${banners.length})`} data-automationtestid='banner-tab-all' />
                    {STATUS_ORDER.map((status) => (
                        <Tab key={status} value={status} label={`${t[`status-${status}`]} (${counts[status]})`} data-automationtestid={`banner-tab-${status}`} />
                    ))}
                </Tabs>
            </StatusTabs>
            {visible.length === 0
                ? <NoDataBox text={emptyText} />
                : (
                    <CardGrid>
                        {visible.map((banner: Banner) => {
                            const status = getBannerStatus(banner);
                            return (
                                <Card key={banner.id} active={tableState.activeId === banner.id} data-automationtestid='banner-card'>
                                    <MediaButton type='button' tabIndex={-1} onClick={() => openBanner(banner)} aria-hidden='true'>
                                        <BannerMedia banner={banner} />
                                    </MediaButton>
                                    <CardBody>
                                        <CardTitleRow>
                                            <NameButton
                                                type='button'
                                                title={banner.name}
                                                onClick={() => openBanner(banner)}
                                                data-automationtestid='banner-name'
                                            >
                                                {banner.name}
                                            </NameButton>
                                            <MenuAction bannerId={banner.id} />
                                        </CardTitleRow>
                                        <CardMeta>
                                            <StatusText status={status}>{t[`status-${status}`]}</StatusText>
                                            <span aria-hidden='true'>·</span>
                                            <span>{formatSchedule(banner, translations)}</span>
                                        </CardMeta>
                                        <ChipBox>
                                            {BANNER_PLACEMENTS.filter((p) => banner.placements.includes(p)).map((p) => (
                                                <PlacementChip key={p} label={t[`placement-${p}`]} />
                                            ))}
                                        </ChipBox>
                                    </CardBody>
                                    <CardFooter>
                                        <UsedIn banner={banner} />
                                        <Switch
                                            checked={banner.enabled}
                                            label={banner.enabled ? t.listEnabledLabel : t.listDisabledLabel}
                                            onChange={(event) => toggle(banner, event.target.checked)}
                                            disabled={loadingIds.has(banner.id)}
                                            isLoading={loadingIds.has(banner.id)}
                                            data-automationtestid='banner-enabled-switch'
                                        />
                                    </CardFooter>
                                </Card>
                            );
                        })}
                    </CardGrid>
                )}
        </ListArea>
    );
};

export default Gallery;
