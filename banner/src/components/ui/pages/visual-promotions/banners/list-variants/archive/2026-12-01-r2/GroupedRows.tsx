// PROTOTYPE: round 2 of the Banners list exploration (archived 2026-12-01, kept for comparison; see list-variants/archive/README.md).
import React, { useState } from 'react';
import { Banner } from '@/models/Banner';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import Switch from '@/components/ui/common/elements/input/Switch';
import { RootState, useAppSelector, useTranslation } from '@/store';
import MenuAction from '@/components/ui/pages/visual-promotions/banners/MenuAction';
import useOpenBanner from '@/components/ui/pages/visual-promotions/banners/useOpenBanner';
import UsedIn from '@/components/ui/pages/visual-promotions/banners/list-variants/UsedIn';
import { formatSchedule } from '@/components/ui/pages/visual-promotions/banners/helpers';
import BannerMedia from '@/components/ui/pages/visual-promotions/banners/list-variants/BannerMedia';
import SearchField from '@/components/ui/pages/visual-promotions/banners/list-variants/SearchField';
import useEnabledToggle from '@/components/ui/pages/visual-promotions/banners/list-variants/useEnabledToggle';
import StatusGroup, { useFoldedGroups } from '@/components/ui/pages/visual-promotions/banners/list-variants/StatusGroup';
import { groupByStatus, matchesQuery } from '@/components/ui/pages/visual-promotions/banners/list-variants/filters';
import { TimelineScale, TimelineTrack, useTimeline } from '@/components/ui/pages/visual-promotions/banners/list-variants/Timeline';
import { ListArea, MediaButton, NameButton, Toolbar } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/ListVariants.style';
import { Row, RowMedia, RowName, RowsHead, RowsTable, TimelineHead } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/Round2.style';

// Round 2, direction 2, "Grouped rows" (density: one row per banner). Status groups of rows, each row led by a
// wide preview, then the dates as a bar on a shared 10-week timeline, usage, the Enabled switch and the menu.
const GroupedRows: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const { banners, tableState } = useAppSelector((state: RootState) => state.bannersState);
    const [query, setQuery] = useState('');
    const { loadingIds, toggle } = useEnabledToggle();
    const openBanner = useOpenBanner();
    const folds = useFoldedGroups();
    const timeline = useTimeline();

    const groups = groupByStatus(banners.filter((b: Banner) => matchesQuery(b, query))).filter((g) => g.items.length > 0);
    const searching = query.trim() !== '';

    return (
        <ListArea data-automationtestid='list'>
            <Toolbar>
                <SearchField value={query} placeholder={t.searchPlaceholder} onChange={setQuery} />
            </Toolbar>
            {groups.length === 0
                ? <NoDataBox text={t.listNoResultsText.replace('__query__', query.trim())} />
                : (
                    <RowsTable>
                        <RowsHead aria-hidden='true'>
                            <span>{t.listColumnBannerLabel}</span>
                            <span />
                            <TimelineHead><TimelineScale timeline={timeline} /></TimelineHead>
                            <span>{t.listColumnUsedInLabel}</span>
                            <span>{t.listColumnEnabledLabel}</span>
                            <span />
                        </RowsHead>
                        {groups.map(({ status, items }) => (
                            <StatusGroup
                                key={status}
                                status={status}
                                count={items.length}
                                open={searching || folds.isOpen(status)}
                                onToggle={() => folds.toggle(status)}
                            >
                                {items.map((banner: Banner) => (
                                    <Row key={banner.id} active={tableState.activeId === banner.id} data-automationtestid='banner-row'>
                                        <RowMedia>
                                            <MediaButton type='button' tabIndex={-1} aria-hidden='true' onClick={() => openBanner(banner)}>
                                                <BannerMedia banner={banner} />
                                            </MediaButton>
                                        </RowMedia>
                                        <RowName>
                                            <NameButton type='button' title={banner.name} onClick={() => openBanner(banner)} data-automationtestid='banner-name'>
                                                {banner.name}
                                            </NameButton>
                                            <span>{banner.startAt || banner.endAt ? formatSchedule(banner, translations) : t.scheduleNoDates}</span>
                                        </RowName>
                                        <TimelineTrack banner={banner} status={status} timeline={timeline} />
                                        <UsedIn banner={banner} />
                                        <Switch
                                            checked={banner.enabled}
                                            label={banner.enabled ? t.listEnabledLabel : t.listDisabledLabel}
                                            onChange={(event) => toggle(banner, event.target.checked)}
                                            disabled={loadingIds.has(banner.id)}
                                            isLoading={loadingIds.has(banner.id)}
                                            data-automationtestid='banner-enabled-switch'
                                        />
                                        <MenuAction bannerId={banner.id} />
                                    </Row>
                                ))}
                            </StatusGroup>
                        ))}
                    </RowsTable>
                )}
        </ListArea>
    );
};

export default GroupedRows;
