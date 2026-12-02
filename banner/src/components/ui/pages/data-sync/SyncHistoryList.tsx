import dayjs from 'dayjs';
import { ReactNode } from 'react';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import { UserRole } from '@/enums/user-roles';
import { MRT_Row } from 'material-react-table';
import { formatElapsedTime } from '@/utils/date';
import useColumnSize from '@/hooks/useColumnSize';
import { IndexStatus } from '@/enums/index-status';
import { IndexHistory } from '@/models/IndexHistory';
import { tableLayout } from '@/store/app-config/slice';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import Chip from '@/components/ui/common/elements/data-display/Chip';
import { setTableStateAction } from '@/store/data-sync-etl-info/action';
import SearchConfigurationName from '@/enums/search-configuration-name';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { DataSyncDownloadModeStatus } from '@/enums/data-sync-download-mode-status';
import { RootState, useAppDispatch, useAppSelector, useFeeds, useSearchConfigurations, useTranslation, useUser, useUserOrgRoles } from '@/store';
import { OptionsHeader, ActiveChip, Grid, HistoryDetails, DetailSection, DetailFields } from '@/components/ui/pages/data-sync/styles/SyncHistoryList.style';

dayjs.extend(utc);
dayjs.extend(timezone);

const DETAILS_COLUMN_WIDTH = 90;

const SyncHistoryList = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { indexHistory, tableState, activeIndexHistory } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);
    const orgLevelRoles = useUserOrgRoles();
    const canViewDetails = [UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some(role => orgLevelRoles?.includes(role));
    const getColumnSize = useColumnSize(canViewDetails ? DETAILS_COLUMN_WIDTH : 0);
    const currentUser = useUser();
    const dataSyncFeed = useFeeds().dataSyncFeed;
    const { searchConfigurations } = useSearchConfigurations();
    const isDeltaIndexEnabled = ['1', 1, 'true'].includes(searchConfigurations?.[SearchConfigurationName.DELTA_INDEXING]?.value || 0);

    const detailGroups: { title: string; fields: (keyof IndexHistory)[] }[] = [
        { title: translations.dataSync!.syncHistoryDetailsOverview, fields: ['sessionId', 'indexVersion', 'downloadMode', 'sourceRecordCount', 'indexRecordCount', 'totalDuration', 'totalUserDuration'] },
        { title: translations.dataSync!.syncHistoryDetailsSchedule, fields: ['scheduledDate', 'createdDate', 'activationDate'] },
        { title: translations.dataSync!.syncHistoryDetailsExtract, fields: ['extractStartDate', 'extractEndDate', 'extractDuration'] },
        { title: translations.dataSync!.syncHistoryDetailsTransform, fields: ['transformStartDate', 'transformEndDate', 'transformDuration'] },
        { title: translations.dataSync!.syncHistoryDetailsLoad, fields: ['loadStartDate', 'loadEndDate', 'loadDuration'] },
    ];

    const formatDetailValue = (history: IndexHistory, field: keyof IndexHistory) => {
        const value = history[field];
        if (value === null || value === undefined || value === '') return translations.dataSync!.lastIndexNotAvailableLabel;
        if (field.endsWith('Date')) {
            return dayjs.utc(value).tz(currentUser?.timezoneIdentifier || dayjs.tz.guess()).format('M/D/YYYY h:mm:ss A');
        }
        if (field.endsWith('Duration')) return formatElapsedTime(Number(value));
        if (field.endsWith('RecordCount')) return Number(value).toLocaleString();
        return String(value);
    };

    const columns = [
        {
            accessorKey: 'createdDate',
            accessorFn: (row: IndexHistory) =>
                row.createdDate
                    ? dayjs.utc(row.createdDate)
                        .tz(currentUser?.timezoneIdentifier || dayjs.tz.guess())
                        .format('M/D/YYYY h:mm A')
                    : '',
            header: translations.dataSync!.syncHistoryLastProcessedColumnLabel,
            Header: <DataTableHeader text={translations.dataSync!.syncHistoryLastProcessedColumnLabel} />,
            sortingFn: 'SortChronologically',
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<IndexHistory>, renderedCellValue: ReactNode }) => {
                const IS_PAUSED = dataSyncFeed?.indexStatus === IndexStatus.PAUSED && row.index === 0;

                return (
                    <ActiveChip isPaused={IS_PAUSED}>
                        {renderedCellValue}
                        {(row.original.indexVersion === activeIndexHistory?.indexVersion || IS_PAUSED)
                            && <Chip
                                label={IS_PAUSED ? translations.dataSync!.syncListPausedChipLabel : translations.dataSync!.syncListActiveChipLabel}
                                size='small'
                            />
                        }
                    </ActiveChip>
                );

            },
            size: getColumnSize(orgLevelRoles?.includes(UserRole.ROLE_SUPERUSER || UserRole.ROLE_DEVELOPER) ? 0.21 : 0.35),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        ...(isDeltaIndexEnabled
            ? [
                {
                    accessorKey: 'downloadMode',
                    header: translations.dataSync!.syncHistoryDownloadModeLabel,
                    size: getColumnSize(0.13),
                    minSize: tableLayout.MIN_CELL_WIDTH,
                    maxSize: tableLayout.MAX_CELL_WIDTH,
                    sortingFn: 'SortLexicographically',
                    Cell: ({ row }: { row: MRT_Row<IndexHistory> }) => {
                        return (
                            <>
                                {(row.original.downloadMode === DataSyncDownloadModeStatus.DELTA)
                                    ? translations.dataSync!.syncHistoryDownloadModeIncrementalSyncLabel
                                    : translations.dataSync!.syncHistoryDownloadModeFullSyncLabel
                                }
                            </>
                        );
                    },
                },
            ]
            : []),
        {
            accessorKey: 'sourceRecordCount',
            accessorFn: (row: IndexHistory) =>
                row.sourceRecordCount
                    ? Number(row.sourceRecordCount).toLocaleString()
                    : '',
            header: translations.dataSync!.syncHistorySourceRecordCountColumnLabel,
            Header: <DataTableHeader text={translations.dataSync!.syncHistorySourceRecordCountColumnLabel} />,
            size: getColumnSize(orgLevelRoles?.includes(UserRole.ROLE_SUPERUSER || UserRole.ROLE_DEVELOPER) ? 0.13 : 0.35),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'indexRecordCount',
            accessorFn: (row: IndexHistory) =>
                row.indexRecordCount
                    ? Number(row.indexRecordCount).toLocaleString()
                    : '',
            header: translations.dataSync!.syncHistoryIndexRecordCountColumnLabel,
            Header: <DataTableHeader text={translations.dataSync!.syncHistoryIndexRecordCountColumnLabel} />,
            size: getColumnSize(orgLevelRoles?.includes(UserRole.ROLE_SUPERUSER || UserRole.ROLE_DEVELOPER) ? 0.13 : 0.29),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        ...(orgLevelRoles?.includes(UserRole.ROLE_SUPERUSER || UserRole.ROLE_DEVELOPER)
            ? [
                {
                    accessorKey: 'extractDuration',
                    header: translations.dataSync!.syncHistoryExtractDurationColumnLabel,
                    Header: () => (
                        <OptionsHeader>
                            <Icons.LockOutlined fontSize="small" />
                            <DataTableHeader text={'Extract Duration'} />
                        </OptionsHeader>
                    ),
                    Cell: ({ row }: { row: { original: IndexHistory } }) => formatElapsedTime(row.original.extractDuration),
                    sortingFn: 'SortLexicographically',
                    size: getColumnSize(isDeltaIndexEnabled ? 0.10 : 0.13),
                    minSize: tableLayout.MIN_CELL_WIDTH,
                    maxSize: tableLayout.MAX_CELL_WIDTH,

                },
                {
                    accessorKey: 'transformDuration',
                    header: translations.dataSync!.syncHistoryTransformDurationColumnLabel,
                    Header: () => (
                        <OptionsHeader>
                            <Icons.LockOutlined fontSize="small" />
                            <DataTableHeader text={'Trans Duration'} />
                        </OptionsHeader>
                    ),
                    accessorFn: (row: IndexHistory) => formatElapsedTime(row.transformDuration),
                    size: getColumnSize(isDeltaIndexEnabled ? 0.09 : 0.13),
                    minSize: tableLayout.MIN_CELL_WIDTH,
                    maxSize: tableLayout.MAX_CELL_WIDTH,

                },
                {
                    accessorKey: 'loadDuration',
                    header: translations.dataSync!.syncHistoryLoadDurationColumnLabel,
                    Header: () => (
                        <OptionsHeader>
                            <Icons.LockOutlined fontSize="small" />
                            <DataTableHeader text={'Load Duration'} />
                        </OptionsHeader>
                    ),
                    accessorFn: (row: IndexHistory) => formatElapsedTime(row.loadDuration),
                    size: getColumnSize(isDeltaIndexEnabled ? 0.09 : 0.13),
                    minSize: tableLayout.MIN_CELL_WIDTH,
                    maxSize: tableLayout.MAX_CELL_WIDTH,

                },
                {
                    accessorKey: 'totalDuration',
                    header: translations.dataSync!.syncHistoryTotalDurationColumnLabel,
                    Header: () => (
                        <OptionsHeader>
                            <Icons.LockOutlined fontSize="small" />
                            <DataTableHeader text={'Total Duration'} />
                        </OptionsHeader>
                    ),
                    Cell: ({ row }: { row: { original: IndexHistory } }) => formatElapsedTime(row.original.totalDuration),
                    sortingFn: 'SortLexicographically',
                    size: getColumnSize(isDeltaIndexEnabled ? 0.09 : 0.13),
                    minSize: tableLayout.MIN_CELL_WIDTH,
                    maxSize: tableLayout.MAX_CELL_WIDTH,
                },
            ]
            : []
        )
    ];

    return (
        <Grid
            container
            spacing={1}
            hasDetailPanel={canViewDetails}
            data-automationtestid='list'
        >
            <Box>
                <DataTable
                    columns={columns}
                    state={tableState}
                    data={indexHistory}
                    enableSorting={true}
                    enableColumnResizing={true}
                    displayColumnDefOptions={{
                        'mrt-row-expand': {
                            header: translations.dataSync!.syncHistoryDetailsColumnLabel,
                            size: DETAILS_COLUMN_WIDTH,
                            minSize: DETAILS_COLUMN_WIDTH,
                            maxSize: DETAILS_COLUMN_WIDTH,
                            Header: () => (
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <Icons.LockOutlined fontSize='small' sx={{ color: 'red.dark2' }} />
                                    <DataTableHeader text={translations.dataSync!.syncHistoryDetailsColumnLabel} />
                                </Box>
                            ),
                        },
                    }}
                    muiDetailPanelProps={{ sx: { height: 'auto', padding: 0, width: '100%' } }}
                    renderDetailPanel={canViewDetails ? ({ row }: { row: MRT_Row<IndexHistory> }) => (
                        <HistoryDetails>
                            {detailGroups.map(({ title, fields }) => (
                                <DetailSection key={title}>
                                    <h3>{title}</h3>
                                    <DetailFields>
                                        {fields.map((field) => (
                                            <div key={field}>
                                                <dt>{translations.dataSync![`syncHistoryDetail-${field}`]}</dt>
                                                <dd>{formatDetailValue(row.original, field)}</dd>
                                            </div>
                                        ))}
                                    </DetailFields>
                                </DetailSection>
                            ))}
                        </HistoryDetails>
                    ) : undefined}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            await appDispatch(setTableStateAction(activeId, pagination, sorting))
                    }
                    tooltipTranslations={translations.application!.dataTable}
                    onTableEvent={(_event) => {
                        appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                    }}
                />
            </Box>
        </Grid>
    );
};

export default SyncHistoryList;
