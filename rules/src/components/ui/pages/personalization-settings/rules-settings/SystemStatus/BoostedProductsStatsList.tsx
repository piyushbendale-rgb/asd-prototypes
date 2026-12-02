import React from 'react';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import Icons from '@/components/ui/common/elements/Icons';
import DataTable from '@/components/ui/common/data-table/Index';
import { ExclusionStats } from '@/models/PersonalizationSettingsStats';
import { useAppDispatch, useAppSelector, useTranslation } from '@/store';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { setStatusBoostRulesTableStateAction } from '@/store/personalization-settings-system-status/action';
import { Section, Heading } from '@/components/ui/pages/personalization-settings/rules-settings/SystemStatus/styles/BoostedProductsStatsList.style';

const EMPTY_STATS: ExclusionStats['boostRules'] = [];

const BoostedProductsStatsList: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const getColumnSize = useColumnSize();
    const { translations } = useTranslation();
    const { status: { exclusionStats } } = useAppSelector(state => state.boostAdminState);
    const { boostRulesTableState } = useAppSelector(state => state.personalizationSettingsSystemStatusState);
    const columns = [
        {
            accessorKey: 'name',
            header: translations.personalizationSettings!.rulesColumnLabel,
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
                {translations.personalizationSettings!.boostedProductStatsSectionTitle}
                <Tooltip
                    placement='right'
                    title={translations.personalizationSettings!.boostedProductStatsSectionTooltip}
                >
                    <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                </Tooltip>
            </Heading>
            <DataTable
                tableIndex={2}
                columns={columns}
                data={exclusionStats?.boostRules ?? EMPTY_STATS}
                enablePagination
                enableGlobalFilter={false}
                enableSorting
                enableColumnResizing
                getTableState={
                    (activeId, pagination, sorting) =>
                        appDispatch(setStatusBoostRulesTableStateAction(activeId, pagination, sorting))
                }
                state={boostRulesTableState}
            />
        </Section>
    );
};

export default BoostedProductsStatsList;
