import dayjs from 'dayjs';
import React, { useMemo } from 'react';
import { useTranslation } from '@/store';
import { Banner, BannerStatus } from '@/models/Banner';
import { formatSchedule } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { Bar, BarNote, TimelineTick, TimelineToday, Track } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/ListVariants.style';

const DAY = 24 * 60 * 60 * 1000;
const WEEKS_BEFORE = 2;
const WEEKS_AFTER = 8;

// A shared 10-week window (2 back, 8 ahead) starting on a Monday, and where a time falls in it (0–1).
export const useTimeline = () => useMemo(() => {
    const start = dayjs().startOf('day').subtract(WEEKS_BEFORE, 'week').day(1);
    const end = start.add(WEEKS_BEFORE + WEEKS_AFTER, 'week');
    const span = end.valueOf() - start.valueOf();
    return {
        start,
        end,
        span,
        ticks: Array.from({ length: WEEKS_BEFORE + WEEKS_AFTER }, (_, i) => start.add(i, 'week')),
        at: (time: number) => Math.min(1, Math.max(0, (time - start.valueOf()) / span)),
        todayAt: (Date.now() - start.valueOf()) / span,
    };
}, []);

export type TimelineWindow = ReturnType<typeof useTimeline>;

// Week lines with a date every other week, and the Today marker.
export const TimelineScale: React.FC<{ timeline: TimelineWindow }> = ({ timeline }) => {
    const { translations } = useTranslation();
    return (
        <>
            {timeline.ticks.map((tick, index) => (
                <TimelineTick key={tick.valueOf()} style={{ left: `${timeline.at(tick.valueOf()) * 100}%` }}>
                    {index % 2 === 0 ? tick.format('MMM D') : ''}
                </TimelineTick>
            ))}
            <TimelineToday style={{ left: `${timeline.todayAt * 100}%` }}>{translations.banners!.scheduleToday}</TimelineToday>
        </>
    );
};

// One banner's dates as a bar on the window. Open (square) ends mean it runs on past the window.
export const TimelineTrack: React.FC<{ banner: Banner; status: BannerStatus; timeline: TimelineWindow }> = ({ banner, status, timeline }) => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const start = banner.startAt ? dayjs(banner.startAt).valueOf() : -Infinity;
    const end = banner.endAt ? dayjs(banner.endAt).valueOf() : Infinity;

    let content: React.ReactNode;
    if (end < timeline.start.valueOf()) {
        content = <BarNote>{t.scheduleEndedBefore.replace('__date__', timeline.start.format('MM/DD'))}</BarNote>;
    } else if (start > timeline.end.valueOf()) {
        content = <BarNote>{t.scheduleStartsAfter.replace('__date__', timeline.end.format('MM/DD'))}</BarNote>;
    } else {
        const left = timeline.at(start);
        const right = timeline.at(end);
        content = (
            <Bar
                status={status}
                openStart={start < timeline.start.valueOf()}
                openEnd={end > timeline.end.valueOf()}
                style={{ left: `${left * 100}%`, width: `${Math.max(right - left, DAY / timeline.span) * 100}%` }}
                title={formatSchedule(banner, translations)}
            />
        );
    }
    return <Track style={{ ['--today' as string]: `${timeline.todayAt * 100}%` }}>{content}</Track>;
};
