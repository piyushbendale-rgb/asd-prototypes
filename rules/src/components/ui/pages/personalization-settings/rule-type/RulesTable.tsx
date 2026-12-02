// PROTOTYPE: new — the rules table on each rule type's page (layout direction 2026-11-22). Rows come from
// rule-rows.ts; Edit and Delete use the console's own actions, so the console's dialogs open as before.
// Drawn with the same table, sort buttons, search box and pager as the Recommendation Updates tables
// (recommendation-updates/StatsTable), which follow the console's data-table look.
import React, { useEffect, useMemo, useState } from 'react';
import InputAdornment from '@mui/material/InputAdornment';
import UnfoldMore from '@mui/icons-material/UnfoldMore';
import ChevronLeft from '@mui/icons-material/ChevronLeft';
import ChevronRight from '@mui/icons-material/ChevronRight';
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import EditOutlined from '@mui/icons-material/EditOutlined';
import DeleteOutline from '@mui/icons-material/DeleteOutline';
import FileUploadOutlined from '@mui/icons-material/FileUploadOutlined';
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined';
import LocalFireDepartmentOutlined from '@mui/icons-material/LocalFireDepartmentOutlined';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { GroupTone } from '@/components/ui/pages/personalization-settings/rules-home/group-tones';
import { SearchBox } from '@/components/ui/pages/personalization-settings/rules-home/styles/Index.style';
import { BarTable, Pager, SortButton } from '@/components/ui/pages/personalization-settings/recommendation-updates/styles/Index.style';
import {
    CONDITION_RULE_TYPES, hasListTools, LIST_TOOLS, ListTool, METRIC_LABEL_KEY, RULE_ACTIONS, RuleRow, TableRuleTypeKey, useRuleRows
} from '@/components/ui/pages/personalization-settings/rule-type/rule-rows';
import {
    Actions, Body, Detail, Empty, RuleName, RuleText, Tag, Toolbar, Tools
} from '@/components/ui/pages/personalization-settings/rule-type/styles/RulesTable.style';

type SortKey = 'name' | 'metric';

// Same choices as the Recommendation Updates tables.
const PAGE_SIZES = [10, 25, 50];

const TOOL_ICON: Record<ListTool, React.ReactNode> = {
    import: <FileUploadOutlined />,
    export: <FileDownloadOutlined />,
    purge: <LocalFireDepartmentOutlined />,
};

// Import / Export (page header, next to New rule) and Delete all (table toolbar). Each presses the console
// list's own button through onTool, so its dialogs and checks run as before.
export const ListToolButtons: React.FC<{
    tools: Array<ListTool>;
    // Same as the console: nothing to export or delete when there are no rules.
    empty: boolean;
    onTool: (tool: ListTool) => void;
}> = ({ tools, empty, onTool }) => {
    const { translations } = useTranslation();
    const ps = translations.personalizationSettings! as Record<string, string>;
    const t = translations.personalizationRuleType!;
    const label: Record<ListTool, string> = { import: ps.importLabel, export: t.exportRules, purge: ps.deleteAllRuleLabel };
    return (
        <Tools>
            {LIST_TOOLS.filter((tool) => tools.includes(tool)).map((tool) => (
                <Button
                    key={tool}
                    variant='outlined'
                    startIcon={TOOL_ICON[tool]}
                    disabled={tool !== 'import' && empty}
                    className={tool === 'purge' ? 'danger' : undefined}
                    onClick={() => onTool(tool)}
                    data-automationtestid={`rule-type-${tool}`}
                >
                    {label[tool]}
                </Button>
            ))}
        </Tools>
    );
};

const RulesTable: React.FC<{
    ruleType: TableRuleTypeKey;
    tone: GroupTone;
    onCreate: () => void;
    // Presses the console list's own Import / Export / Delete all button, so its dialogs and checks run as before.
    onTool: (tool: ListTool) => void;
    // The tools the console list offers this user (Delete all is role-gated).
    tools: Array<ListTool>;
}> = ({ ruleType, tone, onCreate, onTool, tools }) => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const t = translations.personalizationRuleType!;
    const ps = translations.personalizationSettings! as Record<string, string>;
    const rows = useRuleRows(ruleType);
    const actions = RULE_ACTIONS[ruleType];
    const [query, setQuery] = useState('');
    const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 } | null>(null);
    const [page, setPage] = useState(0);
    const [perPage, setPerPage] = useState(PAGE_SIZES[0]);
    const [toDelete, setToDelete] = useState<RuleRow | null>(null);
    const [deleting, setDeleting] = useState(false);

    const q = query.trim().toLowerCase();
    const shown = useMemo(() => {
        const filtered = q ? rows.filter((row) => row.search.includes(q)) : rows;
        if (!sort) return filtered;
        return [...filtered].sort((a, b) => {
            if (sort.key === 'name') return a.name.localeCompare(b.name) * sort.dir;
            // Unknown counts go last either way.
            if (a.metric === undefined) return b.metric === undefined ? 0 : 1;
            if (b.metric === undefined) return -1;
            return (a.metric - b.metric) * sort.dir;
        });
    }, [rows, q, sort]);
    const pages = Math.max(1, Math.ceil(shown.length / perPage));
    const pageRows = shown.slice(page * perPage, (page + 1) * perPage);

    // Back to the first page when the search changes; stay on a real page after a delete.
    useEffect(() => setPage(0), [q]);
    useEffect(() => { if (page > pages - 1) setPage(pages - 1); }, [page, pages]);

    // Counts sort largest first on the first click; names A–Z (same as the Recommendation Updates tables).
    const sortBy = (key: SortKey) => {
        setPage(0);
        setSort((prev) => (prev?.key === key ? { key, dir: prev.dir === 1 ? -1 : 1 } : { key, dir: key === 'metric' ? -1 : 1 }));
    };
    const sortIcon = (key: SortKey) => (sort?.key !== key ? <UnfoldMore /> : sort.dir === 1 ? <KeyboardArrowUp /> : <KeyboardArrowDown />);
    const ariaSort = (key: SortKey) => (sort?.key !== key ? undefined : sort.dir === 1 ? 'ascending' : 'descending');

    const edit = (row: RuleRow) => actions.edit.forEach((make) => appDispatch(make(row.id) as Parameters<typeof appDispatch>[0]));

    const confirmDelete = async () => {
        if (!toDelete) return;
        setDeleting(true);
        await appDispatch(actions.remove(toDelete.id));
        setDeleting(false);
        setToDelete(null);
    };

    const placeholder = CONDITION_RULE_TYPES.includes(ruleType) ? t.searchPlaceholderCondition : t.searchPlaceholderSeed;
    const metricLabel = t[METRIC_LABEL_KEY[ruleType]] as string;

    return (
        <Body>
            <Toolbar>
                <SearchBox sx={{ width: '100%', maxWidth: '360px' }}>
                    <TextField
                        fullWidth
                        type='search'
                        size='small'
                        variant='outlined'
                        value={query}
                        placeholder={placeholder}
                        inputProps={{ 'aria-label': placeholder, 'data-automationtestid': 'rule-type-search' }}
                        onChange={(e) => setQuery(e.target.value)}
                        InputProps={{ startAdornment: <InputAdornment position='start'><Icons.SearchOutlined /></InputAdornment> }}
                    />
                </SearchBox>
                {/* Import and Export sit with New rule in the page header; Delete all stays here, away from it. */}
                {hasListTools(ruleType) && tools.includes('purge') &&
                    <ListToolButtons tools={['purge']} empty={rows.length === 0} onTool={onTool} />
                }
            </Toolbar>

            {rows.length === 0
                ? <Empty>
                    <h3>{t.noRulesTitle}</h3>
                    <p>{t.noRulesText}</p>
                    <Button variant='outlined' onClick={onCreate}>{t.newRule}</Button>
                </Empty>
                : shown.length === 0
                    ? <Empty role='status'>
                        <h3>{t.noMatchTitle.replace('__query__', query.trim())}</h3>
                        <p>{placeholder}</p>
                        <Button variant='outlined' onClick={() => setQuery('')}>{t.clearSearch}</Button>
                    </Empty>
                    : <BarTable aria-label={t.rulesTitle}>
                        <thead>
                            <tr>
                                <th scope='col' aria-sort={ariaSort('name')}>
                                    <SortButton type='button' aria-pressed={sort?.key === 'name'} onClick={() => sortBy('name')}>
                                        {t.columnRule}{sortIcon('name')}
                                    </SortButton>
                                </th>
                                <th scope='col' aria-sort={ariaSort('metric')} style={{ width: '180px' }}>
                                    <SortButton type='button' aria-pressed={sort?.key === 'metric'} onClick={() => sortBy('metric')}>
                                        {metricLabel}{sortIcon('metric')}
                                    </SortButton>
                                </th>
                                <th scope='col' aria-label={t.columnActions} style={{ width: '96px' }} />
                            </tr>
                        </thead>
                        <tbody>
                            {pageRows.map((row) => (
                                <tr key={row.id} data-automationtestid='rule-type-row'>
                                    <td>
                                        <RuleText>
                                            <div>
                                                <RuleName type='button' title={row.name} onClick={() => edit(row)}>{row.name}</RuleName>
                                                {row.tag && <Tag tone={tone}>{row.tag}</Tag>}
                                            </div>
                                            {row.detail && <Detail title={row.detail}>{row.detail}</Detail>}
                                        </RuleText>
                                    </td>
                                    <td>{row.metric === undefined ? '–' : row.metric.toLocaleString('en-US')}</td>
                                    <td>
                                        <Actions>
                                            <IconButton aria-label={t.editLabel.replace('__name__', row.name)} onClick={() => edit(row)}>
                                                <EditOutlined />
                                            </IconButton>
                                            <IconButton aria-label={t.deleteLabel.replace('__name__', row.name)} onClick={() => setToDelete(row)}>
                                                <DeleteOutline />
                                            </IconButton>
                                        </Actions>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </BarTable>
            }

            {shown.length > PAGE_SIZES[0] &&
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
                            {PAGE_SIZES.map((n) => <MenuItem key={n} value={n}>{n}</MenuItem>)}
                        </StandardSelect>
                    </label>
                    <span>
                        {t.pageRange
                            .replace('__from__', (page * perPage + 1).toLocaleString('en-US'))
                            .replace('__to__', Math.min((page + 1) * perPage, shown.length).toLocaleString('en-US'))
                            .replace('__total__', shown.length.toLocaleString('en-US'))}
                    </span>
                    <span style={{ display: 'flex' }}>
                        <IconButton size='small' aria-label={t.previousPage} disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
                            <ChevronLeft fontSize='small' />
                        </IconButton>
                        <IconButton size='small' aria-label={t.nextPage} disabled={page >= pages - 1} onClick={() => setPage((p) => p + 1)}>
                            <ChevronRight fontSize='small' />
                        </IconButton>
                    </span>
                </Pager>
            }

            <DeleteDialog
                loading={deleting}
                openDialog={Boolean(toDelete)}
                handleClose={() => setToDelete(null)}
                handleAction={confirmDelete}
                title={ps[actions.dialog.title]}
                disagreeText={ps[actions.dialog.cancel]}
                agreeText={ps[actions.dialog.confirm]}
                confirmationText={ps[actions.dialog.text]}
            />
        </Body>
    );
};

export default RulesTable;
