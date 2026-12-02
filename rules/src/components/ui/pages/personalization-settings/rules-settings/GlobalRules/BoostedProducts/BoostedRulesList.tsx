import dayjs from 'dayjs';
import { ReactNode } from 'react';
import utc from 'dayjs/plugin/utc';
import { MRT_Row } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import { BoostRule } from '@/models/PersonalizationSettingsBoostRules';
import Typography from '@/components/ui/common/elements/layout/Typography';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BoostedProducts/MenuAction';
import { setCurrentBoostRuleAction, setFormAction, setTableStateAction } from '@/store/personalization-settings-boost-rules/action';

const EMPTY_BOOST_RULES: BoostRule[] = [];

dayjs.extend(utc);

const BoostedRulesList = () => {
    const { boostRules, tableState } = useAppSelector((state: RootState) => state.personalizationSettingsBoostRulesState);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);

    const columns = [
        {
            accessorKey: 'name',
            header: translations.personalizationSettings!.globalRulesBoostedProductsRulesColumnLabel,
            Header: <DataTableHeader text={translations.personalizationSettings!.globalRulesBoostedProductsRulesColumnLabel} />,
            size: getColumnSize(0.3),
            sortingFn: 'SortLexicographically',
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<BoostRule>, renderedCellValue: ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentBoostRuleAction(row.original.name));
                            appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                        }}>
                        <Typography title={row.original.name} sx={{ fontSize: '14px', textAlign: 'left' }}>
                            {renderedCellValue}
                        </Typography>
                    </DataTableActionCell>
                );
            },
        },
        {
            accessorKey: 'level',
            accessorFn: (row: { level: string }) => translations.personalizationSettings!['globalRulesBoostedProductsLevel_' + row.level] || row.level,
            header: translations.personalizationSettings!.globalRulesBoostedProductsLevelColumnLabel,
            Header: <DataTableHeader text={translations.personalizationSettings!.globalRulesBoostedProductsLevelColumnLabel} />,
            size: getColumnSize(0.3),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'startDate',
            header: translations.personalizationSettings!.globalRulesBoostedProductsStartDateColumnLabel,
            Header: <DataTableHeader text={translations.personalizationSettings!.globalRulesBoostedProductsStartDateColumnLabel} />,
            size: getColumnSize(0.2),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row }: { row: { original: BoostRule } }) => {
                const startDate = row?.original?.startDate;
                return startDate ? dayjs(startDate).local().format('M/D/YYYY') : '';
            }
        },
        {
            accessorKey: 'endDate',
            header: translations.personalizationSettings!.globalRulesBoostedProductsEndDateColumnLabel,
            Header: <DataTableHeader text={translations.personalizationSettings!.globalRulesBoostedProductsEndDateColumnLabel} />,
            size: getColumnSize(0.19),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row }: { row: { original: BoostRule } }) => {
                const endDate = row?.original?.endDate;
                return endDate ? dayjs(endDate).local().format('M/D/YYYY') : '';
            }
        },
        {
            accessorKey: 'options',
            header: translations.personalizationSettings!.globalRulesBoostedProductsOptionsColumnLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            enableSorting: false,
            Cell: ({ row }: { row: { original: BoostRule } }) => {
                const rule = row?.original?.name ?? 0;
                return <MenuAction rule={rule} />;
            }
        },
    ];

    return (
        <Box>
            <DataTable
                data={boostRules?.rules ?? EMPTY_BOOST_RULES}
                rowIdColumn='name'
                muiPaginationProps={{ rowsPerPageOptions: [5, 10, 15] }}
                enableColumnResizing
                searchPlaceholder={translations.personalizationSettings!.searchPlaceholder}
                enableGlobalFilter
                enableSorting
                columns={columns}
                tooltipTranslations={translations.application!.dataTable}
                getTableState={
                    (activeId, pagination, sorting) =>
                        appDispatch(setTableStateAction(activeId, pagination, sorting))
                }
                state={tableState}
            />
        </Box>
    );
};

export default BoostedRulesList;
