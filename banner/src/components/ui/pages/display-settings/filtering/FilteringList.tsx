import React from 'react';
import { Field } from '@/models/Field';
import useColumnSize from '@/hooks/useColumnSize';
import FilteringType from '@/enums/filetring-type';
import DataTable from '@/components/ui/common/data-table/Index';
import { appLayout, tableLayout } from '@/store/app-config/slice';
import FieldFacetWidgetType from '@/enums/field-facet-widget-type';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import SearchConfigurationName from '@/enums/search-configuration-name';
import FieldFacetMultipleChoice from '@/enums/field-facet-multiple-choice';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import MenuAction from '@/components/ui/pages/display-settings/filtering/MenuAction';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import { Container } from '@/components/ui/pages/display-settings/filtering/styles/FilteringList.style';
import { useAppConfig, useAppDispatch, useFields, useSearchConfigurations, useTranslation } from '@/store';
import { facetCollapsed, facetSortOptions, facetLimitOptions, facetMultipleChoices, facetWidgetTypes, prefixDefaultFacetLimit, fieldType } from '@/components/ui/pages/display-settings/filtering/constants';
import { getFilteringAction, reorderFilteringFieldsAction, setCurrentFilteringFieldAction, setFormAction, setPinnedFiltersTableStateAction, setSmartSortedFiltersTableStateAction } from '@/store/fields/filtering-action';

const FilteringList: React.FC<
    {
        type: FilteringType;
    }
> = (
    {
        type
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { pinnedFilters, smartSortedFilters, smartSortedFiltersTableState, pinnedFiltersTableState } = useFields();
        const { screenSize } = useAppConfig();
        const CUSTOM_XGA_WIDTH = 1200;
        const CUSTOM_MIN_CELL_WIDTH = 50;
        const CUSTOM_FIXED_WIDTH_BELOW_MIN_SCREEN_SIZE = screenSize.width < appLayout.STANDARD_XGA_WIDTH ? appLayout.STANDARD_XGA_WIDTH : 1120; // table width for below 1300px screen
        const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH, CUSTOM_XGA_WIDTH, CUSTOM_FIXED_WIDTH_BELOW_MIN_SCREEN_SIZE);

        const { searchConfigurations } = useSearchConfigurations();
        const defaultMaxValueConfig = searchConfigurations?.[SearchConfigurationName.FACET_LIMIT];

        const onReorder = async (data: Field[]) => {
            try {
                await appDispatch(reorderFilteringFieldsAction(data));
            } catch (err) {
                appDispatch(getFilteringAction());
            }
        };

        const columns = [
            {
                accessorKey: 'name',
                header: translations.filtering!.listColumnFilterLabel,
                Header: <DataTableHeader text={translations.filtering!.listColumnFilterLabel} />,
                size: (type === FilteringType.PINNED) ? getColumnSize(0.185, 55) : getColumnSize(0.225),
                minSize: CUSTOM_MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                sortingFn: 'SortLexicographically',
                Cell: ({ row, renderedCellValue }: { row: { original: Field }, renderedCellValue: React.ReactNode }) => {
                    return (
                        <DataTableActionCell
                            onClick={() => {
                                appDispatch(setCurrentFilteringFieldAction(row.original));
                                appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                            }}>
                            {renderedCellValue}
                        </DataTableActionCell>
                    );
                }
            },
            {
                accessorKey: 'displayName',
                header: translations.filtering!.listColumnLabel,
                Header: <DataTableHeader text={translations.filtering!.listColumnLabel} />,
                size: getColumnSize(0.13),
                minSize: CUSTOM_MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                sortingFn: 'SortLexicographically',
            },
            {
                accessorKey: 'facetSort',
                header: translations.filtering!.listColumnSortLabel,
                Header: <DataTableHeader text={translations.filtering!.listColumnSortLabel} />,
                size: getColumnSize(0.13),
                minSize: CUSTOM_MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                sortingFn: 'SortLexicographically',
                Cell: ({ renderedCellValue }: { renderedCellValue: React.ReactNode }) => {
                    const cellValue = renderedCellValue as string;
                    return facetSortOptions[cellValue]?.value ?? facetSortOptions[''].value;
                }
            },
            {
                accessorKey: 'facetLimit',
                header: translations.filtering!.listColumnMaxValuesLabel,
                Header: <DataTableHeader text={translations.filtering!.listColumnMaxValuesLabel} />,
                size: getColumnSize(0.13),
                minSize: CUSTOM_MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                sortingFn: 'SortLexicographically',
                Cell: ({ renderedCellValue }: { renderedCellValue: React.ReactNode }) => {
                    const cellValue = renderedCellValue as string;
                    return cellValue && facetLimitOptions[cellValue] ? facetLimitOptions[cellValue] : `${prefixDefaultFacetLimit} ${facetLimitOptions[defaultMaxValueConfig?.value ?? ''] || '0'}`;
                }
            },
            {
                accessorKey: 'facetMultipleChoice',
                header: translations.filtering!.listColumnSelectionLabel,
                Header: <DataTableHeader text={translations.filtering!.listColumnSelectionLabel} />,
                size: getColumnSize(0.13),
                minSize: CUSTOM_MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                sortingFn: 'SortLexicographically',
                Cell: ({ renderedCellValue }: { renderedCellValue: React.ReactNode }) => {
                    const cellValue = renderedCellValue as string;
                    return facetMultipleChoices[cellValue] ?? facetMultipleChoices[FieldFacetMultipleChoice.MULTIPLE_UNION];
                }
            },
            {
                accessorKey: 'facetWidgetType',
                header: translations.filtering!.listColumnDisplayLabel,
                Header: <DataTableHeader text={translations.filtering!.listColumnDisplayLabel} />,
                size: getColumnSize(0.13),
                minSize: CUSTOM_MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                sortingFn: 'SortLexicographically',
                Cell: ({ row }: { row: { original: Field } }) => {
                    const facetWidgetType = row?.original?.facetWidgetType as string;
                    const fieldOfTypeIntFloat = [fieldType.integer, fieldType.float].includes(row?.original?.type);
                    const facetWidgetTypeOptions = Object.keys(facetWidgetTypes).filter(key =>
                        fieldOfTypeIntFloat
                            ? key !== FieldFacetWidgetType.HIERARCHY
                            : key !== FieldFacetWidgetType.SLIDER
                    );

                    return facetWidgetTypeOptions.includes(facetWidgetType) ? facetWidgetTypes[facetWidgetType] : facetWidgetTypes[facetWidgetTypeOptions[0]];
                }
            },
            {
                accessorKey: 'facetCollapsed',
                header: translations.filtering!.listColumnCollapsedLabel,
                Header: <DataTableHeader text={translations.filtering!.listColumnCollapsedLabel} />,
                size: getColumnSize(0.13),
                minSize: CUSTOM_MIN_CELL_WIDTH,
                maxSize: tableLayout.MAX_CELL_WIDTH,
                sortingFn: 'SortLexicographically',
                Cell: ({ renderedCellValue }: { renderedCellValue: React.ReactNode }) => {
                    const cellValue = renderedCellValue as string;
                    return facetCollapsed[cellValue];
                }
            },
            {
                accessorKey: 'option',
                header: translations.filtering!.listColumnOptionsLabel,
                size: tableLayout.OPTION_CELL_WIDTH,
                Cell: ({ row }: { row: { original: Field } }) => {
                    const fieldId = row?.original?.id ?? 0;
                    return <MenuAction fieldId={fieldId} />;
                }
            }
        ];

        return (
            <Container data-automationtestid='list'>
                <DataTable
                    data={type === FilteringType.PINNED ? pinnedFilters : smartSortedFilters}
                    columns={columns}
                    enableSorting={false}
                    enableColumnResizing={true}
                    enableRowOrdering={type === FilteringType.PINNED} // Only Pinned filters can be reordered.
                    enablePagination={false}
                    getTableState={
                        async (activeId) =>
                            (type === FilteringType.PINNED)
                                ? await appDispatch(setPinnedFiltersTableStateAction(activeId))
                                : await appDispatch(setSmartSortedFiltersTableStateAction(activeId))
                    }
                    getReorderRowData={onReorder}
                    state={type === FilteringType.PINNED ? pinnedFiltersTableState : smartSortedFiltersTableState}
                    tooltipTranslations={translations.application!.dataTable}
                    onTableEvent={(_event) => {
                        appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                    }}
                />
            </Container>
        );
    };

export default FilteringList;
