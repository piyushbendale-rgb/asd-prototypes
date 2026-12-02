import React, { useState } from 'react';
import TableState from '@/models/TableState';
import useColumnSize from '@/hooks/useColumnSize';
import Noimage from '@/assets/images/no-image.png';
import { tableLayout } from '@/store/app-config/slice';
import { useAppDispatch, useTranslation } from '@/store';
import { openSnackbarAction } from '@/store/snackbar/action';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import { PersonalizationCategories } from '@/models/PersonalizationCategories';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { setTableStateAction } from '@/store/personalization-settings-category-settings/action';
import { CheckboxContainer, DataTableCategoryNameCell, Wrapper } from '@/components/ui/pages/personalization-settings/rules-settings/CategorySettings/styles/Content.style';

const CategorySettingsList: React.FC<
    {
        categorySettings: PersonalizationCategories[];
        ignoredCategoryIds: string[];
        tableState: TableState;
        onCurrentPageCategoriesChange: (_categories: PersonalizationCategories[]) => void;
        updateSettings: (_ignoredCategories: string[]) => Promise<void>;
    }> = (
        {
            categorySettings,
            ignoredCategoryIds,
            tableState,
            onCurrentPageCategoriesChange,
            updateSettings
        }
    ) => {
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const getColumnSize = useColumnSize(tableLayout.STATUS_CELL_WIDTH);
        const [loadingIds, setLoadingIds] = useState<string[]>([]);

        const toggleIgnore = async (
            event: React.ChangeEvent<HTMLInputElement>,
            categoryId: string,
        ): Promise<void> => {
            setLoadingIds(previousLoadingIds => [...previousLoadingIds, categoryId]);
            try {
                await appDispatch(setTableStateAction(categoryId, null, null));
                await updateSettings(event.target.checked
                    ? [...ignoredCategoryIds, categoryId]
                    : ignoredCategoryIds.filter(id => id !== categoryId)
                );
            } catch (error) {
                await appDispatch(setTableStateAction(null, null, null));
                const { errorStringSet } = error as ProcessedError;
                appDispatch(openSnackbarAction('error', errorStringSet));
            } finally {
                setLoadingIds(previousLoadingIds => previousLoadingIds.filter(id => id !== categoryId));
            }
        };

        const columns = [
            {
                accessorKey: 'name',
                header: translations.personalizationSettings!.categorySettingsCategoryNameColumnLabel,
                Header: <DataTableHeader text={translations.personalizationSettings!.categorySettingsCategoryNameColumnLabel} />,
                size: getColumnSize(0.4),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                Cell: ({ row, renderedCellValue }: { row: { original: PersonalizationCategories }, renderedCellValue: React.ReactNode }) => (
                    <DataTableCategoryNameCell>
                        <Box>
                            <CardMedia src={row.original.imageLink ?? Noimage.src} alt={row.original.name} />
                        </Box>
                        {renderedCellValue}
                    </DataTableCategoryNameCell>
                ),
            },
            {
                accessorKey: 'categoryId',
                header: translations.personalizationSettings!.categorySettingsCategoryIdColumnLabel,
                Header: <DataTableHeader text={translations.personalizationSettings!.categorySettingsCategoryIdColumnLabel} />,
                size: getColumnSize(0.4),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
            },
            {
                accessorKey: 'numProducts',
                header: translations.personalizationSettings!.categorySettingsProductColumnLabel,
                Header: <DataTableHeader text={translations.personalizationSettings!.categorySettingsProductColumnLabel} />,
                size: getColumnSize(0.19),
                minSize: tableLayout.MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
            },
            {
                accessorKey: 'ignored',
                header: translations.personalizationSettings!.categorySettingsIgnoreColumnLabel,
                Header: <DataTableHeader text={translations.personalizationSettings!.categorySettingsIgnoreColumnLabel} />,
                size: tableLayout.STATUS_CELL_WIDTH,
                Cell: ({ row }: { row: { original: PersonalizationCategories } }) => (
                    <CheckboxContainer>
                        <Checkbox
                            onChange={(event) => {
                                toggleIgnore(event, row.original.categoryId);
                            }}
                            checked={row.original.ignored}
                            isLoading={loadingIds.includes(row.original.categoryId)}
                        />
                    </CheckboxContainer>
                ),
            }
        ];

        return (
            <Wrapper>
                <DataTable
                    columns={columns}
                    data={categorySettings}
                    enableColumnResizing
                    enableGlobalFilter
                    enablePagination
                    enableSorting
                    searchPlaceholder={translations.personalizationSettings!.searchPlaceholder}
                    setCurrentPageRows={(rows) => {
                        onCurrentPageCategoriesChange(rows.map(pageRow => pageRow.original));
                    }}
                    getTableState={(activeId, pagination, sorting) =>
                        appDispatch(setTableStateAction(activeId, pagination, sorting))
                    }
                    state={tableState}
                    rowIdColumn='categoryId'
                />
            </Wrapper>
        );
    };

export default CategorySettingsList;
