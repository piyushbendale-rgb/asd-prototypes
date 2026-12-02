// PROTOTYPE: round 1 of the Banners list exploration (archived 2026-12-01, kept for comparison; see list-variants/archive/README.md).
import dayjs from 'dayjs';
import React, { useMemo, useState } from 'react';
import { Banner, BANNER_PLACEMENTS, BannerStatus } from '@/models/Banner';
import Icons from '@/components/ui/common/elements/Icons';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import Switch from '@/components/ui/common/elements/input/Switch';
import { RootState, useAppSelector, useTranslation } from '@/store';
import MenuAction from '@/components/ui/pages/visual-promotions/banners/MenuAction';
import useOpenBanner from '@/components/ui/pages/visual-promotions/banners/useOpenBanner';
import UsedIn from '@/components/ui/pages/visual-promotions/banners/list-variants/UsedIn';
import BannerThumbnail from '@/components/ui/pages/visual-promotions/banners/BannerThumbnail';
import SearchField from '@/components/ui/pages/visual-promotions/banners/list-variants/SearchField';
import useEnabledToggle from '@/components/ui/pages/visual-promotions/banners/list-variants/useEnabledToggle';
import { formatSchedule, getBannerStatus } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { matchesQuery, STATUS_ORDER } from '@/components/ui/pages/visual-promotions/banners/list-variants/filters';
import { ChipBox, PlacementChip } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';
import { Bar, BarNote, GroupHeader, ListArea, NameButton, ScheduleGrid, ScheduleHead, ScheduleRow, ScheduleName, ScheduleNameText, TimelineAxis, TimelineTick, TimelineToday, Toolbar, Track } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/ListVariants.style';

const DAY = 24 * 60 * 60 * 1000;
const WEEKS_BEFORE = 2;
const WEEKS_AFTER = 8;

// Within a group: what's ending or starting soonest first.
const groupSort: Record<BannerStatus, (_a: Banner, _b: Banner) => number> = {
    [BannerStatus.LIVE]: (a, b) => (a.endAt ?? '9999').localeCompare(b.endAt ?? '9999'),
    [BannerStatus.SCHEDULED]: (a, b) => (a.startAt ?? '').localeCompare(b.startAt ?? ''),
    [BannerStatus.EXPIRED]: (a, b) => (b.endAt ?? '').localeCompare(a.endAt ?? ''),
    [BannerStatus.OFF]: (a, b) => a.name.localeCompare(b.name),
    [BannerStatus.DRAFT]: (a, b) => a.name.localeCompare(b.name),
};

// Direction 3, "Schedule" (information order: time-first). Banners grouped by Live now · Coming up · Ended ·
// Disabled, each with a bar on a shared timeline (2 weeks back, 8 ahead) so overlaps and gaps show at a glance.
const Schedule: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const { banners, tableState } = useAppSelector((state: RootState) => state.bannersState);
    const [query, setQuery] = useState('');
    const [collapsed, setCollapsed] = useState<Set<BannerStatus>>(new Set());
    const { loadingIds, toggle } = useEnabledToggle();
    const openBanner = useOpenBanner();

    // The window starts on the Monday two weeks back, so ticks fall on week starts.
    const { windowStart, windowEnd, ticks, todayAt } = useMemo(() => {
        const start = dayjs().startOf('day').subtract(WEEKS_BEFORE, 'week').day(1);
        const end = start.add(WEEKS_BEFORE + WEEKS_AFTER, 'week');
        const span = end.valueOf() - start.valueOf();
        return {
            windowStart: start,
            windowEnd: end,
            ticks: Array.from({ length: WEEKS_BEFORE + WEEKS_AFTER }, (_, i) => start.add(i, 'week')),
            todayAt: (Date.now() - start.valueOf()) / span,
        };
    }, []);
    const span = windowEnd.valueOf() - windowStart.valueOf();
    const at = (time: number) => Math.min(1, Math.max(0, (time - windowStart.valueOf()) / span));

    const visible = banners.filter((b: Banner) => matchesQuery(b, query));
    const groups = STATUS_ORDER
        .map((status) => ({ status, items: visible.filter((b: Banner) => getBannerStatus(b) === status).sort(groupSort[status]) }))
        .filter((group) => group.items.length > 0);

    const toggleGroup = (status: BannerStatus) => setCollapsed((current) => {
        const next = new Set(current);
        if (next.has(status)) next.delete(status); else next.add(status);
        return next;
    });

    const renderTrack = (banner: Banner, status: BannerStatus) => {
        const start = banner.startAt ? dayjs(banner.startAt).valueOf() : -Infinity;
        const end = banner.endAt ? dayjs(banner.endAt).valueOf() : Infinity;
        if (end < windowStart.valueOf()) {
            return <BarNote>{t.scheduleEndedBefore.replace('__date__', windowStart.format('MM/DD'))}</BarNote>;
        }
        if (start > windowEnd.valueOf()) {
            return <BarNote>{t.scheduleStartsAfter.replace('__date__', windowEnd.format('MM/DD'))}</BarNote>;
        }
        const left = at(start);
        const right = at(end);
        return (
            <Bar
                status={status}
                openStart={start < windowStart.valueOf()}
                openEnd={end > windowEnd.valueOf()}
                style={{ left: `${left * 100}%`, width: `${Math.max(right - left, 1 / span * DAY) * 100}%` }}
                title={formatSchedule(banner, translations)}
            />
        );
    };

    return (
        <ListArea data-automationtestid='list'>
            <Toolbar>
                <SearchField value={query} placeholder={t.searchPlaceholder} onChange={setQuery} />
            </Toolbar>
            {groups.length === 0
                ? <NoDataBox text={t.listNoResultsText.replace('__query__', query.trim())} />
                : (
                    <ScheduleGrid role='table' aria-label={t.pageHeader}>
                        <ScheduleHead role='row'>
                            <span role='columnheader'>{t.listColumnBannerLabel}</span>
                            <span role='columnheader'>{t.listColumnPlacementsLabel}</span>
                            <TimelineAxis role='columnheader' aria-label={t.scheduleTimelineLabel}>
                                {/* A line every week, a date every other week so labels never collide on a laptop. */}
                                {ticks.map((tick, index) => (
                                    <TimelineTick key={tick.valueOf()} style={{ left: `${at(tick.valueOf()) * 100}%` }}>
                                        {index % 2 === 0 ? tick.format('MMM D') : ''}
                                    </TimelineTick>
                                ))}
                                <TimelineToday style={{ left: `${todayAt * 100}%` }}>{t.scheduleToday}</TimelineToday>
                            </TimelineAxis>
                            <span role='columnheader'>{t.listColumnUsedInLabel}</span>
                            <span role='columnheader'>{t.listColumnEnabledLabel}</span>
                            <span role='columnheader' aria-label={t.listColumnOptionsLabel} />
                        </ScheduleHead>
                        {groups.map(({ status, items }) => {
                            const isOpen = !collapsed.has(status);
                            const groupName = t[`scheduleGroup-${status}`];
                            return (
                                <React.Fragment key={status}>
                                    <GroupHeader role='row'>
                                        <button
                                            type='button'
                                            role='cell'
                                            aria-expanded={isOpen}
                                            aria-label={t.scheduleGroupToggle.replace('__group__', groupName)}
                                            onClick={() => toggleGroup(status)}
                                            data-automationtestid={`schedule-group-${status}`}
                                        >
                                            {isOpen ? <Icons.ExpandMore /> : <Icons.ChevronRight />}
                                            <span>{groupName}</span>
                                            <span>{items.length}</span>
                                        </button>
                                    </GroupHeader>
                                    {isOpen && items.map((banner: Banner) => (
                                        <ScheduleRow key={banner.id} role='row' active={tableState.activeId === banner.id} data-automationtestid='schedule-row'>
                                            <ScheduleName role='cell'>
                                                <BannerThumbnail content={banner.desktop} />
                                                <ScheduleNameText>
                                                    <NameButton type='button' title={banner.name} onClick={() => openBanner(banner)} data-automationtestid='banner-name'>
                                                        {banner.name}
                                                    </NameButton>
                                                    <span>{banner.startAt || banner.endAt ? formatSchedule(banner, translations) : t.scheduleNoDates}</span>
                                                </ScheduleNameText>
                                            </ScheduleName>
                                            <ChipBox role='cell'>
                                                {BANNER_PLACEMENTS.filter((p) => banner.placements.includes(p)).map((p) => (
                                                    <PlacementChip key={p} label={t[`placement-${p}`]} />
                                                ))}
                                            </ChipBox>
                                            <Track role='cell' style={{ ['--today' as string]: `${todayAt * 100}%` }}>
                                                {renderTrack(banner, status)}
                                            </Track>
                                            <span role='cell'><UsedIn banner={banner} /></span>
                                            <span role='cell'>
                                                <Switch
                                                    checked={banner.enabled}
                                                    label={banner.enabled ? t.listEnabledLabel : t.listDisabledLabel}
                                                    onChange={(event) => toggle(banner, event.target.checked)}
                                                    disabled={loadingIds.has(banner.id)}
                                                    isLoading={loadingIds.has(banner.id)}
                                                    data-automationtestid='banner-enabled-switch'
                                                />
                                            </span>
                                            <span role='cell'><MenuAction bannerId={banner.id} /></span>
                                        </ScheduleRow>
                                    ))}
                                </React.Fragment>
                            );
                        })}
                    </ScheduleGrid>
                )}
        </ListArea>
    );
};

export default Schedule;
