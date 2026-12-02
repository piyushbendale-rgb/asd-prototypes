import React from 'react';
import { useTranslation } from '@/store';
import { formatDate } from '@/utils/date';
import useColumnSize from '@/hooks/useColumnSize';
import { capitalizeString } from '@/utils/string';
import DataTable from '@/components/ui/common/data-table/Index';
import { SegmentStats } from '@/models/PersonalizedSegmentStats';

const SegmentAnalyticsDataList: React.FC<
    {
        stats: SegmentStats[],
        platform: string;
    }
> = (
    {
        stats,
        platform
    }
) => {
        const { translations } = useTranslation();
        const getColumnSize = useColumnSize(10);
        const columns = [
            {
                accessorKey: 'updatedAt',
                header: translations.marketingAutomation!.dateColumnLabel,
                accessorFn: (row: { updatedAt: string }) => formatDate(row.updatedAt),
                sortingFn: 'SortChronologically',
                size: getColumnSize(0.2),
            },
            {
                accessorKey: 'updatedRecords',
                header: translations.marketingAutomation!.updatedRecordsColumnLabel,
                sortingFn: 'SortLexicographically',
                size: getColumnSize(0.2),
            },
            {
                accessorKey: 'personalizationRecords',
                header: translations.marketingAutomation!.totalShopifyRecordsColumnLabel,
                sortingFn: 'SortLexicographically',
                size: getColumnSize(0.2),
            },
            {
                accessorKey: 'marketingAutomationProviderRecords',
                header: translations.marketingAutomation!.totalRecordsColumnLabel.replace('__platform__', capitalizeString(platform)),
                sortingFn: 'SortLexicographically',
                size: getColumnSize(0.2),
            },
            {
                accessorKey: 'mappedRecords',
                header: translations.marketingAutomation!.totalMatchingRecordsColumnLabel,
                sortingFn: 'SortLexicographically',
                size: getColumnSize(0.2),
            }
        ];

        return (
            <DataTable
                data={stats}
                enableColumnResizing
                enableSorting
                columns={columns}
                tooltipTranslations={translations.application!.dataTable}
            />
        );
    };

export default SegmentAnalyticsDataList;
