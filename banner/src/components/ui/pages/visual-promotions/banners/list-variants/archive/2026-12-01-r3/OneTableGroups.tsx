// PROTOTYPE: round 3 of the Banners list exploration (archived 2026-12-01 unfinished: the reviewer chose Current minus Fits before it was done; see list-variants/archive/README.md).
import React, { useMemo, useState } from 'react';
import { MRT_ExpandedState } from 'material-react-table';
import { Banner, BannerStatus } from '@/models/Banner';
import DataTable from '@/components/ui/common/data-table/Index';
import { setTableStateAction } from '@/store/banners/action';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { getBannerStatus } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { STATUS_ORDER } from '@/components/ui/pages/visual-promotions/banners/list-variants/filters';
import useBannerColumns from '@/components/ui/pages/visual-promotions/banners/list-variants/useBannerColumns';
import { Grid } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';
import { OneTableBox } from '@/components/ui/pages/visual-promotions/banners/list-variants/styles/Round3.style';

// Constants: a new array each render reads as a grouping change, and the table re-renders forever.
const GROUPING = ['group'];

// Round 3 (riffs on 1 · Current), direction "One table, group rows": the Current table with the console's own
// search and sorting, its rows under Live now · Coming up · Ended · Disabled header rows (table grouping). One sort
// orders the banners inside every group; the groups keep their order. Big preview, no Fits, no Status column.
const OneTableGroups: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const t = translations.banners!;
    const { banners, tableState } = useAppSelector((state: RootState) => state.bannersState);
    const groupName = (status: BannerStatus) => t[`scheduleGroup-${status}`];

    // Group rows are keyed "group:<name>". Live now and Coming up start open; Ended and Disabled folded.
    const [expanded, setExpanded] = useState<MRT_ExpandedState>(() => ({
        [`group:${groupName(BannerStatus.LIVE)}`]: true,
        [`group:${groupName(BannerStatus.SCHEDULED)}`]: true,
    }));

    // Groups appear in the order their first banner does, so the data goes in status order. A column sort can't
    // reorder the group rows (they have no value to compare), only the banners inside them.
    const data = useMemo(
        () => [...banners].sort((a: Banner, b: Banner) => STATUS_ORDER.indexOf(getBannerStatus(a)) - STATUS_ORDER.indexOf(getBannerStatus(b))),
        [banners]
    );

    const baseColumns = useBannerColumns({ preview: 'medium', showStatus: false })
        // Only the status groups the rows; no column offers "drag to group".
        .map((column) => ({ ...column, enableGrouping: false }));

    const columns = [
        {
            accessorKey: 'group',
            accessorFn: (row: Banner) => groupName(getBannerStatus(row)),
            header: t.listColumnStatusLabel,
            enableSorting: false,
            enableColumnFilter: false,
        },
        ...baseColumns,
    ];

    return (
        <Grid container spacing={1} data-automationtestid='list'>
            <OneTableBox>
                <DataTable
                    data={data}
                    columns={columns}
                    enableSorting={true}
                    enableGlobalFilter={true}
                    enableColumnFilters={false}
                    enableColumnResizing={true}
                    enableGrouping={true}
                    enableColumnDragging={false}
                    enablePagination={false}
                    enableExpanding={true}
                    enableExpandAll={false}
                    groupedColumnMode='remove'
                    positionToolbarDropZone='none'
                    positionToolbarAlertBanner='none'
                    displayColumnDefOptions={{ 'mrt-row-expand': { size: 48, header: '' } }}
                    onExpandedChange={setExpanded}
                    state={{ ...tableState, grouping: GROUPING, expanded }}
                    getRowId={(row: Banner) => String(row.id)}
                    searchPlaceholder={t.searchPlaceholder}
                    tooltipTranslations={translations.application!.dataTable}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            await appDispatch(setTableStateAction(activeId, pagination, sorting))
                    }
                    onTableEvent={(_event) => appDispatch(trackUserflowEventAction(_event.type, _event.attributes))}
                />
            </OneTableBox>
        </Grid>
    );
};

export default OneTableGroups;
