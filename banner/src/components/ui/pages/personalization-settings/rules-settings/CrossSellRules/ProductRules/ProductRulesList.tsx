import theme from '@/components/theme';
import React, { ReactNode } from 'react';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProductRule } from '@/models/PersonalizationSettings';
import DataTable from '@/components/ui/common/data-table/Index';
import { MRT_Row, MRT_TableInstance } from 'material-react-table';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/MenuAction';
import { setCrossSellProductRulesFormAction, setCrossSellProductRulesTableStateAction, setCurrentCrossSellProductRuleAction } from '@/store/personalization-settings-cross-sell-product-rules/action';

const EMPTY_RULES: ProductRule[] = [];
const EMPTY_PRODUCT_LOOKUP_RESULTS = {};

const ProductRulesList: React.FC<
    {
        showExcludedInactive: boolean;
    }
> = (
    {
        showExcludedInactive
    }
) => {
        const { tableState } = useAppSelector((state: RootState) => state.personalizationSettingsCrossSellProductRulesState);
        const productLookupResults = useSyncExternalWindowStore('personalizationProductLookupResults') ?? EMPTY_PRODUCT_LOOKUP_RESULTS;
        const ruleBuckets = useSyncExternalWindowStore('personalizationCrossSellRuleBuckets');
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);

        const columns = [
            {
                accessorKey: 'seed',
                header: translations.personalizationSettings!.crossSellRulesProductRulesRulesSeedProductLabel,
                accessorFn: (row: ProductRule) => productLookupResults[row.seed]?.name ?? row.seed,
                Header: <DataTableHeader text={translations.personalizationSettings!.crossSellRulesProductRulesRulesSeedProductLabel} />,
                size: getColumnSize(0.4),
                sortingFn: 'SortLexicographically',
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                Cell: ({ row, renderedCellValue }: { row: MRT_Row<ProductRule>, renderedCellValue: ReactNode }) => {
                    return (
                        <DataTableActionCell
                            onClick={() => {
                                appDispatch(setCurrentCrossSellProductRuleAction(row.original.seed));
                                appDispatch(setCrossSellProductRulesFormAction({ type: 'OPEN_EDIT_FORM' }));
                            }}>
                            <Typography
                                title={row.original.seed}
                                sx={{
                                    fontSize: '14px',
                                    color: productLookupResults[row.original.seed]?.isExcluded ? theme.palette.athos.custom11 : undefined,
                                    textDecoration: productLookupResults[row.original.seed]?.isInactive ? 'line-through' : undefined
                                }}>
                                {renderedCellValue}
                            </Typography>
                        </DataTableActionCell>
                    );
                },
            },
            {
                accessorKey: 'boosted',
                accessorFn: (row: ProductRule) => {
                    const boostedNames = row.boosted.map(sku => {
                        const product = productLookupResults[sku];
                        if (!showExcludedInactive && (product?.isExcluded || product?.isInactive)) {
                            return '';
                        }
                        return product?.name ?? sku;
                    }).filter(Boolean);
                    return boostedNames.join(', ');
                },
                header: translations.personalizationSettings!.crossSellRulesProductRulesPinnedProductsLabel,
                Header: <DataTableHeader text={translations.personalizationSettings!.crossSellRulesProductRulesPinnedProductsLabel} />,
                size: getColumnSize(0.285),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                Cell: ({ table, row, renderedCellValue }: { table: MRT_TableInstance<ProductRule>, renderedCellValue: ReactNode, row: MRT_Row<ProductRule> }) => {
                    const globalFilter = table.getState().globalFilter;
                    if (globalFilter) {
                        return (
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                                <Typography sx={{ fontSize: '14px' }}>
                                    {renderedCellValue}
                                </Typography>
                            </Box>
                        );
                    }
                    return (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                            {row.original.boosted
                                .filter(val => showExcludedInactive || (!productLookupResults[val]?.isInactive && !productLookupResults[val]?.isExcluded))
                                .map((val, index) =>
                                    <Typography
                                        key={val}
                                        title={val}
                                        sx={{
                                            fontSize: '14px',
                                            color: productLookupResults[val]?.isExcluded ? theme.palette.athos.custom11 : undefined,
                                            textDecoration: productLookupResults[val]?.isInactive ? 'line-through' : undefined
                                        }}>
                                        {productLookupResults[val]?.name ?? val}
                                        {index < row.original.boosted.length - 1 ? ', ' : ''}
                                    </Typography>
                                )}
                        </Box>
                    );
                },
            },
            {
                accessorKey: 'blocked',
                accessorFn: (row: ProductRule) => {
                    const blockedNames = row.blocked.map(sku => {
                        const product = productLookupResults[sku];
                        if (!showExcludedInactive && (product?.isExcluded || product?.isInactive)) {
                            return '';
                        }
                        return product?.name ?? sku;
                    }).filter(Boolean);
                    return blockedNames.join(', ');
                },
                header: translations.personalizationSettings!.crossSellRulesProductRulesBlockedProductsLabel,
                Header: <DataTableHeader text={translations.personalizationSettings!.crossSellRulesProductRulesBlockedProductsLabel} />,
                size: getColumnSize(0.285),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                Cell: ({ table, row, renderedCellValue }: { table: MRT_TableInstance<ProductRule>, renderedCellValue: ReactNode, row: MRT_Row<ProductRule> }) => {
                    const globalFilter = table.getState().globalFilter;
                    if (globalFilter) {
                        return (
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                                <Typography sx={{ fontSize: '14px' }}>
                                    {renderedCellValue}
                                </Typography>
                            </Box>
                        );
                    }
                    return (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                            {row.original.blocked
                                .filter(val => showExcludedInactive || (!productLookupResults[val]?.isInactive && !productLookupResults[val]?.isExcluded))
                                .map((val, index) =>
                                    <Typography
                                        key={val}
                                        title={val}
                                        sx={{
                                            fontSize: '14px',
                                            color: productLookupResults[val]?.isExcluded ? theme.palette.athos.custom11 : undefined,
                                            textDecoration: productLookupResults[val]?.isInactive ? 'line-through' : undefined
                                        }}>
                                        {productLookupResults[val]?.name ?? val}
                                        {index < row.original.blocked.length - 1 ? ', ' : ''}
                                    </Typography>
                                )}
                        </Box>
                    );
                },
            },
            {
                accessorKey: 'options',
                header: translations.personalizationSettings!.crossSellRulesProductRulesOptionsColumnLabel,
                size: tableLayout.OPTION_CELL_WIDTH,
                enableSorting: false,
                Cell: ({ row }: { row: { original: ProductRule } }) => {
                    const seed = row?.original?.seed ?? 0;
                    return <MenuAction seed={seed} />;
                }
            },
        ];

        const filteredData = (showExcludedInactive ? ruleBuckets?.all : ruleBuckets?.active) ?? EMPTY_RULES;
        return (
            <Box>
                <DataTable
                    data={filteredData}
                    rowIdColumn='seed'
                    tableIndex={2}
                    muiPaginationProps={{ rowsPerPageOptions: [5, 10, 15] }}
                    enableColumnResizing
                    searchPlaceholder={translations.personalizationSettings!.searchPlaceholder}
                    enableGlobalFilter
                    enableSorting
                    columns={columns}
                    tooltipTranslations={translations.application!.dataTable}
                    getTableState={
                        (activeId, pagination, sorting) =>
                            appDispatch(setCrossSellProductRulesTableStateAction(activeId, pagination, sorting))
                    }
                    state={tableState}
                />
            </Box>
        );
    };

export default ProductRulesList;
