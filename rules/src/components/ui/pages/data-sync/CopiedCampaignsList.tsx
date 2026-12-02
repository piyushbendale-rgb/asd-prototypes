import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import theme from '@/components/theme';
import timezone from 'dayjs/plugin/timezone';
import { MRT_Cell } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import { getWindowItem } from '@/store/windowStore';
import { tableLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import { CopyCampaignJobStatus } from '@/enums/copy-campaign-job-status';
import { CopyCampaignJobSummary } from '@/models/CopyCampaignJobSummary';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { setCopiedCampaignTableStateAction } from '@/store/data-sync-etl-info/action';
import { Grid } from '@/components/ui/pages/data-sync/styles/CopiedCampaignsList.style';
import { RootState, useAppDispatch, useAppSelector, useTranslation, useUser } from '@/store';

dayjs.extend(utc);
dayjs.extend(timezone);

const CopiedCampaignsList = () => {
    const currentUser = useUser();
    const appDispatch = useAppDispatch();
    const getColumnSize = useColumnSize();
    const { translations } = useTranslation();
    const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
    const copyCampaignJobSummaryDetails = getWindowItem('copyCampaignJobSummaryDetails') || [];
    const { copiedCampaignTableState } = useAppSelector((state: RootState) => state.dataSyncEtlInfoState);

    const columns = [
        {
            accessorKey: 'siteID',
            header: translations.dataSync!.copiedCampaignsSiteColumnLabel,
            Header: <DataTableHeader text={translations.dataSync!.copiedCampaignsSiteColumnLabel} />,
            Cell: ({ cell }: { cell: MRT_Cell<CopyCampaignJobSummary> }) => {
                const siteId = cell.getValue<string>();
                return (
                    <Box>
                        { websitesMapBySiteId?.[siteId]?.domainName ?? siteId }
                    </Box>
                );
            },
            size: getColumnSize(0.30),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'campaignName',
            header: translations.dataSync!.copiedCampaignsCampaignColumnLabel,
            Header: <DataTableHeader text={translations.dataSync!.copiedCampaignsCampaignColumnLabel} />,
            size: getColumnSize(0.30),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'campaignType',
            header: translations.dataSync!.copiedCampaignsCampaignTypeColumnLabel,
            Header: <DataTableHeader text={translations.dataSync!.copiedCampaignsCampaignTypeColumnLabel} />,
            size: getColumnSize(0.1),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'status',
            header: translations.dataSync!.copiedCampaignsCopyStatusColumnLabel,
            Header: <DataTableHeader text={translations.dataSync!.copiedCampaignsCopyStatusColumnLabel} />,
            Cell: ({ cell }: { cell: MRT_Cell<CopyCampaignJobSummary> }) => {
                const value = cell.getValue<string>();
                return (
                    <Box sx={{ color: value === CopyCampaignJobStatus.FAILED ? theme.palette.red.dark2 : 'inherit' }}>
                        {translations.dataSync?.[`copiedCampaignCopyStatus-${value}`]}
                    </Box>
                );
            },
            size: getColumnSize(0.1),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'copyDate',
            accessorFn: (row: CopyCampaignJobSummary) =>
                row.copyDate
                    ? dayjs.utc(row.copyDate)
                        .tz(currentUser?.timezoneIdentifier || dayjs.tz.guess())
                        .format('DD/MM/YYYY')
                    : '',
            header: translations.dataSync!.copiedCampaignsCopyDateColumnLabel,
            Header: <DataTableHeader text={translations.dataSync!.copiedCampaignsCopyDateColumnLabel} />,
            size: getColumnSize(0.1),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'copiedBy',
            header: translations.dataSync!.copiedCampaignsCopiedByColumnLabel,
            Header: <DataTableHeader text={translations.dataSync!.copiedCampaignsCopiedByColumnLabel} />,
            size: getColumnSize(0.1),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        }
    ];

    return (
        <Grid container spacing={1} >
            <Box>
                <DataTable
                    columns={columns}
                    state={copiedCampaignTableState}
                    data={copyCampaignJobSummaryDetails}
                    enableSorting={true}
                    enableColumnResizing={true}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            await appDispatch(setCopiedCampaignTableStateAction(activeId, pagination, sorting))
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

export default CopiedCampaignsList;
