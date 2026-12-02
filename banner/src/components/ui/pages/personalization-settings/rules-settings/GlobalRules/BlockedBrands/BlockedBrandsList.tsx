import React, { ReactNode } from 'react';
import { MRT_Row } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import { BrandRule } from '@/models/PersonalizationSettingsBrandRules';
import Typography from '@/components/ui/common/elements/layout/Typography';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/MenuAction';
import { setBlockedBrandsFormAction, setBlockedBrandsTableStateAction, setCurrentBlockedBrandAction } from '@/store/personalization-settings-brand-rules/action';

const BlockedBrandsList: React.FC<{}> = () => {
    const { blockedBrands: { rules: blockedBrandRules, tableState } } = useAppSelector((state: RootState) => state.personalizationSettingsBrandRulesState);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);

    const columns = [
        {
            accessorKey: 'seed',
            header: translations.personalizationSettings!.globalRulesBlockedBrandsRulesSeedBrandLabel,
            Header: <DataTableHeader text={translations.personalizationSettings!.globalRulesBlockedBrandsRulesSeedBrandLabel} />,
            size: getColumnSize(0.5),
            sortingFn: 'SortLexicographically',
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<BrandRule>, renderedCellValue: ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentBlockedBrandAction(row.original.seed));
                            appDispatch(setBlockedBrandsFormAction({ type: 'OPEN_EDIT_FORM' }));
                        }}>
                        <Typography title={row.original.seed} sx={{ fontSize: '14px' }}>
                            {renderedCellValue}
                        </Typography>
                    </DataTableActionCell>
                );
            },
        },
        {
            accessorKey: 'blocked',
            accessorFn: (row: BrandRule) => row.blocked.join(' , '),
            header: translations.personalizationSettings!.globalRulesBlockedBrandsBrandNamesLabel,
            Header: <DataTableHeader text={translations.personalizationSettings!.globalRulesBlockedBrandsBrandNamesLabel} />,
            size: getColumnSize(0.47),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ renderedCellValue }: { renderedCellValue: ReactNode }) => {
                return (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
                        {renderedCellValue}
                    </Box>
                );
            },
        },
        {
            accessorKey: 'options',
            header: translations.personalizationSettings!.globalRulesBlockedBrandsOptionsColumnLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            enableSorting: false,
            Cell: ({ row }: { row: { original: BrandRule } }) => {
                const seed = row?.original?.seed ?? 0;
                return <MenuAction seed={seed} />;
            }
        },
    ];


    return (
        <Box>
            <DataTable
                data={blockedBrandRules}
                muiPaginationProps={{ rowsPerPageOptions: [5, 10, 15] }}
                rowIdColumn='seed'
                tableIndex={3}
                enableColumnResizing
                searchPlaceholder={translations.personalizationSettings!.searchPlaceholder}
                enableGlobalFilter
                enableSorting
                columns={columns}
                tooltipTranslations={translations.application!.dataTable}
                getTableState={
                    (activeId, pagination, sorting) =>
                        appDispatch(setBlockedBrandsTableStateAction(activeId, pagination, sorting))
                }
                state={tableState}
            />
        </Box>
    );
};

export default BlockedBrandsList;
