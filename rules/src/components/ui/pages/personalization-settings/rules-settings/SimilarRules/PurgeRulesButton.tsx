import theme from '@/components/theme';
import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import PurgeRulesDialogContent from '@/components/ui/pages/personalization-settings/rules-settings/SimilarRules/PurgeRulesDialogContent';
import { Dialog, StyledIconButton } from '@/components/ui/pages/personalization-settings/rules-settings/SimilarRules/styles/PurgeRulesButton.style';

const PurgeRulesButton = () => {
    const { translations } = useTranslation();
    const { similarProductRules } = useAppSelector((state: RootState) => state.personalizationSettingsSimilarProductRulesState);
    const [showPurgeRulesDialog, setShowPurgeRulesDialog] = useState<boolean>(false);
    return (
        <>
            <Tooltip
                placement='top'
                title={translations.personalizationSettings!.deleteAllRuleLabel}
            >
                <span>
                    <StyledIconButton
                        sx={{ background: theme.palette.red.light5 }}
                        onClick={() => setShowPurgeRulesDialog(true)}
                        disabled={(similarProductRules?.rules.length ?? 0) === 0}
                    >
                        <Icons.LocalFireDepartmentOutlined sx={{ color: (similarProductRules?.rules.length ?? 0) === 0 ? theme.palette.athos.custom11 : theme.palette.error.main }} />
                    </StyledIconButton>
                </span>
            </Tooltip>
            <Dialog
                open={showPurgeRulesDialog}
                onClose={() => setShowPurgeRulesDialog(false)}
                aria-hidden='false'
                title={translations.personalizationSettings!.similarRulesPurgeRulesDialogTitle}
            >
                <PurgeRulesDialogContent handleCancel={() => setShowPurgeRulesDialog(false)} />
            </Dialog>
        </>
    );
};

export default PurgeRulesButton;
