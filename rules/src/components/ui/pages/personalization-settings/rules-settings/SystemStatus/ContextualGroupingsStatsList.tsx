import React from 'react';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import Icons from '@/components/ui/common/elements/Icons';
import DataTable from '@/components/ui/common/data-table/Index';
import { ExclusionStats } from '@/models/PersonalizationSettingsStats';
import { useAppDispatch, useAppSelector, useTranslation } from '@/store';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { setStatusContextualGroupingsTableStateAction } from '@/store/personalization-settings-system-status/action';
import { Section, Heading } from '@/components/ui/pages/personalization-settings/rules-settings/SystemStatus/styles/ContextualGroupingsStatsList.style';

const EMPTY_STATS: ExclusionStats['contextualGroupings'] = [];

const ContextualGroupingsStatsList: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const getColumnSize = useColumnSize();
    const { status: { exclusionStats } } = useAppSelector(state => state.boostAdminState);
    const { contextualGroupingsTableState } = useAppSelector(state => state.personalizationSettingsSystemStatusState);
    const columns = [
        {
            accessorKey: 'name',
            header: translations.personalizationSettings!.groupsColumnLabel,
            sortingFn: 'SortLexicographically',
            size: getColumnSize(0.7),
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

    return (
        <Section>
            <Heading>
                {translations.personalizationSettings!.contextualGroupStatsSectionTitle}
                <Tooltip
                    placement='right'
                    title={translations.personalizationSettings!.contextualGroupStatsSectionTooltip}
                >
                    <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                </Tooltip>
            </Heading>
            <DataTable
                tableIndex={1}
                columns={columns}
                data={exclusionStats?.contextualGroupings ?? EMPTY_STATS}
                enablePagination
                enableGlobalFilter={false}
                enableSorting
                enableColumnResizing
                getTableState={
                    (activeId, pagination, sorting) =>
                        appDispatch(setStatusContextualGroupingsTableStateAction(activeId, pagination, sorting))
                }
                state={contextualGroupingsTableState}
            />
        </Section>
    );
};

export default ContextualGroupingsStatsList;
