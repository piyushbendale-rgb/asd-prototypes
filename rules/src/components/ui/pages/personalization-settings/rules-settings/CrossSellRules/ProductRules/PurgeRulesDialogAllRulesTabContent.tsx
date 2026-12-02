import React from 'react';
import { useAppSelector, useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import ActionDialog from '@/components/ui/common/action-dialog/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { CrossSellProductRules } from '@/models/PersonalizationSettingsCrossSellProductRules';
import { TabContent, TitleContainer } from '@/components/ui/pages/personalization-settings/rules-settings/styles/PageContent.style';

const PurgeRulesDialogAllRulesTabContent: React.FC<
    {
        setOpenConfirmationDialog: (_val: boolean) => void,
        openConfirmationDialog: boolean,
        updateRules: (_crossSellProductRules: CrossSellProductRules) => void;
        isSaving: boolean;
        activeTab: number;
        index: number;
    }
> = (
    {
        setOpenConfirmationDialog,
        openConfirmationDialog,
        updateRules,
        isSaving,
        activeTab,
        index
    }
) => {
        const { crossSellProductRules } = useAppSelector(state => state.personalizationSettingsCrossSellProductRulesState);
        const { translations } = useTranslation();

        const preparePayloadAndCallUploadSettings = () => {
            if (!crossSellProductRules) return;
            updateRules({ ...crossSellProductRules, rules: [] });
        };

        return (
            <>
                <TabContent sx={{ m: 0 }}>
                    <TabPanel value={activeTab} index={index}>
                        <TitleContainer>
                            <Typography>
                                {translations.personalizationSettings!.crosssellProductRulesPurgeAllTitle}
                            </Typography>
                            <Box>
                                <ul>
                                    <li>{translations.personalizationSettings!.crosssellProductRulesPurgeAllSubtitle1}</li>
                                    <li>{translations.personalizationSettings!.crosssellProductRulesPurgeAllSubtitle2}</li>
                                </ul>
                            </Box>
                        </TitleContainer>
                    </TabPanel>
                </TabContent>
                <ActionDialog
                    loading={isSaving}
                    openDialog={openConfirmationDialog}
                    handleClose={() => setOpenConfirmationDialog(false)}
                    handleAction={preparePayloadAndCallUploadSettings}
                    confirmationText={translations.personalizationSettings!.crosssellProductRulesPurgeAllRulesDialogConfirmationText}
                    title={translations.personalizationSettings!.crosssellProductRulesPurgeRulesDialogConfirmationTitle}
                    agreeText={translations.personalizationSettings!.crosssellProductRulesPurgeAllRulesDialogAgreeButtonText}
                    disagreeText={translations.personalizationSettings!.crosssellProductRulesPurgeAllRulesDialogDisagreeButtonText}
                />
            </>
        );
    };

export default PurgeRulesDialogAllRulesTabContent;
