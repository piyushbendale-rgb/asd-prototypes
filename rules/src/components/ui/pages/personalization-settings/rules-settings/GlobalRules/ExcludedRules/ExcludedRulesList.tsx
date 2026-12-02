import { MRT_Row } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import React, { ReactNode, useState } from 'react';
import Link from '@/components/ui/common/link/Index';
import Note from '@/components/ui/common/note/Index';
import { tableLayout } from '@/store/app-config/slice';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import { ExclusionRule } from '@/models/PersonalizationSettingsGlobalExclusions';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import MenuAction from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ExcludedRules/MenuAction';
import ExcludedRulesForm from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ExcludedRules/ExcludedRulesForm';
import { setCurrentExcludedRuleAction, setFormAction, setTableStateAction } from '@/store/personalization-settings-global-exclusions/action';
import { Section, Dialog, BannerHeader } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ExcludedRules/styles/ExcludedRulesList.style';

const EMPTY_EXCLUSION_RULES: ExclusionRule[] = [];

const ExcludedRulesList = () => {
    const { globalExclusions, warnWords } = useAppSelector((state: RootState) => state.personalizationSettingsGlobalExclusionsState);
    const { currentSelectedRule, formState, tableState } = useAppSelector(
        (state: RootState) => state.personalizationSettingsGlobalExclusionsState.excludedRules
    );
    const { translations } = useTranslation();
    const [showWarningBanner, setShowWarningBanner] = useState(true);
    const appDispatch = useAppDispatch();
    const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);

    const columns = [
        {
            accessorKey: 'name',
            header: translations.personalizationSettings!.globalRulesExcludedProductsRulesColumnLabel,
            Header: <DataTableHeader text={translations.personalizationSettings!.globalRulesExcludedProductsRulesColumnLabel} />,
            size: getColumnSize(0.98),
            sortingFn: 'SortLexicographically',
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row, renderedCellValue }: { row: MRT_Row<ExclusionRule>, renderedCellValue: ReactNode }) => {
                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentExcludedRuleAction(row.original.name));
                            appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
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
            header: translations.personalizationSettings!.globalRulesExcludedProductsOptionsColumnLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            enableSorting: false,
            Cell: ({ row }: { row: { original: ExclusionRule } }) => {
                const rule = row?.original?.name ?? 0;
                return <MenuAction rule={rule} />;
            }
        },
    ];

    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));

    return (
        <Box>
            {warnWords
                && Object.keys(warnWords).length > 0
                && showWarningBanner
                &&
                // TODO: Nethaji to check this to use dismissible Alert and also reduce complexity in translations
                <Note>
                    <Box>
                        <BannerHeader>
                            <Typography>
                                {translations.personalizationSettings!.globalExclusionWarningPart1}
                                <Typography component='span' sx={{ fontWeight: 'bold' }}>
                                    {warnWords[Object.keys(warnWords)[0]][warnWords[Object.keys(warnWords)[0]].length - 1]}
                                </Typography>
                                {translations.personalizationSettings!.globalExclusionWarningPart2}
                                <Typography component='span' sx={{ fontWeight: 'bold' }}>
                                    {Object.keys(warnWords)[0]}
                                </Typography>
                                {
                                    translations.personalizationSettings!.globalExclusionWarningPart3
                                        .replace('___warnRule___', warnWords[Object.keys(warnWords)[0]])
                                        .replaceAll('___warnWord___', Object.keys(warnWords)[0])
                                }
                            </Typography>
                            <Button variant="text" onClick={() => setShowWarningBanner(false)}>
                                <Icons.Close />
                            </Button>
                        </BannerHeader>
                        <ReplaceStringKeyword
                            inputText={translations.personalizationSettings!.readMoreLink}
                            searchText="readMore">
                            <Box sx={{ display: 'inline-block' }}>
                                <Link
                                    href="https://help.searchspring.net/hc/en-us/articles/360056087451-Personalization-Settings"
                                    target='_blank'
                                    label={translations.personalizationSettings!.readMore}
                                    showUnderline={true}
                                />
                            </Box>
                        </ReplaceStringKeyword>
                    </Box>
                </Note>
            }
            <Section>
                <Box>
                    <Typography>{translations.personalizationSettings!.globalRulesExcludedProductsTitle}</Typography>
                    <Button variant='contained' startIcon={<Icons.Add />} onClick={openCreateForm}>
                        {translations.personalizationSettings!.globalRulesExcludedProductsNewRuleButton}
                    </Button>
                </Box>
                <Box>
                    <DataTable
                        data={globalExclusions?.exclusionRules ?? EMPTY_EXCLUSION_RULES}
                        rowIdColumn='name'
                        tableIndex={1}
                        muiPaginationProps={{ rowsPerPageOptions: [5, 10, 15] }}
                        enableColumnResizing
                        searchPlaceholder={translations.personalizationSettings!.searchPlaceholder}
                        enableGlobalFilter
                        enableSorting
                        columns={columns}
                        tooltipTranslations={translations.application!.dataTable}
                        getTableState={
                            (activeId, pagination, sorting) =>
                                appDispatch(setTableStateAction(activeId, pagination, sorting))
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
                    ? translations.personalizationSettings!.globalRulesExcludedProductsFormEditTitle
                    : translations.personalizationSettings!.globalRulesExcludedProductsFormCreateTitle
                }
            >
                <ExcludedRulesForm />
            </Dialog>
        </Box>
    );
};

export default ExcludedRulesList;
