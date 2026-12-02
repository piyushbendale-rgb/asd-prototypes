import { formatDate } from '@/utils/date';
import { MRT_Row } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import React, { ReactNode, useState } from 'react';
import { tableLayout } from '@/store/app-config/slice';
import { openSnackbarAction } from '@/store/snackbar/action';
import DataTable from '@/components/ui/common/data-table/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import Switch from '@/components/ui/common/elements/input/Switch';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuAction from '@/components/ui/pages/on-site/bundle-profiles/MenuAction';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { BundleRecommendationProfile } from '@/models/BundleRecommendationProfiles';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import { getRecommendedProductsAction } from '@/store/bundle-recommendation-products/action';
import { getRecommendationsAction, setCurrentRecommendationAction, setFormAction, setTableStateAction, updateRecommendationAction } from '@/store/bundle-recommendation-profiles/action';

const RecommendationsList: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);
    const { tableState, recTypes, recommendations } = useAppSelector((state: RootState) => state.bundleRecommendationProfilesState);
    const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());

    const handleChange = async (
        event: React.ChangeEvent<HTMLInputElement>,
        row: BundleRecommendationProfile,
    ): Promise<void> => {
        const { id = 0 } = row;
        setLoadingIds(prevLoadingIds => new Set<number>(prevLoadingIds).add(id));
        try {
            await appDispatch(updateRecommendationAction({
                ...row,
                status: event.target.checked ? 'active' : 'inactive'
            }));
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(openSnackbarAction('error', errorStringSet));
            appDispatch(getRecommendationsAction());
        } finally {
            setLoadingIds(prevLoadingIds => {
                const newLoadingIds = new Set<number>(prevLoadingIds);
                newLoadingIds.delete(id);
                return newLoadingIds;
            });
        }
    };
    const columns = [
        {
            accessorKey: 'label',
            header: translations.bundleProfiles!.listColumnName,
            size: getColumnSize(0.2),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<BundleRecommendationProfile>, renderedCellValue: ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            const currentRecommendation = row.original;
                            appDispatch(setCurrentRecommendationAction(currentRecommendation));
                            if (row.original.recType === recTypes.TRENDING_BUNDLE && currentRecommendation.trendingType === 'site') {
                                appDispatch(getRecommendedProductsAction(currentRecommendation));
                            }
                            appDispatch(setFormAction({ type: 'OPEN_EDIT_PROFILE_EDITOR' }));
                        }}>
                        <Typography
                            title={row.original.label}
                            sx={{ fontSize: '14px', textAlign: 'left' }}
                        >
                            {renderedCellValue}
                        </Typography>
                    </DataTableActionCell>
                );
            },
        },
        {
            accessorKey: 'tag',
            header: translations.bundleProfiles!.listColumnTag,
            size: getColumnSize(0.15),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'recType',
            accessorFn: (row: BundleRecommendationProfile) => {
                if (row.trendingType) {
                    return translations.bundleProfiles![`trendingType-${row.trendingType}`];
                }

                if (row.customType) {
                    const recTypeLabel = translations.bundleProfiles![`recTypes-${row.recType}`];
                    return `${recTypeLabel} ${translations.bundleProfiles![`customType-${row.customType}`]}`;
                }

                return translations.bundleProfiles![`recTypes-${row.recType}`];
            },
            header: translations.bundleProfiles!.listColumnType,
            size: getColumnSize(0.15),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,

        },
        {
            accessorKey: 'placement',
            header: translations.bundleProfiles!.listColumnPlacement,
            size: getColumnSize(0.15),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'active',
            header: translations.bundleProfiles!.listColumnStatusLabel,
            size: getColumnSize(0.2),
            accessorFn: (row: { status: string }) => {
                return row.status === 'active'
                    ? translations.bundleProfiles!.profileStatusLive
                    : translations.bundleProfiles!.profileStatusPaused;
            },
            Cell: ({ row }: { row: { original: BundleRecommendationProfile } }) => (
                <Switch
                    checked={row.original.status === 'active'}
                    label={row.original.status === 'active'
                        ? translations.bundleProfiles!.profileStatusLive
                        : translations.bundleProfiles!.profileStatusPaused}
                    onChange={event => handleChange(event, row.original)}
                    disabled={loadingIds.has(row?.original.id ?? 0)}
                    isLoading={loadingIds.has(row?.original.id ?? 0)}
                />
            ),
        },
        {
            accessorKey: 'updatedAt',
            header: translations.bundleProfiles!.listColumnLastUpdated,
            size: getColumnSize(0.15),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row }: { row: { original: BundleRecommendationProfile } }) => {
                const updatedAt = row?.original?.updatedAt;
                return updatedAt ? formatDate(updatedAt) : '';
            }
        },
        {
            accessorKey: 'options',
            size: tableLayout.OPTION_CELL_WIDTH,
            header: translations.bundleProfiles!.listColumnOptionsLabel,
            enableSorting: false,
            Cell: ({ row }: { row: { original: BundleRecommendationProfile } }) => {
                const recommendationId = row?.original?.id ?? 0;
                return <MenuAction recommendationId={recommendationId} />;
            }
        },
    ];

    return (
        <DataTable
            data={recommendations}
            enableColumnResizing
            enableGlobalFilter
            searchPlaceholder={translations.bundleProfiles!.searchBoxPlaceholder}
            enableSorting
            enablePagination
            columns={columns}
            tooltipTranslations={translations.application!.dataTable}
            getTableState={
                async (activeId, pagination, sorting) =>
                    await appDispatch(setTableStateAction(activeId, pagination, sorting))
            }
            state={tableState}
        />
    );
};

export default RecommendationsList;
