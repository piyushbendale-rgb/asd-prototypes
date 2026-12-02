import React from 'react';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import Icons from '@/components/ui/common/elements/Icons';
import DataTable from '@/components/ui/common/data-table/Index';
import { useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { ExclusionStatRows } from '@/models/PersonalizationSettingsStats';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { setStatusInactiveProductsTableStateAction } from '@/store/personalization-settings-system-status/action';
import { Section, Heading } from '@/components/ui/pages/personalization-settings/rules-settings/SystemStatus/styles/InactiveProductsStatsList.style';

const EMPTY_STAT_ROWS: ExclusionStatRows['rows'] = [];
const EMPTY_PINNED: string[] = [];

const InactiveProductsStatsList: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const getColumnSize = useColumnSize();
    const { inactiveProductsTableState } = useAppSelector(state => state.personalizationSettingsSystemStatusState);
    const appDispatch = useAppDispatch();
    const columns = [
        {
            accessorKey: 'name',
            header: translations.personalizationSettings!.rulesColumnLabel,
            size: getColumnSize(0.7),
            sortingFn: 'SortLexicographically',
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
        {
            accessorKey: 'value',
            header: translations.personalizationSettings!.productCountColumnLabel,
            size: getColumnSize(0.29),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
        },
    ];

    const inactiveStatRows = useSyncExternalWindowStore('personalizationInactiveStatRows');

    return (
        <Section>
            <Heading>
                {translations.personalizationSettings!.inactiveProductStatsSectionTitle}
                <Tooltip
                    placement='right'
                    title={translations.personalizationSettings!.inactiveProductStatsSectionTooltip}
                >
                    <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                </Tooltip>
            </Heading>
            <DataTable
                tableIndex={3}
                columns={columns}
                data={inactiveStatRows?.rows ?? EMPTY_STAT_ROWS}
                enablePagination
                enableColumnResizing
                enableRowPinning
                topPinnedRows={inactiveStatRows?.pinned ?? EMPTY_PINNED}
                rowPinningDisplayMode='top'
                rowIdColumn='name'
                enableGlobalFilter={false}
                enableSorting
                getTableState={
                    (activeId, pagination, sorting) =>
                        appDispatch(setStatusInactiveProductsTableStateAction(activeId, pagination, sorting))
                }
                state={inactiveProductsTableState}
            />
        </Section>
    );
};

export default InactiveProductsStatsList;
