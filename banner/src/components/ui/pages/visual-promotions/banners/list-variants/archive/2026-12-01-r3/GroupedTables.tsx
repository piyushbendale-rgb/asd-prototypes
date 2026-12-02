// PROTOTYPE: round 3 of the Banners list exploration (archived 2026-12-01 unfinished: the reviewer chose Current minus Fits before it was done; see list-variants/archive/README.md).
import React, { useState } from 'react';
import { Banner, BannerStatus } from '@/models/Banner';
import TableState from '@/models/TableState';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import DataTable from '@/components/ui/common/data-table/Index';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import SearchField from '@/components/ui/pages/visual-promotions/banners/list-variants/SearchField';
import StatusGroup, { useFoldedGroups } from '@/components/ui/pages/visual-promotions/banners/list-variants/StatusGroup';
import useBannerColumns, { PreviewSize } from '@/components/ui/pages/visual-promotions/banners/list-variants/useBannerColumns';
import { groupByStatus, matchesQuery } from '@/components/ui/pages/visual-promotions/banners/list-variants/filters';
import { ListArea, Toolbar } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/ListVariants.style';
import { GroupTableBox } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/Round3.style';

// One status group's table. Sorting and pages are its own (one shared state would page every group together);
// the highlighted row after a save still comes from the store.
const GroupTable: React.FC<{ status: BannerStatus; banners: Array<Banner>; preview: PreviewSize }> = ({ status, banners, preview }) => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { tableState } = useAppSelector((state: RootState) => state.bannersState);
    const [local, setLocal] = useState<Pick<TableState, 'pagination' | 'sorting'>>({ pagination: { pageIndex: 0, pageSize: 10 }, sorting: [] });
    const columns = useBannerColumns({ preview, showStatus: false });

    return (
        <GroupTableBox large={preview === 'large'} data-automationtestid={`group-table-${status}`}>
            <DataTable
                data={banners}
                columns={columns}
                enableSorting={true}
                enableGlobalFilter={false}
                enableColumnFilters={false}
                enableColumnResizing={true}
                state={{ ...local, activeId: tableState.activeId }}
                getRowId={(row: Banner) => String(row.id)}
                tooltipTranslations={translations.application!.dataTable}
                getTableState={async (_activeId, pagination, sorting) => setLocal((current) => ({
                    pagination: pagination ?? current.pagination,
                    sorting: sorting ?? current.sorting,
                }))}
                onTableEvent={(_event) => appDispatch(trackUserflowEventAction(_event.type, _event.attributes))}
            />
        </GroupTableBox>
    );
};

// Round 3 (riffs on 1 · Current): the Current table split into status groups (Live now, Coming up, Ended,
// Disabled), a big preview in the Banner column, no Fits and no Status column (the group heading says it).
// One search above filters every group; Ended and Disabled start folded, and a search opens them.
// preview 'medium' = direction "Grouped tables"; 'large' = direction "Large previews" (desktop + mobile, fewer columns).
const GroupedTables: React.FC<{ preview: PreviewSize }> = ({ preview }) => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const { banners } = useAppSelector((state: RootState) => state.bannersState);
    const [query, setQuery] = useState('');
    const folds = useFoldedGroups();

    const groups = groupByStatus(banners.filter((b: Banner) => matchesQuery(b, query))).filter((g) => g.items.length > 0);
    const searching = query.trim() !== '';

    return (
        <ListArea data-automationtestid='list'>
            <Toolbar>
                <SearchField value={query} placeholder={t.searchPlaceholder} onChange={setQuery} />
            </Toolbar>
            {groups.length === 0
                ? <NoDataBox text={t.listNoResultsText.replace('__query__', query.trim())} />
                : groups.map(({ status, items }) => (
                    <StatusGroup
                        key={status}
                        status={status}
                        count={items.length}
                        open={searching || folds.isOpen(status)}
                        onToggle={() => folds.toggle(status)}
                    >
                        <GroupTable status={status} banners={items} preview={preview} />
                    </StatusGroup>
                ))}
        </ListArea>
    );
};

export const GroupedTablesMedium: React.FC<{}> = () => <GroupedTables preview='medium' />;
export const GroupedTablesLarge: React.FC<{}> = () => <GroupedTables preview='large' />;

export default GroupedTables;
