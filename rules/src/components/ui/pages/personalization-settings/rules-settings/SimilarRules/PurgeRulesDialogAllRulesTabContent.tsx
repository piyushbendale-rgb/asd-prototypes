import React from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import ActionDialog from '@/components/ui/common/action-dialog/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { SimilarProductRules } from '@/models/PersonalizationSettingsSimilarProductRules';
import { TabContent, TitleContainer } from '@/components/ui/pages/personalization-settings/rules-settings/styles/PageContent.style';

const PurgeRulesDialogAllRulesTabContent: React.FC<
    {
        setOpenConfirmationDialog: (_val: boolean) => void,
        openConfirmationDialog: boolean,
        updateRules: (_similarProductRules: SimilarProductRules) => void;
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
        const { similarProductRules } = useAppSelector((state: RootState) => state.personalizationSettingsSimilarProductRulesState);
        const { translations } = useTranslation();

        const preparePayloadAndCallUploadSettings = () => {
            if (!similarProductRules) return;
            updateRules({ ...similarProductRules, rules: [] });
        };

        return (
            <>
                <TabContent sx={{ m: 0 }}>
                    <TabPanel value={activeTab} index={index}>
                        <TitleContainer>
                            <Typography>
                                {translations.personalizationSettings!.similarRulesPurgeAllTitle}
                            </Typography>
                            <Box>
                                <ul>
                                    <li>{translations.personalizationSettings!.similarRulesPurgeAllSubtitle1}</li>
                                    <li>{translations.personalizationSettings!.similarRulesPurgeAllSubtitle2}</li>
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
                    confirmationText={translations.personalizationSettings!.similarRulesPurgeAllRulesDialogConfirmationText}
                    title={translations.personalizationSettings!.similarRulesPurgeRulesDialogConfirmationTitle}
                    agreeText={translations.personalizationSettings!.similarRulesPurgeAllRulesDialogAgreeButtonText}
                    disagreeText={translations.personalizationSettings!.similarRulesPurgeAllRulesDialogDisagreeButtonText}
                />
            </>
        );
    };

export default PurgeRulesDialogAllRulesTabContent;
