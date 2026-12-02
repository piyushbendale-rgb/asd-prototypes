import React, { ReactNode } from 'react';
import { MRT_Row } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { InactiveRule } from '@/models/PersonalizationSettingsGlobalExclusions';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/InactiveRules/MenuAction';
import InactiveRulesForm from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/InactiveRules/InactiveRulesForm';
import { Section, Dialog } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/InactiveRules/styles/InactiveRulesList.style';
import { setCurrentInactiveRuleAction, setInactiveRulesFormAction, setInactiveRulesTableStateAction } from '@/store/personalization-settings-global-exclusions/action';

const EMPTY_INACTIVE_RULES: InactiveRule[] = [];

const InactiveRulesList = () => {
    const globalExclusions = useAppSelector((state: RootState) => state.personalizationSettingsGlobalExclusionsState.globalExclusions);
    const { currentSelectedRule, formState, tableState } = useAppSelector(
        (state: RootState) => state.personalizationSettingsGlobalExclusionsState.inactiveRules
    );
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);

    const columns = [
        {
            accessorKey: 'name',
            header: translations.personalizationSettings!.globalRulesInactiveProductsRulesColumnLabel,
            Header: <DataTableHeader text={translations.personalizationSettings!.globalRulesInactiveProductsRulesColumnLabel} />,
            size: getColumnSize(0.98),
            sortingFn: 'SortLexicographically',
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<InactiveRule>, renderedCellValue: ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentInactiveRuleAction(row.original.name));
                            appDispatch(setInactiveRulesFormAction({ type: 'OPEN_EDIT_FORM' }));
                        }}>
                        <Typography title={row.original.name} sx={{ fontSize: '14px' }}>
                            {renderedCellValue}
                        </Typography>
                    </DataTableActionCell>
                );
            },
        },
        {
            accessorKey: 'options',
            header: translations.personalizationSettings!.globalRulesInactiveProductsOptionsColumnLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            enableSorting: false,
            Cell: ({ row }: { row: { original: InactiveRule } }) => {
                const rule = row?.original?.name ?? 0;
                return <MenuAction rule={rule} />;
            }
        },
    ];

    const openCreateForm = () => appDispatch(setInactiveRulesFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => appDispatch(setInactiveRulesFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));

    return (
        <Box>
            <Section>
                <Box>
                    <Typography>{translations.personalizationSettings!.globalRulesInactiveProductsTitle}</Typography>
                    <Button variant='contained' startIcon={<Icons.Add />} onClick={openCreateForm}>
                        {translations.personalizationSettings!.globalRulesInactiveProductsNewRuleButton}
                    </Button>
                </Box>
                <Box>
                    <DataTable
                        data={globalExclusions?.inactiveRules ?? EMPTY_INACTIVE_RULES}
                        rowIdColumn='name'
                        tableIndex={2}
                        muiPaginationProps={{ rowsPerPageOptions: [5, 10, 15] }}
                        enableColumnResizing
                        enableGlobalFilter
                        searchPlaceholder={translations.personalizationSettings!.searchPlaceholder}
                        enableSorting
                        columns={columns}
                        tooltipTranslations={translations.application!.dataTable}
                        getTableState={
                            (activeId, pagination, sorting) =>
                                appDispatch(setInactiveRulesTableStateAction(activeId, pagination, sorting))
                        }
                        state={tableState}
                    />
                </Box>
            </Section>
            <Dialog
                open={formState.openDialog}
                onClose={closeForm}
                aria-hidden='false'
                title={currentSelectedRule
                    ? translations.personalizationSettings!.globalRulesInactiveProductsFormEditTitle
                    : translations.personalizationSettings!.globalRulesInactiveProductsFormCreateTitle
                }
            >
                <InactiveRulesForm />
            </Dialog>
        </Box>
    );
};

export default InactiveRulesList;
