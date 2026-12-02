import { formatDate } from '@/utils/date';
import { MRT_Row } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import React, { ReactNode, useState } from 'react';
import { openSnackbarAction } from '@/store/snackbar/action';
import DataTable from '@/components/ui/common/data-table/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import Switch from '@/components/ui/common/elements/input/Switch';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { SiteRecommendationProfile } from '@/models/SiteRecommendationProfiles';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/on-site/recommendation-profiles/MenuAction';
import { getRecommendedProductsAction } from '@/store/site-recommendation-products/action';
import { getRecommendationsAction, setCurrentRecommendationAction, setFormAction, setTableStateAction, updateRecommendationAction } from '@/store/site-recommendation-profiles/action';

const RecommendationsList: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);
    const { tableState, recTypes, recommendations } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);
    const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());

    const handleChange = async (
        event: React.ChangeEvent<HTMLInputElement>,
        row: SiteRecommendationProfile,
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
            header: translations.recommendationProfiles!.listColumnName,
            size: getColumnSize(0.2),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<SiteRecommendationProfile>, renderedCellValue: ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            const currentRecommendation = row.original;
                            appDispatch(setCurrentRecommendationAction(currentRecommendation));
                            if ((row.original.recType === recTypes.CUSTOM && currentRecommendation.customType === 'static') ||
                                (row.original.recType === recTypes.TRENDING && currentRecommendation.trendingType === 'site')) {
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
            header: translations.recommendationProfiles!.listColumnTag,
            size: getColumnSize(0.15),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'recType',
            accessorFn: (row: SiteRecommendationProfile) => {
                const recTypeLabel = translations.recommendationProfiles![`recTypes-${row.recType}`];

                if (row.customType) {
                    return `${recTypeLabel} ${translations.recommendationProfiles![`customType-${row.customType}`]}`;
                }

                if (row.trendingType) {
                    return `${recTypeLabel} ${translations.recommendationProfiles![`trendingType-${row.trendingType}`]}`;
                }

                return recTypeLabel;
            },
            header: translations.recommendationProfiles!.listColumnType,
            size: getColumnSize(0.15),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'placement',
            header: translations.recommendationProfiles!.listColumnPlacement,
            size: getColumnSize(0.15),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'active',
            header: translations.recommendationProfiles!.listColumnStatusLabel,
            size: getColumnSize(0.2),
            accessorFn: (row: { status: string }) => {
                return row.status === 'active'
                    ? translations.recommendationProfiles!.profileStatusLive
                    : translations.recommendationProfiles!.profileStatusPaused;
            },
            Cell: ({ row }: { row: { original: SiteRecommendationProfile } }) => (
                <Switch
                    checked={row.original.status === 'active'}
                    label={row.original.status === 'active'
                        ? translations.recommendationProfiles!.profileStatusLive
                        : translations.recommendationProfiles!.profileStatusPaused}
                    onChange={event => handleChange(event, row.original)}
                    disabled={loadingIds.has(row?.original.id ?? 0)}
                    isLoading={loadingIds.has(row?.original.id ?? 0)}
                />
            ),
        },
        {
            accessorKey: 'updatedAt',
            header: translations.recommendationProfiles!.listColumnLastUpdated,
            size: getColumnSize(0.15),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row }: { row: { original: SiteRecommendationProfile } }) => {
                const updatedAt = row?.original?.updatedAt;
                return updatedAt ? formatDate(updatedAt) : '';
            }
        },
        {
            accessorKey: 'options',
            size: tableLayout.OPTION_CELL_WIDTH,
            header: translations.recommendationProfiles!.listColumnOptionsLabel,
            enableSorting: false,
            Cell: ({ row }: { row: { original: SiteRecommendationProfile } }) => {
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
            searchPlaceholder={translations.recommendationProfiles!.searchBoxPlaceholder}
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
