import React, { ReactNode } from 'react';
import { formatDate } from '@/utils/date';
import { MRT_Row } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import DataTable from '@/components/ui/common/data-table/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { EmailRecommendationProfile } from '@/models/EmailRecommendationProfiles';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MenuAction';
import { Container } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/styles/MessagingRecommendationsList.style';
import { getRecommendedProductsAction, setCurrentRecommendationAction, setFormAction, setTableStateAction } from '@/store/email-recommendation-profiles/action';

const MIN_CELL_WIDTH = 60;

const MessagingRecommendationsList: React.FC<{}> = () => {
    const { tableState, recTypes, recommendations } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
    const { translations } = useTranslation();
    const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);
    const appDispatch = useAppDispatch();

    const columns = [
        {
            accessorKey: 'label',
            header: translations.marketingAutomation!.listColumnName,
            size: getColumnSize(0.200),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<EmailRecommendationProfile>, renderedCellValue: ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            const currentRecommendation = row.original;
                            appDispatch(setCurrentRecommendationAction(currentRecommendation));
                            if (row.original.recType === recTypes.TRENDING && currentRecommendation.trendingType === 'site') {
                                appDispatch(getRecommendedProductsAction({
                                    recType: currentRecommendation.recType,
                                    filter: currentRecommendation.filter,
                                    trendingType: currentRecommendation.trendingType,
                                    precision: currentRecommendation.precision,
                                    boostAndSorts: currentRecommendation.boost
                                }));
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
            header: translations.marketingAutomation!.listColumnTag,
            size: getColumnSize(0.25),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'emailType',
            accessorFn: (row: { emailType: string }) => {
                return translations.marketingAutomation![`campaignType-${row.emailType}`];
            },
            header: translations.marketingAutomation!.listColumnCampaignType,
            size: getColumnSize(0.15),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'recType',
            accessorFn: (row: { recType: string }) => {
                return translations.marketingAutomation![`recTypes-${row.recType}`];
            },
            header: translations.marketingAutomation!.listColumnRecommendationType,
            size: getColumnSize(0.1),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,

        },
        {
            accessorKey: 'productCardTag',
            header: translations.marketingAutomation!.listColumnProductCard,
            size: getColumnSize(0.1),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'emailServiceProvider',
            header: translations.marketingAutomation!.listColumnProvider,
            size: getColumnSize(0.1),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'updatedAt',
            header: translations.marketingAutomation!.listColumnLastUpdated,
            size: getColumnSize(0.1),
            minSize: MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row }: { row: { original: EmailRecommendationProfile } }) => {
                const updatedAt = row?.original?.updatedAt;
                return updatedAt ? formatDate(updatedAt) : '';
            }
        },
        {
            accessorKey: 'options',
            size: tableLayout.OPTION_CELL_WIDTH,
            header: translations.marketingAutomation!.listColumnOptionsLabel,
            enableSorting: false,
            Cell: ({ row }: { row: { original: EmailRecommendationProfile } }) => {
                const recommendationId = row?.original?.id ?? 0;
                return <MenuAction
                    tag={row?.original?.tag}
                    emailServiceProvider={row?.original?.emailServiceProvider}
                    layoutSettings={row?.original?.layoutSettings}
                    recommendationId={recommendationId}
                />;
            }
        },
    ];

    return (
        <Container>
            <DataTable
                data={recommendations}
                enableColumnResizing
                enableGlobalFilter
                searchPlaceholder={translations.marketingAutomation!.searchBoxPlaceholder}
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
        </Container>
    );
};

export default MessagingRecommendationsList;
