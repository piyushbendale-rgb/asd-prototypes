import theme from '@/components/theme';
import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { createOrUpdateBrandRulesAction } from '@/store/personalization-settings-brand-rules/action';
import { StyledIconButton } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/styles/BoostedBrandRulesContent.style';

const PurgeRulesDialogButton = () => {
    const [isSaving, setIsSaving] = useState(false);
    const brandRules = useAppSelector((state: RootState) => state.personalizationSettingsBrandRulesState.brandRules);
    const { translations } = useTranslation();
    const [showPurgeRulesDialog, setShowPurgeRulesDialog] = useState(false);
    const appDispatch = useAppDispatch();

    const handleDeleteAll = async () => {
        if (!brandRules) return;
        setIsSaving(true);
        await appDispatch(createOrUpdateBrandRulesAction({
            ...brandRules,
            rules: [
                ...brandRules.rules
                    .map(rule => ({
                        ...rule,
                        boosted: []
                    }))
                    .filter(rule => rule.blocked.length > 0)
            ]
        }));
        setIsSaving(false);
        setShowPurgeRulesDialog(false);
    };
    const isDisabled = (brandRules?.rules.filter(rule => rule.boosted.length > 0).length ?? 0) === 0;

    return (
        <>
            <Tooltip
                placement='top'
                title={translations.personalizationSettings!.deleteAllRuleLabel}
            >
                <span>
                    <StyledIconButton
                        disabled={isDisabled}
                        sx={{ background: theme.palette.red.light5 }}
                        onClick={() => setShowPurgeRulesDialog(true)}
                    >
                        <Icons.LocalFireDepartmentOutlined sx={{ color: isDisabled ? theme.palette.athos.custom11 : theme.palette.error.main }} />
                    </StyledIconButton>
                </span>
            </Tooltip>
            <AlertDialog
                loading={isSaving}
                openDialog={showPurgeRulesDialog}
                handleClose={(() => setShowPurgeRulesDialog(false))}
                handleAction={handleDeleteAll}
                isAdmin={true}
                title={translations.personalizationSettings!.crossSellRulesDeleteAllBrandRulesTitle}
                disagreeText={translations.personalizationSettings!.crossSellRulesDeleteAllBrandRulesDisagreeText}
                agreeText={translations.personalizationSettings!.crossSellRulesDeleteAllBrandRulesAgreeText}
                confirmationText={translations.personalizationSettings!.crossSellRulesDeleteAllBrandRulesConfirmationText}
            />
        </>
    );
};

export default PurgeRulesDialogButton;
