import React from 'react';
import theme from '@/components/theme';
import { MRT_Row } from 'material-react-table';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProductRule } from '@/models/PersonalizationSettings';
import DataTable from '@/components/ui/common/data-table/Index';
import { RootState, useAppSelector, useTranslation } from '@/store';
import ActionDialog from '@/components/ui/common/action-dialog/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { SimilarProductRules } from '@/models/PersonalizationSettingsSimilarProductRules';
import { TabContent, TitleContainer } from '@/components/ui/pages/personalization-settings/rules-settings/styles/PageContent.style';

const EMPTY_PRODUCT_LOOKUP_RESULTS = {};

const PurgeRulesDialogInactiveTabContent: React.FC<
    {
        setOpenConfirmationDialog: (_val: boolean) => void,
        openConfirmationDialog: boolean,
        updateRules: (_similarProductRules: SimilarProductRules) => void;
        isSaving: boolean;
        activeTab: number;
        index: number;
        data: ProductRule[]
    }
> = (
    {
        setOpenConfirmationDialog,
        openConfirmationDialog,
        updateRules,
        isSaving,
        activeTab,
        index,
        data
    }
) => {
        const { similarProductRules } = useAppSelector((state: RootState) => state.personalizationSettingsSimilarProductRulesState);
        const productLookupResults = useSyncExternalWindowStore('personalizationProductLookupResults') ?? EMPTY_PRODUCT_LOOKUP_RESULTS;
        const { translations } = useTranslation();

        const columns = [
            {
                accessorKey: 'seed',
                header: translations.personalizationSettings!.similarRulesSeedProductColumnLabel,
                Cell: ({ row }: { row: MRT_Row<ProductRule> }) => {
                    return (
                        <Typography
                            title={row.original.seed}
                            sx={{
                                fontSize: '14px',
                                color: productLookupResults[row.original.seed]?.isInactive ? theme.palette.error.main : undefined,
                            }}>
                            {productLookupResults[row.original.seed]?.name ?? row.original.seed}
                        </Typography>
                    );
                },
            },
            {
                accessorKey: 'boosted',
                header: translations.personalizationSettings!.similarRulesPinnedProductsColumnLabel,
                Cell: ({ row }: { row: MRT_Row<ProductRule> }) => {
                    return (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
                            {row.original.boosted.map((sku, index) => {
                                return (
                                    <>
                                        <Typography
                                            title={productLookupResults[sku]?.sku ?? sku}
                                            component="span"
                                            key={sku}
                                            sx={{
                                                fontSize: '14px',
                                                color: productLookupResults[sku]?.isInactive ? theme.palette.error.main : undefined,
                                                textWrap: 'nowrap'
                                            }}>
                                            {productLookupResults[sku]?.name ?? sku}
                                            {index < row.original.boosted.length - 1 && ', '}
                                        </Typography>
                                    </>
                                );
                            }
                            )}
                        </Box>
                    );
                },
            },
            {
                accessorKey: 'blocked',
                header: translations.personalizationSettings!.similarRulesBlockedProductsColumnLabel,
                Cell: ({ row }: { row: MRT_Row<ProductRule> }) => {
                    return (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
                            {row.original.blocked.map((sku, index) => {
                                return (
                                    <>
                                        <Typography
                                            title={productLookupResults[sku]?.sku ?? sku}
                                            component="span"
                                            key={sku}
                                            sx={{
                                                fontSize: '14px',
                                                color: productLookupResults[sku]?.isInactive ? theme.palette.error.main : undefined,
                                                textWrap: 'nowrap'
                                            }}>
                                            {productLookupResults[sku]?.name ?? sku}
                                            {index < row.original.blocked.length - 1 && ', '}
                                        </Typography>

                                    </>
                                );
                            }
                            )}
                        </Box>
                    );
                },
            }
        ];

        const preparePayloadAndCallUploadSettings = () => {
            if (!similarProductRules) return;
            {
                const clonedRules = [...similarProductRules.rules];
                let filteredRules = clonedRules.filter(rule => !productLookupResults[rule.seed]?.isInactive);
                filteredRules = filteredRules.map(rule => ({
                    ...rule,
                    blocked: rule.blocked.filter(id => !productLookupResults[id]?.isInactive),
                    boosted: rule.boosted.filter(id => !productLookupResults[id]?.isInactive)
                })).filter(rule => rule.boosted.length > 0 || rule.blocked.length > 0)
                    ;
                updateRules({
                    ...similarProductRules,
                    rules: filteredRules
                });
            }
        };

        return (
            <>
                <TabContent sx={{ m: 0 }}>
                    <TabPanel value={activeTab} index={index}>
                        <TitleContainer>
                            <Typography>
                                {translations.personalizationSettings!.similarRulesPurgeInactiveTitle}
                            </Typography>
                            <Box>
                                <ul>
                                    <li>{translations.personalizationSettings!.similarRulesPurgeInactiveSubtitle1}</li>
                                    <li>{translations.personalizationSettings!.similarRulesPurgeInactiveSubtitle2}</li>
                                    <li>{translations.personalizationSettings!.similarRulesPurgeInactiveSubtitle3}</li>
                                </ul>
                            </Box>
                            <DataTable
                                data={data}
                                enableColumnResizing={false}
                                enableGlobalFilter={false}
                                enableSorting={false}
                                columns={columns}
                                enablePagination={false}
                                tooltipTranslations={translations.application!.dataTable}
                            />
                        </TitleContainer>
                    </TabPanel>
                </TabContent>
                <ActionDialog
                    loading={isSaving}
                    openDialog={openConfirmationDialog}
                    handleClose={() => setOpenConfirmationDialog(false)}
                    handleAction={preparePayloadAndCallUploadSettings}
                    confirmationText={translations.personalizationSettings!.similarRulesPurgeRulesDialogConfirmationText}
                    title={translations.personalizationSettings!.similarRulesPurgeRulesDialogConfirmationTitle}
                    agreeText={translations.personalizationSettings!.similarRulesPurgeRulesDialogAgreeButtonText}
                    disagreeText={translations.personalizationSettings!.similarRulesPurgeRulesDialogDisagreeButtonText}
                />
            </>
        );
    };

export default PurgeRulesDialogInactiveTabContent;
