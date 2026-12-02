import theme from '@/components/theme';
import React, { useState } from 'react';
import { useAppSelector, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import PurgeRulesDialogContent from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/PurgeRulesDialogContent';
import { Dialog, StyledIconButton } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/styles/PurgeRulesButton.style';

const PurgeRulesButton = () => {
    const { translations } = useTranslation();
    const [showPurgeRulesDialog, setShowPurgeRulesDialog] = useState<boolean>(false);
    const { crossSellProductRules } = useAppSelector((state) => state.personalizationSettingsCrossSellProductRulesState);
    return (
        <>
            <Tooltip
                placement='top'
                title={translations.personalizationSettings!.deleteAllRuleLabel}
            >
                <span>
                    <StyledIconButton
                        disabled={(crossSellProductRules?.rules.length ?? 0) === 0}
                        sx={{ background: theme.palette.red.light5 }}
                        onClick={() => setShowPurgeRulesDialog(true)}
                    >
                        <Icons.LocalFireDepartmentOutlined sx={{ color: (crossSellProductRules?.rules.length ?? 0) === 0 ? theme.palette.athos.custom11 : theme.palette.error.main }} />
                    </StyledIconButton>
                </span>
            </Tooltip>
            <Dialog
                open={showPurgeRulesDialog}
                onClose={() => setShowPurgeRulesDialog(false)}
                aria-hidden='false'
                title={translations.personalizationSettings!.crosssellProductRulesPurgeRulesDialogTitle}
            >
                <PurgeRulesDialogContent handleCancel={() => setShowPurgeRulesDialog(false)} />
            </Dialog>
        </>
    );
};

export default PurgeRulesButton;
