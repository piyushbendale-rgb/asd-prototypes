import React, { ReactNode } from 'react';
import { MRT_Row } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import { getWindowItem } from '@/store/windowStore';
import { tableLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { CategoryRule } from '@/models/PersonalizationSettingsCategoryRules';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/MenuAction';
import { setCategoryRulesFormAction, setCategoryRulesTableStateAction, setCurrentCategoryRuleAction } from '@/store/personalization-settings-category-rules/action';

const EMPTY_CATEGORY_RULES: CategoryRule[] = [];

const CategoryRulesList: React.FC<{}> = () => {
    const { categoryRules, tableState } = useAppSelector((state: RootState) => state.personalizationSettingsCategoryRulesState);
    const categories = getWindowItem('personalizationCategories');
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);

    const columns = [
        {
            accessorKey: 'seed',
            header: translations.personalizationSettings!.crossSellRulesCategoryRulesRulesSeedCategoryLabel,
            accessorFn: (row: CategoryRule) => categories?.find(c => c.categoryId === row.seed)?.name ?? row.seed,
            Header: <DataTableHeader text={translations.personalizationSettings!.crossSellRulesCategoryRulesRulesSeedCategoryLabel} />,
            size: getColumnSize(0.4),
            sortingFn: 'SortLexicographically',
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<CategoryRule>, renderedCellValue: ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentCategoryRuleAction(row.original.seed));
                            appDispatch(setCategoryRulesFormAction({ type: 'OPEN_EDIT_FORM' }));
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
            accessorFn: (row: CategoryRule) => row.boosted.map(b => categories?.find(c => c.categoryId === b.id)?.name ?? b.id).join(' , '),
            header: translations.personalizationSettings!.crossSellRulesCategoryRulesPinnedCategoriesLabel,
            Header: <DataTableHeader text={translations.personalizationSettings!.crossSellRulesCategoryRulesPinnedCategoriesLabel} />,
            size: getColumnSize(0.3),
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
            accessorKey: 'blocked',
            accessorFn: (row: CategoryRule) => row.blocked.map(b => categories?.find(c => c.categoryId === b)?.name ?? b).join(' , '),
            header: translations.personalizationSettings!.crossSellRulesCategoryRulesBlockedCategoriesLabel,
            Header: <DataTableHeader text={translations.personalizationSettings!.crossSellRulesCategoryRulesBlockedCategoriesLabel} />,
            size: getColumnSize(0.28),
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
            header: translations.personalizationSettings!.crossSellRulesCategoryRulesOptionsColumnLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            enableSorting: false,
            Cell: ({ row }: { row: { original: CategoryRule } }) => {
                const seed = row?.original?.seed ?? 0;
                return <MenuAction seed={seed} />;
            }
        },
    ];

    return (
        <Box>
            <DataTable
                data={categoryRules?.rules ?? EMPTY_CATEGORY_RULES}
                rowIdColumn='seed'
                muiPaginationProps={{ rowsPerPageOptions: [5, 10, 15] }}
                searchPlaceholder={translations.personalizationSettings!.searchPlaceholder}
                enableColumnResizing
                enableGlobalFilter
                enableSorting
                columns={columns}
                tooltipTranslations={translations.application!.dataTable}
                getTableState={
                    (activeId, pagination, sorting) =>
                        appDispatch(setCategoryRulesTableStateAction(activeId, pagination, sorting))
                }
                state={tableState}
            />
        </Box>
    );
};

export default CategoryRulesList;
