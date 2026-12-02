// PROTOTYPE: new — "How far back the generator looks" (reference: generator-settings-split.html). One row per
// data source, each on its own range: slider, exact box and the window in plain words. The two settings that
// belong to a window sit under it (top searches under Searches, Universal group under Trending).
import React from 'react';
import TrendingUp from '@mui/icons-material/TrendingUp';
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import ScheduleOutlined from '@mui/icons-material/ScheduleOutlined';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import ShoppingCartOutlined from '@mui/icons-material/ShoppingCartOutlined';
import Switch from '@/components/ui/common/elements/input/Switch';
import { useTranslation } from '@/store';
import { WindowUnit, windowInDays } from '@/components/ui/pages/personalization-settings/generator-settings/preview-data';
import {
    defaultOf, FieldMessage, formatNumber, NumberInput, NumberSpec, RangeSlider, useSafeNumber, useSettingField
} from '@/components/ui/pages/personalization-settings/generator-settings/SettingField';
import { Card, Hint, Kicker } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Cards.style';
import {
    CardHead, CardSection, Extra, Plain, SourceGrid, SourceIcon, SourceName, SourceRow, ValueBox
} from '@/components/ui/pages/personalization-settings/generator-settings/styles/Index.style';

type Source = NumberSpec & { slug: string; title: string; source: string; icon: React.ReactNode; windowUnit: WindowUnit };

const PlainWindow: React.FC<{ spec: Source }> = ({ spec }) => {
    const { translations } = useTranslation();
    const t = translations.personalizationGeneratorSettings!;
    const n = useSafeNumber(spec);
    if (n === 0) return <Plain>{t.plainOff}</Plain>;
    const days = windowInDays(n, spec.windowUnit);
    if (days >= 365) {
        const years = +(days / 365).toFixed(1);
        return <Plain>{years >= 1.05 ? t.plainYears.replace('__count__', String(years)) : t.plainYear}</Plain>;
    }
    if (days >= 28) {
        const months = Math.round(days / 30.44);
        return <Plain>{months === 1 ? t.plainMonth : t.plainMonths.replace('__count__', String(months))}</Plain>;
    }
    const weeks = Math.round(days / 7);
    return <Plain>{weeks === 1 ? t.plainWeek : t.plainWeeks.replace('__count__', String(weeks))}</Plain>;
};

const TopSearches: React.FC<{ searchesOff: boolean }> = ({ searchesOff }) => {
    const { translations } = useTranslation();
    const t = translations.personalizationGeneratorSettings!;
    const name = 'settings.recs.numTopSearches';
    return (
        <Extra off={searchesOff}>
            <label htmlFor='x-num-top-searches'>{t.numTopSearchesName} <small>{t.numTopSearchesLabel}</small></label>
            <NumberInput
                id='x-num-top-searches'
                name={name}
                label={t.numTopSearchesLabel}
                unit={t.unitSearches}
                min={0}
                max={50000}
                numeric
                describedBy='x-num-top-searches-hint x-num-top-searches-message'
            />
            <span className='hint' id='x-num-top-searches-hint'>{searchesOff ? t.numTopSearchesOffHint : t.numTopSearchesHint}</span>
            <FieldMessage
                id='x-num-top-searches-message'
                name={name}
                label={t.numTopSearchesLabel}
                defaultText={`${formatNumber(defaultOf(name))} ${t.unitSearches}`}
                numeric
            />
        </Extra>
    );
};

const UniversalGroupOnly: React.FC = () => {
    const { translations } = useTranslation();
    const t = translations.personalizationGeneratorSettings!;
    const name = 'settings.topSell.filterTopSellers';
    const { value, setFieldValue } = useSettingField(name);
    return (
        <Extra asSwitch>
            <Switch
                checked={value === '1'}
                inputProps={{ role: 'switch', 'aria-labelledby': 'x-filter-top-sellers-label', 'aria-describedby': 'x-filter-top-sellers-hint' }}
                data-automationtestid='form-settings-topSell-filterTopSellers'
                onChange={(event) => setFieldValue(name, event.target.checked ? '1' : '0')}
            />
            <span className='text'>
                <b id='x-filter-top-sellers-label'>{t.filterTopSellersName} <small>{t.filterTopSellersLabel}</small></b>
                <span id='x-filter-top-sellers-hint'>{t.filterTopSellersHint}</span>
            </span>
        </Extra>
    );
};

const SourceControl: React.FC<{ spec: Source; extra?: React.ReactNode }> = ({ spec, extra }) => {
    const sliderId = `r-${spec.slug}`;
    const messageId = `${spec.slug}-message`;
    const fallback = defaultOf(spec.name);
    return (
        <SourceRow>
            <SourceGrid>
                <SourceName htmlFor={sliderId}>
                    <SourceIcon aria-hidden='true'>{spec.icon}</SourceIcon>
                    <span><b>{spec.title}</b><small>{spec.source}</small></span>
                </SourceName>
                <RangeSlider {...spec} id={sliderId} />
                <ValueBox className='value'>
                    <NumberInput {...spec} id={`${spec.slug}-value`} describedBy={messageId} />
                    <PlainWindow spec={spec} />
                </ValueBox>
                <FieldMessage id={messageId} name={spec.name} label={spec.label} numeric={spec.numeric} defaultText={`${formatNumber(fallback)} ${spec.unit}`} />
            </SourceGrid>
            {extra}
        </SourceRow>
    );
};

const HistoryCard: React.FC = () => {
    const { translations } = useTranslation();
    const t = translations.personalizationGeneratorSettings!;

    const sources: Array<Source> = [
        { slug: 'sales', name: 'settings.recs.salesMonths', label: t.salesMonthsLabel, title: t.salesName, source: t.salesSource, icon: <ShoppingCartOutlined />, min: 1, max: 60, unit: t.unitMonths, windowUnit: 'months' },
        { slug: 'views', name: 'settings.recs.clickStreamWeeks', label: t.clickStreamWeeksLabel, title: t.viewsName, source: t.viewsSource, icon: <VisibilityOutlined />, min: 1, max: 78, unit: t.unitWeeks, windowUnit: 'weeks' },
        { slug: 'searches', name: 'settings.recs.searchWeeks', label: t.searchWeeksLabel, title: t.searchesName, source: t.searchesSource, icon: <SearchOutlined />, min: 0, max: 52, unit: t.unitWeeks, windowUnit: 'weeks', numeric: true },
        { slug: 'trending', name: 'settings.topSell.rangeInDays', label: t.rangeInDaysLabel, title: t.trendingName, source: t.trendingSource, icon: <TrendingUp />, min: 7, max: 150, unit: t.unitDays, windowUnit: 'days' },
    ];
    const searchesOff = useSafeNumber(sources[2]) === 0;

    return (
        <Card aria-labelledby='generator-history-title' data-automationtestid='generator-settings-history-card'>
            <CardHead>
                <Kicker><span aria-hidden='true'><ScheduleOutlined /></span>{t.kickerHistory}</Kicker>
                <h2 id='generator-history-title'>{t.historyTitle}</h2>
                <p>{t.historyDescription}</p>
                <Hint>{t.historyHint}</Hint>
            </CardHead>
            <CardSection>
                <SourceControl spec={sources[0]} />
                <SourceControl spec={sources[1]} />
                <SourceControl spec={sources[2]} extra={<TopSearches searchesOff={searchesOff} />} />
                <SourceControl spec={sources[3]} extra={<UniversalGroupOnly />} />
            </CardSection>
        </Card>
    );
};

export default HistoryCard;
