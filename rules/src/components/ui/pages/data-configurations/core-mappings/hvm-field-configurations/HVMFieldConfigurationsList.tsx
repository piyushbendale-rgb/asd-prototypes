import React, { useState } from 'react';
import { MRT_Row } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import { openSnackbarAction } from '@/store/snackbar/action';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import Switch from '@/components/ui/common/elements/input/Switch';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import SearchConfigurationName from '@/enums/search-configuration-name';
import { HVMFieldConfigurations } from '@/models/HVMFieldConfigurations';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/data-configurations/core-mappings/hvm-field-configurations/MenuAction';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation, useSearchConfigurations } from '@/store';
import { Grid, DataTableContainer } from '@/components/ui/pages/data-configurations/core-mappings/hvm-field-configurations/styles/HVMFieldConfigurationsList.style';
import { setFormAction, setTableStateAction, updateHVMFieldConfigurationsAction, reorderHVMFieldConfigurationsAction, getHVMFieldConfigurationsAction, setCurrentHVMFieldConfigurationsAction } from '@/store/hvm-field-configurations/action';

const HVMFieldConfigurationsList = () => {
    const appDispatch = useAppDispatch();
    const { fieldMapByKeyId } = useFields();
    const { translations } = useTranslation();
    const { searchConfigurations } = useSearchConfigurations();
    const [loadingIds, setLoadingIds] = useState<Set<number>>(new Set());
    const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH + tableLayout.STATUS_CELL_WIDTH + 60);
    const { HVMFieldConfigurations, tableState } = useAppSelector((state: RootState) => state.HVMFieldConfigurationsState);

    const handleChange = async (
        event: React.ChangeEvent<HTMLInputElement>,
        fieldId: number | null,
        priority: number,
        id: number,
    ): Promise<void> => {
        const enabled = event.target.checked;
        setLoadingIds(prevLoadingIds => new Set<number>(prevLoadingIds).add(id));
        try {
            const updatedHVMFieldConfigurations: HVMFieldConfigurations = {
                fieldId,
                priority,
                enabled
            };
            await appDispatch(updateHVMFieldConfigurationsAction(id, updatedHVMFieldConfigurations));
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(openSnackbarAction('error', errorStringSet));
        } finally {
            setLoadingIds(prevLoadingIds => {
                const newLoadingIds = new Set<number>(prevLoadingIds);
                newLoadingIds.delete(id);
                return newLoadingIds;
            });
        }
    };

    const handleReorderHVMFieldConfigurations = async (data: HVMFieldConfigurations[]) => {
        try {
            await appDispatch(reorderHVMFieldConfigurationsAction(data));
        } catch (error) {
            await appDispatch(getHVMFieldConfigurationsAction());
        }
    };

    const columnsHVMFieldConfigurations = [
        {
            accessorKey: 'name',
            header: translations.coreMappings!.listColumnConversationalFieldLabel,
            size: getColumnSize(0.99),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row }: { row: MRT_Row<HVMFieldConfigurations> }) => {
                const { fieldId } = row.original;
                const field = fieldMapByKeyId?.[fieldId as number];
                if (field) {
                    const conversationalLabel = field.name.length > 0
                        ? `${field.displayName} (${field.name})`
                        : field.displayName;
                    return (
                        <DataTableActionCell
                            onClick={() => {
                                appDispatch(setCurrentHVMFieldConfigurationsAction(row.original));
                                appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
                            }}>
                            {conversationalLabel}
                        </DataTableActionCell>
                    );
                }
                return null;
            }
        }, {
            accessorKey: 'enabled',
            header: translations.coreMappings!.conversationalMappingListStatusLabel,
            size: tableLayout.STATUS_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            Cell: ({ row }: { row: { original: HVMFieldConfigurations } }) => (
                <Tooltip
                    title={row.original.enabled
                        && (Number(searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_ENABLED]?.value)
                            || Number(searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ENABLED]?.value))
                        && HVMFieldConfigurations.filter((field) => field.enabled).length === 1
                        ? translations.coreMappings!.conversationalMappingListLastEnabledFieldTooltip
                        : ''}
                >
                    <Box sx={{
                        opacity: row.original.enabled
                            && (Number(searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_ENABLED]?.value)
                                || Number(searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ENABLED]?.value))
                            && HVMFieldConfigurations.filter((field) => field.enabled).length === 1
                            ? 0.5
                            : 1
                    }}>
                        <Switch
                            checked={row.original.enabled}
                            label={row.original.enabled
                                ? translations.coreMappings!.conversationalMappingListStatusEnabled
                                : translations.coreMappings!.conversationalMappingListStatusDisabled}
                            disabled={
                                (row.original.enabled
                                    && (Number(searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_ENABLED]?.value)
                                        || Number(searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_ENABLED]?.value))
                                    && HVMFieldConfigurations.filter((field) => field.enabled).length === 1)
                                || loadingIds.has(row?.original.id ?? 0)
                            }
                            isLoading={loadingIds.has(row?.original.id ?? 0)}
                            onChange={event =>
                                handleChange(event,
                                    row.original.fieldId,
                                    row?.original.priority ?? 0,
                                    row?.original.id ?? 0)
                            }
                        />
                    </Box>
                </Tooltip>
            ),
        },
        {
            accessorKey: 'option',
            header: translations.coreMappings!.listColumnConversationalOptionsLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            Cell: ({ row }: { row: MRT_Row<HVMFieldConfigurations> }) => {
                const { id } = row.original;
                return (<MenuAction HVMFieldConfigurationsId={id ?? 0} />);
            }
        },
    ];

    return (
        <Grid
            container
            spacing={1}
            data-automationtestid='list'
        >
            <DataTableContainer>
                <DataTable
                    data={HVMFieldConfigurations}
                    columns={columnsHVMFieldConfigurations}
                    enableRowOrdering={true}
                    enablePagination={false}
                    enableColumnResizing={true}
                    getReorderRowData={handleReorderHVMFieldConfigurations}
                    state={tableState}
                    getTableState={
                        async (activeId) =>
                            await appDispatch(setTableStateAction(activeId))
                    }
                    tooltipTranslations={translations.application!.dataTable}
                    onTableEvent={(_event) => {
                        appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                    }}
                />
            </DataTableContainer>
        </Grid >
    );
};

export default HVMFieldConfigurationsList;
