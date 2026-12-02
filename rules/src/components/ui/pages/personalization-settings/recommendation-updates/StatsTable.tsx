// PROTOTYPE: new — a rule / group list with an inline bar per product count, sortable by either column, with
// paging once it runs past one page (reference: recommendation-updates-two-columns.html).
import React, { useState } from 'react';
import UnfoldMore from '@mui/icons-material/UnfoldMore';
import ChevronLeft from '@mui/icons-material/ChevronLeft';
import ChevronRight from '@mui/icons-material/ChevronRight';
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { useTranslation } from '@/store';
import { formatCount } from '@/components/ui/pages/personalization-settings/recommendation-updates/CatalogCard';
import { BarTable, CountBar, EmptyRow, Pager, SortButton } from '@/components/ui/pages/personalization-settings/recommendation-updates/styles/Index.style';

type Row = { name: string; value: number };
type SortKey = 'name' | 'value';

const StatsTable: React.FC<{
    rows: Array<Row>;
    nameLabel: string;
    label: string;
    searchTerm?: string;
    empty: { title: string; detail: string };
    automationId: string;
}> = ({ rows, nameLabel, label, searchTerm = '', empty, automationId }) => {
    const { translations } = useTranslation();
    const t = translations.personalizationRecommendationUpdates!;
    const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 } | null>(null);
    const [page, setPage] = useState(0);
    const [perPage, setPerPage] = useState(10);

    const term = searchTerm.trim().toLowerCase();
    const filtered = rows.filter((row) => !term || row.name.toLowerCase().includes(term));
    const sorted = sort
        ? [...filtered].sort((a, b) => (sort.key === 'name' ? a.name.localeCompare(b.name) : a.value - b.value) * sort.dir)
        : filtered;
    const pages = Math.max(1, Math.ceil(sorted.length / perPage));
    const current = Math.min(page, pages - 1);
    const visible = sorted.slice(current * perPage, current * perPage + perPage);
    const max = Math.max(1, ...rows.map((row) => row.value));
    const showPager = sorted.length > 10;

    const sortBy = (key: SortKey) => {
        setPage(0);
        // Counts sort largest first on the first click; names A–Z.
        setSort((prev) => (prev?.key === key ? { key, dir: prev.dir === 1 ? -1 : 1 } : { key, dir: key === 'value' ? -1 : 1 }));
    };
    const sortIcon = (key: SortKey) => (sort?.key !== key ? <UnfoldMore /> : sort.dir === 1 ? <KeyboardArrowUp /> : <KeyboardArrowDown />);
    const ariaSort = (key: SortKey) => (sort?.key !== key ? undefined : sort.dir === 1 ? 'ascending' : 'descending');

    return (
        <div data-automationtestid={automationId}>
            <BarTable aria-label={label}>
                <thead>
                    <tr>
                        <th scope='col' aria-sort={ariaSort('name')}>
                            <SortButton type='button' aria-pressed={sort?.key === 'name'} onClick={() => sortBy('name')}>
                                {nameLabel}{sortIcon('name')}
                            </SortButton>
                        </th>
                        <th scope='col' aria-sort={ariaSort('value')} style={{ width: '46%' }}>
                            <SortButton type='button' aria-pressed={sort?.key === 'value'} onClick={() => sortBy('value')}>
                                {t.columnProductCount}{sortIcon('value')}
                            </SortButton>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {visible.map((row) => (
                        <tr key={row.name}>
                            <td>{row.name}</td>
                            <td>
                                <CountBar>
                                    <span><i style={{ width: `${(row.value / max) * 100}%` }} /></span>
                                    <span>{formatCount(row.value)}</span>
                                </CountBar>
                            </td>
                        </tr>
                    ))}
                    {sorted.length === 0 && (
                        <tr>
                            <td colSpan={2}>
                                <EmptyRow>
                                    {term
                                        ? <><b>{t.noMatches.replace('__term__', searchTerm.trim())}</b>{t.noMatchesDetail}</>
                                        : <><b>{empty.title}</b>{empty.detail}</>}
                                </EmptyRow>
                            </td>
                        </tr>
                    )}
                </tbody>
            </BarTable>
            {showPager && (
                <Pager>
                    <label>
                        {t.rowsPerPage}
                        <StandardSelect
                            size='small'
                            variant='outlined'
                            value={perPage}
                            inputProps={{ 'aria-label': t.rowsPerPage }}
                            onChange={(event) => { setPerPage(Number(event.target.value)); setPage(0); }}
                        >
                            {[10, 25, 50].map((n) => <MenuItem key={n} value={n}>{n}</MenuItem>)}
                        </StandardSelect>
                    </label>
                    <span>
                        {t.pageRange
                            .replace('__from__', String(current * perPage + 1))
                            .replace('__to__', String(Math.min(sorted.length, (current + 1) * perPage)))
                            .replace('__total__', formatCount(sorted.length))}
                    </span>
                    <span>
                        <IconButton size='small' aria-label={t.previousPage} disabled={current === 0} onClick={() => setPage(current - 1)}>
                            <ChevronLeft fontSize='small' />
                        </IconButton>
                        <IconButton size='small' aria-label={t.nextPage} disabled={current >= pages - 1} onClick={() => setPage(current + 1)}>
                            <ChevronRight fontSize='small' />
                        </IconButton>
                    </span>
                </Pager>
            )}
        </div>
    );
};

export default StatsTable;
