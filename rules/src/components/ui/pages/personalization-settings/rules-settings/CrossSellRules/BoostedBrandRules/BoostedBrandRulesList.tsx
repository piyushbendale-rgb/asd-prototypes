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
import MenuAction from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/MenuAction';
import { setBoostedBrandsFormAction, setBoostedBrandsTableStateAction, setCurrentBoostedBrandAction } from '@/store/personalization-settings-brand-rules/action';

const BoostedBrandRulesList: React.FC<{}> = () => {
    const { boostedBrands: { rules: boostedBrandRules, tableState } } = useAppSelector((state: RootState) => state.personalizationSettingsBrandRulesState);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);

    const columns = [
        {
            accessorKey: 'seed',
            header: translations.personalizationSettings!.crossSellRulesBrandRulesRulesSeedBrandLabel,
            accessorFn: (row: BrandRule) => row.seed,
            Header: <DataTableHeader text={translations.personalizationSettings!.crossSellRulesBrandRulesRulesSeedBrandLabel} />,
            size: getColumnSize(0.5),
            sortingFn: 'SortLexicographically',
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<BrandRule>, renderedCellValue: ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentBoostedBrandAction(row.original.seed));
                            appDispatch(setBoostedBrandsFormAction({ type: 'OPEN_EDIT_FORM' }));
                        }}>
                        <Typography title={row.original.seed} sx={{ fontSize: '14px' }}>
                            {renderedCellValue}
                        </Typography>
                    </DataTableActionCell>
                );
            },
        },
        {
            accessorKey: 'boosted',
            accessorFn: (row: BrandRule) => row.boosted.map(b => b.id).join(' , '),
            header: translations.personalizationSettings!.crossSellRulesBrandRulesPinnedBrandsLabel,
            Header: <DataTableHeader text={translations.personalizationSettings!.crossSellRulesBrandRulesPinnedBrandsLabel} />,
            size: getColumnSize(0.48),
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
            header: translations.personalizationSettings!.crossSellRulesBrandRulesOptionsColumnLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            enableSorting: false,
            Cell: ({ row }: { row: { original: BrandRule } }) => {
                const brand = row?.original?.seed ?? 0;
                return <MenuAction brand={brand} />;
            }
        },
    ];


    return (
        <Box>
            <DataTable
                data={boostedBrandRules}
                rowIdColumn='seed'
                tableIndex={1}
                muiPaginationProps={{ rowsPerPageOptions: [5, 10, 15] }}
                enableColumnResizing
                searchPlaceholder={translations.personalizationSettings!.searchPlaceholder}
                enableGlobalFilter
                enableSorting
                columns={columns}
                tooltipTranslations={translations.application!.dataTable}
                getTableState={
                    (activeId, pagination, sorting) =>
                        appDispatch(setBoostedBrandsTableStateAction(activeId, pagination, sorting))
                }
                state={tableState}
            />
        </Box>
    );
};

export default BoostedBrandRulesList;
