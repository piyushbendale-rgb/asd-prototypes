import React, { useState } from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProductRule } from '@/models/PersonalizationSettings';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { CrossSellProductRules } from '@/models/PersonalizationSettingsCrossSellProductRules';
import { createOrUpdateCrossSellProductRulesAction } from '@/store/personalization-settings-cross-sell-product-rules/action';
import { TabContent, TabWithIcon } from '@/components/ui/pages/personalization-settings/rules-settings/styles/PageContent.style';
import PurgeRulesDialogInactiveTabContent from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/PurgeRulesDialogInactiveTabContent';
import PurgeRulesDialogExcludedTabContent from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/PurgeRulesDialogExcludedTabContent';
import PurgeRulesDialogAllRulesTabContent from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/PurgeRulesDialogAllRulesTabContent';

const EMPTY_RULES: ProductRule[] = [];

const PurgeRulesDialogContent: React.FC<
    {
        handleCancel: () => void
    }
> = (
    {
        handleCancel
    }
) => {
        const [activeTab, setActiveTab] = useState<number>(0);
        const [isSaving, setIsSaving] = useState<boolean>(false);
        const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
        const [openConfirmationDialog, setOpenConfirmationDialog] = useState<boolean>(false);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const ruleBuckets = useSyncExternalWindowStore('personalizationCrossSellRuleBuckets');

        const updateRules = (crossSellProductRules: CrossSellProductRules) => {
            try {
                appDispatch(createOrUpdateCrossSellProductRulesAction(crossSellProductRules));
            } catch (error) {
                const { errorStringSet } = error as ProcessedError;
                setDialogErrors(errorStringSet);
            } finally {
                setIsSaving(false);
                setOpenConfirmationDialog(false);
                if (activeTab === 2) {
                    handleCancel();
                }
            }
        };

        const deleteButtonLabels = [
            translations.personalizationSettings!.crosssellProductRulesPurgeInactiveButtonLabel,
            translations.personalizationSettings!.crosssellProductRulesPurgeExcludedButtonLabel,
            translations.personalizationSettings!.crosssellProductRulesPurgeAllButtonLabel
        ];

        const data = (activeTab === 0 ? ruleBuckets?.inactive : activeTab === 1 ? ruleBuckets?.excluded : ruleBuckets?.all) ?? EMPTY_RULES;

        return (
            <>
                <Box data-dialog="body">
                    {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                    <Box sx={{ m: '12px 24px 0 24px' }}>
                        <Tabs
                            value={activeTab}
                            onChange={(event: React.SyntheticEvent, newValue: number) => {
                                setActiveTab(newValue);
                            }}
                        >
                            <Tab value={0} label={translations.personalizationSettings!.crosssellProductRulesPurgeInactiveTabTitle} />
                            <Tab value={1} label={translations.personalizationSettings!.crosssellProductRulesPurgeExcludedTabTitle} />
                            <TabWithIcon
                                value={2}
                                label={translations.personalizationSettings!.crosssellProductRulesPurgeAllTabTitle}
                                icon={<Icons.LockOutlined />}
                                iconPosition='end'
                            />
                        </Tabs>
                    </Box>
                    <TabContent>
                        <PurgeRulesDialogInactiveTabContent
                            activeTab={activeTab}
                            isSaving={isSaving}
                            openConfirmationDialog={openConfirmationDialog && activeTab === 0}
                            setOpenConfirmationDialog={setOpenConfirmationDialog}
                            updateRules={updateRules}
                            index={0}
                            data={data}
                        />
                        <PurgeRulesDialogExcludedTabContent
                            activeTab={activeTab}
                            isSaving={isSaving}
                            openConfirmationDialog={openConfirmationDialog && activeTab === 1}
                            setOpenConfirmationDialog={setOpenConfirmationDialog}
                            updateRules={updateRules}
                            index={1}
                            data={data}
                        />
                        <PurgeRulesDialogAllRulesTabContent
                            activeTab={activeTab}
                            isSaving={isSaving}
                            openConfirmationDialog={openConfirmationDialog && activeTab === 2}
                            setOpenConfirmationDialog={setOpenConfirmationDialog}
                            updateRules={updateRules}
                            index={2}
                        />
                    </TabContent>
                </Box>

                <Box data-dialog="action">
                    <>
                        <Button
                            variant="outlined"
                            onClick={handleCancel}
                        >
                            <Typography>{translations.personalizationSettings!.crosssellProductRulesDiscardButtonLabel}</Typography>
                        </Button>
                        <Button
                            variant="contained"
                            onClick={() => setOpenConfirmationDialog(true)}
                            disabled={data.length === 0}
                        >
                            <Typography>{deleteButtonLabels[activeTab]}</Typography>
                        </Button>
                    </>
                </Box>
            </>
        );
    };

export default PurgeRulesDialogContent;
