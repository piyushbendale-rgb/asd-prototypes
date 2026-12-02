import dayjs from 'dayjs';
import isEqual from 'lodash/isEqual';
import theme from '@/components/theme';
import debounce from 'lodash/debounce';
import { toIpRange } from '@/utils/ip';
import { isElementFullyInViewport } from '@/utils/html';
import Icons from '@/components/ui/common/elements/Icons';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { createTheme, ThemeProvider, alpha } from '@mui/material';
import { MRT_Localization_EN } from 'material-react-table/locales/en';
import { sortingFns as muiDefaultSortingFns } from '@tanstack/react-table';
import { type RankingInfo, rankItem, rankings, } from '@tanstack/match-sorter-utils';
import { MaterialTableStyles } from '@/components/ui/common/data-table/styles/Index.style';
import { MaterialReactTable, MRT_Row, MRT_RowData, useMaterialReactTable, type MRT_ColumnDef, type MRT_TableOptions } from 'material-react-table';

const flattenForSearch = (value: unknown): string => {
    if (value === null || value === undefined) return '';
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        return String(value);
    }
    if (Array.isArray(value)) {
        return value.map(flattenForSearch).join(' ');
    }
    if (typeof value === 'object') {
        return Object.entries(value)
            .map(([key, val]) => `${key} ${flattenForSearch(val)}`)
            .join(' ');
    }
    return '';
};

export const useDebouncedTableTrackingEvent = (onTableEvent: any) => {
    // Cache debounced functions by key: `${type}-${delay}`
    const debouncedMap = useMemo(() => new Map(), []);

    // Main caller
    const triggerEvent = (type: string, attributes: any, delay = 500) => {
        const key = `${type}-${delay}`;

        // Create or reuse debounced function
        if (!debouncedMap.has(key)) {
            debouncedMap.set(
                key,
                debounce((type, attributes) => {
                    onTableEvent?.({ type, attributes });
                }, delay)
            );
        }

        const fn = debouncedMap.get(key);
        fn(type, attributes);
    };

    // Cleanup all debounces on unmount
    useEffect(() => {
        return () => {
            debouncedMap.forEach((fn) => fn.cancel());
        };
    }, [debouncedMap]);

    return triggerEvent;
};

// Used to override global theme styles (e.g., popover shadow) for parts of MRT 
// that are rendered via portals or where MRT doesn't expose direct customization options
const materialReactTableTheme = createTheme(theme, {
    components: {
        MuiTable: {
            styleOverrides: {
                root: {
                    '& tr, & td': {
                        borderBottom: 'none !important',
                        borderRight: 'none !important',
                        borderLeft: 'none !important',
                    },
                },
            },
        },
        MuiDateCalendar: {
            styleOverrides: {
                root: {
                    border: `1px solid ${theme.palette.athos.custom07}`,
                    borderRadius: '4px',
                },
            },
        },
        MuiPopover: {
            defaultProps: {
                transitionDuration: 0,
            },
            styleOverrides: {
                paper: {
                    borderRadius: 0,
                    marginTop: '98px',
                    border: `1px solid ${theme.palette.athos.custom07}`,
                },
            },
        },
        MuiAutocomplete: {
            styleOverrides: {
                inputRoot: {
                    height: 'auto !important',
                    '& .MuiAutocomplete-tag': {
                        margin: '0',
                        height: '24px',
                        fontSize: '10px',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: theme.palette.primary.main,
                        color: theme.palette.primary.contrastText,
                        svg: {
                            fill: theme.palette.primary.contrastText
                        }
                    },
                },
                popper: {
                    boxShadow: 'none',
                },
                paper: {
                    margin: '0',
                    boxShadow: 'none',
                    borderRadius: '0',
                    border: `1px solid ${theme.palette.athos.custom07}`,
                },
                listbox: {
                    padding: 0,
                    maxHeight: '200px',
                },
                option: {
                    fontWeight: 500,
                    fontSize: '12px',
                    padding: '8px 12px',
                    backgroundColor: 'transparent',
                    color: theme.palette.athos.custom02,
                    transition: 'background-color 0.2s ease, color 0.2s ease',
                    '&:hover': {
                        backgroundColor: alpha(theme.palette.info.main, 0.08),
                        color: theme.palette.athos.custom02,
                    },
                    '&.Mui-focused': {
                        backgroundColor: `${alpha(theme.palette.info.main, 0.08)} !important`,
                    },
                    '&[aria-selected="true"]': {
                        backgroundColor: `${alpha(theme.palette.info.main, 0.12)} !important`,
                        color: theme.palette.primary.main,
                        '&:hover': {
                            backgroundColor: alpha(theme.palette.info.main, 0.12),
                            color: theme.palette.primary.main,
                        },
                    },
                    '.MuiCheckbox-root': {
                        width: '24px',
                        height: '24px',
                        padding: '0px 0px',
                        marginBottom: '3px',
                    }
                },
            },
        },
    },
});

const getDefaultMRTOptions =
    <T extends MRT_RowData>(): Partial<MRT_TableOptions<T>> =>
    ({
        globalFilterFn: 'contains',
        positionGlobalFilter: 'left',
        paginationDisplayMode: 'default',
        enableHiding: false,
        enableSorting: false,
        enableEditing: false,
        enableExpandAll: false,
        enablePagination: false,
        enableTopToolbar: false,
        enableRowActions: false,
        enableRowOrdering: false,
        autoResetPageIndex: true,
        enableRowSelection: false,
        enableGlobalFilter: false,
        enableColumnActions: false,
        enableDensityToggle: false,
        enableColumnFilters: false,
        enableColumnResizing: false,
        enableColumnOrdering: false,
        enableFullScreenToggle: false,
        enableStickyHeader: true,
        enableRowVirtualization: true,
        enableRowPinning: false,
        rowPinningDisplayMode: 'top',
        enableFilterMatchHighlighting: true,
        sortDescFirst: false,
        muiPaginationProps: {
            rowsPerPageOptions: [10, 15, 20],
            showFirstButton: false,
            showLastButton: false,
        },
        initialState: {
            showGlobalFilter: true,
        },
        displayColumnDefOptions: {
            'mrt-row-drag': {
                header: 'Move',
            },
            'mrt-row-expand': {
                size: 10,
            }
        },
        filterFns: {
            FilterByAllModelAttributes: (row: MRT_RowData, _id: string, filterValue: string) =>
                Object.values(row.original)
                    .some((val) => flattenForSearch(val).toLowerCase().includes(filterValue.trim().toLowerCase())),
            // Filters rows whose [startDate, endDate] overlaps with the selected filter date range
            DateRangeFilter: (row: MRT_RowData, _id: string, filterValue: [string, string]) => {
                const rowStart = row.original.startDate ? dayjs(row.original.startDate) : dayjs();
                const rowEnd = row.original.endDate ? dayjs(row.original.endDate) : dayjs('9999-12-31');

                const filterStart = filterValue?.[0] ? dayjs(filterValue[0]) : null;
                const filterEnd = filterValue?.[1] ? dayjs(filterValue[1]) : null;

                // Include only if it overlaps the filter range
                const overlaps =
                    (!filterEnd || rowStart.isBefore(filterEnd) || rowStart.isSame(filterEnd, 'day')) &&
                    (!filterStart || rowEnd.isAfter(filterStart) || rowEnd.isSame(filterStart, 'day'));

                return overlaps;
            },
            // Filters rows where the date in the given column falls within the selected date range
            DateFilter: (row: MRT_RowData, columnId, filterValue: [string, string]) => {
                const value = row.getValue(columnId);
                const from = filterValue?.[0] ? dayjs(filterValue[0]) : null;
                const to = filterValue?.[1] ? dayjs(filterValue[1]) : null;
                if (!from && !to) return true;
                if (value === null || value === undefined || value === '') return false;

                const dateValue = dayjs(value);
                if (!dateValue.isValid()) return false;

                const isAfterFrom = from ? dateValue.isSame(from, 'day') || dateValue.isAfter(from, 'day') : true;
                const isBeforeTo = to ? dateValue.isSame(to, 'day') || dateValue.isBefore(to, 'day') : true;

                return isAfterFrom && isBeforeTo;
            },
            ArrIncludesExact: (row: MRT_RowData, columnId: string, filterValue: [string, string]): boolean => {
                const cellValue = row.getValue(columnId);
                if (!filterValue?.length) return true;
                if (!cellValue) return false;

                return filterValue.includes(cellValue);
            },
            FuzzyMatchNormalized: (row: MRT_RowData, columnId: string, filterValue: number | string, addMeta: (_item: RankingInfo) => void): boolean => {
                const cellValue = String(row.getValue(columnId) ?? '').trim();
                const searchTerm = String(filterValue).trim();

                const itemRank = rankItem(cellValue, searchTerm, {
                    threshold: rankings.MATCHES,
                });

                addMeta(itemRank);
                return itemRank.passed;
            }
        },
        sortingFns: {
            SortLexicographically: (rowA: any, rowB: any, columnId: any): number => {
                const valueA = rowA.getValue(columnId);
                const valueB = rowB.getValue(columnId);

                if (!isNaN(parseFloat(valueA)) && !isNaN(parseFloat(valueB))) return valueA - valueB;

                const strA = (valueA + '').toLowerCase();
                const strB = (valueB + '').toLowerCase();

                return strA.localeCompare(strB);
            },
            SortChronologically: (rowA: any, rowB: any, columnId: any): number => {
                const valueA = rowA.getValue(columnId) ? new Date(rowA.getValue(columnId) ?? 0) : new Date();
                const valueB = rowB.getValue(columnId) ? new Date(rowB.getValue(columnId) ?? 0) : new Date();
                return valueA.getTime() - valueB.getTime();
            },
            /**
                 * Sorts date ranges ascending by startDate, then by endDate if startDates are equal.
                 * - Null startDate is treated as -Infinity (comes first).
                 * - Null endDate is treated as +Infinity (comes last when startDates tie).
                 *
                 * @returns negative if rowA < rowB, positive if rowA > rowB, or 0 if equal.
             */
            SortDateRange: (rowA: any, rowB: any): number => {
                const { startDate: startA, endDate: endA } = rowA.original;
                const { startDate: startB, endDate: endB } = rowB.original;
                // If a startDate is missing (null/undefined), treat it as negative infinity
                // to ensure it comes first in an ascending sort.
                const startATime = startA ? new Date(startA).getTime() : -Infinity;
                const startBTime = startB ? new Date(startB).getTime() : -Infinity;

                // Primary sort: Compare start dates.
                // If start dates are different, return their difference.
                // A negative result means A comes before B.
                // A positive result means B comes before A.
                if (startATime !== startBTime) {
                    return startATime - startBTime;
                }

                // If start dates are identical, proceed to secondary sort: Compare end dates.
                // Convert end dates to milliseconds since epoch.
                // If an endDate is missing (null/undefined), treat it as positive infinity
                // to ensure it comes last in an ascending sort (when start dates are equal).
                const endATime = endA ? new Date(endA).getTime() : Infinity;
                const endBTime = endB ? new Date(endB).getTime() : Infinity;

                return endATime - endBTime;
            },
            // Sorts IP address values by IP family and then by their starting IP address.
            SortIpAddress: (rowA: any, rowB: any, columnId: any): number => {
                const compare = (a: unknown, b: unknown): number => {
                    const rangeA = a ? toIpRange(String(a)) : null;
                    const rangeB = b ? toIpRange(String(b)) : null;

                    // a blank or unusable value sorts ahead of any real address,
                    // so entries with no End group together
                    if (!rangeA || !rangeB) return (rangeA ? 1 : 0) - (rangeB ? 1 : 0);

                    if (rangeA.family !== rangeB.family) return rangeA.family - rangeB.family;

                    return rangeA.start < rangeB.start ? -1 : rangeA.start > rangeB.start ? 1 : 0;
                };
                // ties fall back to the row's start, so the blank End group is
                // ordered rather than left in insertion order. On the start
                // column itself this compares the same values twice and is a
                // no-op.
                return compare(rowA.getValue(columnId), rowB.getValue(columnId))
                    || compare(rowA.original?.start, rowB.original?.start);
            },
        },
    }
    );

type TableEvent =
    | { type: 'data_table_pagination_change'; attributes: { pageIndex: number; pageSize: number } }
    | { type: 'data_table_search'; attributes: { searchTerm: string } }
    | { type: 'data_table_sorting_change'; attributes: { sortBy: string; direction: 'asc' | 'desc' } }
interface Props<T extends MRT_RowData> extends MRT_TableOptions<T> {
    draggedInto?: number,
    setDraggedInto?: (_val: number) => void
    columns: MRT_ColumnDef<T>[];
    data: T[];
    state?: any;
    tableIndex?: number;
    getReorderRowData?: (_state: any) => void;
    getFilteredRowData?: (_state: any) => void;
    getSelectedRowData?: (_state: any) => void;
    setCurrentPageRows?: (_paginatedRows: MRT_Row<T>[]) => void;
    getTableState?: (
        _id: null | number | string,
        _pagination: { pageIndex: number; pageSize: number } | null,
        _sorting: Array<{ desc: boolean, id: string }> | null) => void;
    searchPlaceholder?: string;
    tooltipTranslations?: { [key: string]: string };
    rowIdColumn?: string;
    topPinnedRows?: string[];
    detailPanelKey?: string;
    leftPinnedColumns?: string[];
    onRowClick?: () => void;
    onTableEvent?: (_event: TableEvent) => void;
    autoSortDisabled?: boolean;
}

const DataTable = <T extends MRT_RowData>({
    data,
    columns,
    state,
    getReorderRowData,
    getFilteredRowData,
    getSelectedRowData,
    searchPlaceholder,
    getTableState,
    setCurrentPageRows,
    tableIndex = 0,
    tooltipTranslations,
    topPinnedRows = [],
    rowIdColumn = 'id',
    detailPanelKey,
    leftPinnedColumns = [],
    draggedInto = tableIndex,
    setDraggedInto,
    onRowClick,
    onTableEvent,
    /** * If true, prevents rows from jumping when edited (Sticky Sorting).
      * Designed specifically for Field Settings; not recommended for Live API data. 
      */
    autoSortDisabled = false,
    ...rest
}: Props<T>) => {

    const memoizedData = useMemo(() => data, [data]);
    const memoizedColumns = useMemo(() => columns, [columns]);
    const defaultMRTOptions = getDefaultMRTOptions<T>();
    const [globalFilter, setGlobalFilter] = useState(state?.globalFilter || '');
    const trackEventDebounced = useDebouncedTableTrackingEvent(onTableEvent);
    const frozenRowsRef = useRef<Map<string, T> | null>(null);

    const callbackEvents = {
        muiTablePaperProps: {
            onDragEnter: async () => {
                setDraggedInto?.(tableIndex);
            }
        },
        muiRowDragHandleProps: ({ table }: { table: any }) => {
            const isSingleRow = memoizedData.length === 1 && rest.enableRowOrdering;
            return {
                onDragEnd: () => {
                    if (isSingleRow) return;
                    const { draggingRow, hoveredRow } = table.getState();
                    if (hoveredRow && draggingRow && tableIndex === draggedInto) {
                        const dataStateReorder = [...data];
                        const dataStateAfterReorder = [...data].slice();
                        const [draggedItem] = dataStateAfterReorder.splice(draggingRow.index, 1);
                        dataStateAfterReorder.splice(hoveredRow.index, 0, draggedItem);
                        const sameHoveredRowIndex = dataStateReorder.findIndex((row) => row.id === draggedItem.id);
                        if (hoveredRow.index !== sameHoveredRowIndex) {
                            getReorderRowData?.(dataStateAfterReorder);
                            // TODO: Remove below tooltip removal code once get the proper fix for hiding tooltip
                            const disableTooltip = document.querySelectorAll<HTMLElement>('.MuiTooltip-popper');
                            if (disableTooltip.length > 0) {
                                disableTooltip?.forEach((item: any) => item.style.display = 'none');
                            }
                        }
                    }
                },
            };
        },
    };

    const handlePaginationChange = async (updater: any) => {
        const nextState = updater(state?.pagination);

        if (!isEqual(state?.pagination, nextState)) {
            trackEventDebounced(
                'data_table_pagination_change',
                { pageIndex: nextState.pageIndex, pageSize: nextState.pageSize },
                0
            );
        }

        if (state?.activeId === null) {
            await getTableState?.(null, nextState, null);
            return;
        }

        const paginatedRows = table.getSortedRowModel().flatRows;
        const activeRowIndex = paginatedRows.findIndex((row) => row.original[rowIdColumn] === state?.activeId);
        const newPageIndex = Math.floor(activeRowIndex / nextState.pageSize);

        // Set the updated pagination, falling back to the current page index if 'delete' operation
        const newPagination = {
            pageIndex: newPageIndex === -1 ? state?.pagination?.pageIndex : newPageIndex,
            pageSize: nextState.pageSize,
        };

        await getTableState?.(null, newPagination, null);

        const currentTable = document.querySelector(`div[data-table-index="${tableIndex}"]`);
        // MRT renders each record's detail panel as a hidden row right after it, so data-index counts both (rows = 0, 2, 4…, panels = 1, 3, 5…).
        // When a detail panel exists, double the index to target the record's row, not its detail panel.
        const currentTableRow = currentTable?.querySelector(`.MuiTableRow-root[data-index="${(activeRowIndex % nextState.pageSize) * (rest.renderDetailPanel ? 2 : 1)}"]`);

        if (currentTableRow) {
            if (!isElementFullyInViewport(currentTableRow)) {
                currentTableRow.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center',
                });
            }
            const cells = currentTableRow.querySelectorAll('.MuiTableCell-root');
            cells.forEach((cell) => cell.classList.add('blinking'));
            cells.forEach((cell) => {
                cell.addEventListener('animationend', () => {
                    cell.classList.remove('blinking');
                }, { once: true });
            });
        }
    };

    const handleSorting = async (updater: any) => {
        frozenRowsRef.current = null;
        const nextState = updater(state?.sorting);
        await getTableState?.(null, null, nextState);

        trackEventDebounced('data_table_sort', {
            sortBy: nextState[0]?.id,
            direction: nextState[0]?.desc ? 'desc' : 'asc',
        }, 500);
    };

    /**
     * STICKY SORTING INTERCEPTOR (Higher-Order Function Pattern)
     * * IMPORTANT CONSTRAINT: 
     * This logic is strictly designed for the Field Settings table. 
     * It relies on stable object identities and WILL NOT work correctly on tables receiving live, 
     * randomized API data refreshes.
     * * WHY IT EXISTS:
     * MRT is highly reactive. By default, inline edits (like toggling a checkbox) trigger an immediate 
     * re-sort, causing the row to "jump" away from the user's cursor.
     * * HOW IT WORKS:
     * 1. Wraps all available sorting functions in a Proxy interceptor.
     * 2. If `autoSortDisabled` is true, it intercepts the sorting math and feeds it the cached 
     * (frozen) data from our Map instead of the newly edited data.
     * 3. RESULT: The cell data updates instantly on screen, but the sorting engine evaluates the 
     * stale data. This locks the visual row order in place until the user manually clicks a header.
     */
    const freezeAwareSortingFns = useMemo(() => {
        const allBaseFns = {
            ...muiDefaultSortingFns,
            ...(defaultMRTOptions.sortingFns || {})
        } as Record<string, any>;

        return Object.fromEntries(
            Object.entries(allBaseFns).map(([name, fn]) => [
                name,
                (rowA: any, rowB: any, columnId: string): number => {
                    if (autoSortDisabled && frozenRowsRef.current) {
                        const idA = String(rowA.original[rowIdColumn]);
                        const idB = String(rowB.original[rowIdColumn]);

                        const origA = frozenRowsRef.current.get(idA);
                        const origB = frozenRowsRef.current.get(idB);

                        if (origA && origB) {
                            const proxyA = {
                                ...rowA,
                                original: origA,
                                getValue: (col: string) => origA[col as keyof T] ?? rowA.getValue(col)
                            };
                            const proxyB = {
                                ...rowB,
                                original: origB,
                                getValue: (col: string) => origB[col as keyof T] ?? rowB.getValue(col)
                            };

                            return fn(proxyA, proxyB, columnId);
                        }
                    }

                    return fn(rowA, rowB, columnId);
                },
            ])
        ) as Record<string, any>;
    }, [autoSortDisabled, defaultMRTOptions.sortingFns, rowIdColumn]);

    const options = {
        ...defaultMRTOptions,
        enableRowPinning: topPinnedRows.length > 0,
        ...(topPinnedRows.length > 0
            ? { getRowId: (row: T) => row[rowIdColumn].toString() }
            : {}
        ),
        enablePagination: memoizedData.length > 1,
        enableTopToolbar: rest.enableGlobalFilter ? true : false,
        searchPlaceholder,
        ...callbackEvents,
        ...rest,
        enableRowOrdering: rest.enableRowOrdering
    };

    const defaultInitialState = {
        ...defaultMRTOptions.initialState,
    };

    //TODO: This fallback will be removed once implemented to all features
    const globalState = {
        ...(state ? {
            onPaginationChange: handlePaginationChange,
            onSortingChange: handleSorting,
            columnResizeMode: 'onEnd' as const,
            onGlobalFilterChange: (searchTerm: string) => {
                setGlobalFilter(searchTerm);
                trackEventDebounced('data_table_search', { searchTerm }, 500);
            },
            state: { ...state, globalFilter },
        } : {}),
    };

    const isSingleRow = rest.enableRowOrdering && memoizedData.length === 1;
    const styles = MaterialTableStyles<T>(options, isSingleRow);

    const icons = {
        DragHandleIcon: (props: any) => <Icons.DragIndicatorOutlined {...props} />
    };

    const translations = {
        ...MRT_Localization_EN,
        ...(tooltipTranslations && {
            sortByColumnAsc: tooltipTranslations.sortByColumnAsc,
            sortByColumnDesc: tooltipTranslations.sortByColumnDesc,
            sortedByColumnAsc: tooltipTranslations.sortedByColumnAsc,
            sortedByColumnDesc: tooltipTranslations.sortedByColumnDesc,
            clearSearch: tooltipTranslations.clearSearch,
            goToNextPage: tooltipTranslations.goToNextPage,
            goToPreviousPage: tooltipTranslations.goToPreviousPage,
            move: tooltipTranslations.move,
            filteringByColumn: tooltipTranslations.filteringByColumn,
            toggleSelectAll: tooltipTranslations.toggleSelectAll
        }),
    };

    const mergedStylesAndOptions = {
        ...styles,
        ...options,
        muiTablePaperProps: {
            ...styles.muiTablePaperProps,
            ...options.muiTablePaperProps
        }
    };

    const table = useMaterialReactTable<T>({
        columns: memoizedColumns,
        data: memoizedData,
        ...mergedStylesAndOptions,
        ...globalState,
        sortingFns: {
            ...freezeAwareSortingFns,
        },
        columnFilterDisplayMode: 'popover',
        initialState: {
            ...defaultInitialState,
            showColumnFilters: rest?.enableColumnFilters,
            rowPinning: {
                top: topPinnedRows,
            },
            columnPinning: {
                left: leftPinnedColumns
            },
        },
        displayColumnDefOptions: {
            ...options.displayColumnDefOptions,
            'mrt-row-expand': {
                size: 80,
                minSize: 80,
                maxSize: 80,
                ...options.displayColumnDefOptions?.['mrt-row-expand'],
            }
        },
        icons,
        muiTableBodyCellProps: {
            sx: {
                whiteSpace: 'normal',
                wordBreak: 'break-word',
                overflowWrap: 'anywhere',
                fontWeight: 'inherit',
                ...options.enableRowPinning ? ({
                    '&:first-of-type': {
                        visibility: 'hidden',
                        display: 'none'
                    }
                }) : {},
            },
        },
        muiDetailPanelProps: rest.muiDetailPanelProps ?? {
            sx: {
                height: '180px',
            },
        },
        muiTopToolbarProps: {
            sx: {
                '& button[aria-label="Toggle full screen"]': {
                    padding: '6px',
                    borderRadius: '4px',
                    backgroundColor: alpha(theme.palette.info.main, 0.08),
                    '&:hover': {
                        backgroundColor: alpha(theme.palette.info.main, 0.25)
                    },
                },
            },
        },
        muiFilterTextFieldProps: {
            size: 'small',
            variant: 'outlined',
            sx: {
                zIndex: '9',
                height: 'auto',
                fontSize: '14px',
                borderRadius: '4px',
                borderColor: '#ccc',
                backgroundColor: '#fff',
                maxWidth: '250px',
                'button': {
                    marginRight: 0
                },
                '.MuiInputBase-sizeSmall': {
                    height: 'auto !important',
                },
                '.MuiSelect-select': {
                    paddingRight: '0 !important',
                    '.MuiList-root': {
                        backgroundColor: '#000',
                    },
                    '.MuiChip-root': {
                        padding: '0px 10px',
                        color: '#fff',
                        background: theme.palette.primary.main,
                        fontSize: '10px',
                        height: '24px',
                    }
                }
            },
        },
        muiTableBodyRowProps: ({ isDetailPanel, row, table }) => {
            const isHovered =
                table.getState().hoveredRow?.id === row.id &&
                tableIndex === draggedInto;
            return {
                ...(onRowClick ? { onClick: () => onRowClick() } : {}),
                sx: {
                    ...(isDetailPanel && !row.getIsExpanded() ? { display: 'none' } : {}),
                    ...(isHovered
                        ? {
                            '& td': {
                                borderTop: `1px solid ${theme.palette.red.darkContrastText} !important`,
                            }
                        }
                        : {}),
                },
            };
        },
        localization: translations
    });


    const visibleRows = table.getSortedRowModel().rows;
    const selectedRowModels = table.getSelectedRowModel().rows;
    const selectionKey = useMemo(() =>
        selectedRowModels.map(row => row.id).sort().join(','),
        [selectedRowModels]
    );

    // Captures a snapshot of the current rows to lock their visual order.
    // When auto-sort is disabled, this map feeds stale references to the 
    // sorting engine, preventing rows from jumping around during inline edits.
    useEffect(() => {
        if (autoSortDisabled && state?.sorting?.length) {
            const map = new Map<string, T>();

            table.getCoreRowModel().rows.forEach((r) => {
                // Cache the exact object reference to bypass reactive re-sorting
                map.set(String(r.original[rowIdColumn]), r.original);
            });

            frozenRowsRef.current = map;
        } else {
            // Release the lock when sorting is cleared or the feature is toggled off
            frozenRowsRef.current = null;
        }
    }, [state?.sorting, autoSortDisabled, rowIdColumn, table]);

    useEffect(() => {
        getSelectedRowData?.(selectedRowModels);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectionKey]);

    useEffect(() => {
        getFilteredRowData?.(visibleRows);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visibleRows]);

    useEffect(() => {
        const searchTerm = table.getState().globalFilter?.trim() ?? '';
        const expandedRows = table.getRowModel().rows.reduce<Record<string, boolean>>((acc, row) => {
            if (
                detailPanelKey &&
                searchTerm.length > 0 &&
                flattenForSearch(row.original[detailPanelKey]).toLowerCase().includes(searchTerm)
            ) {
                acc[row.id] = true;
            }
            return acc;
        }, {});

        table.setExpanded(expandedRows);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visibleRows, selectedRowModels]);

    useEffect(() => {
        setCurrentPageRows?.(table.getRowModel().rows);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [table.getRowModel().rows]);

    useEffect(() => {
        table.resetRowSelection();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [memoizedData]);

    // First record replaces the empty screen with a new table, and MRT doesn't call
    // handlePaginationChange on a table's first load, so we call it once here to highlight it.
    useEffect(() => {
        if (state?.activeId !== null && state?.activeId !== undefined) {
            handlePaginationChange(() => state?.pagination);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return <div data-table-index={tableIndex}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <ThemeProvider theme={materialReactTableTheme}>
                <MaterialReactTable table={table} />
            </ThemeProvider>
        </LocalizationProvider>
    </div>;
};

export default DataTable;
