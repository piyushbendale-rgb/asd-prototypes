import theme from '@/components/theme';
import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { createOrUpdateCategoryRulesAction } from '@/store/personalization-settings-category-rules/action';
import { StyledIconButton } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/styles/CategoryRuleContent.style';

const PurgeRulesDialogButton = () => {
    const { categoryRules } = useAppSelector((state: RootState) => state.personalizationSettingsCategoryRulesState);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const [isSaving, setIsSaving] = useState(false);
    const [showPurgeRulesDialog, setShowPurgeRulesDialog] = useState(false);

    const handleDeleteAll = async () => {
        if (!categoryRules) return;
        setIsSaving(true);
        await appDispatch(createOrUpdateCategoryRulesAction({
            ...categoryRules,
            rules: []
        }));
        setIsSaving(false);
        setShowPurgeRulesDialog(false);
    };
    return (
        <>
            <Tooltip
                placement='top'
                title={translations.personalizationSettings!.deleteAllRuleLabel}
            >
                <span>
                    <StyledIconButton
                        disabled={(categoryRules?.rules.length ?? 0) === 0}
                        sx={{ background: theme.palette.red.light5 }}
                        onClick={() => setShowPurgeRulesDialog(true)}
                    >
                        <Icons.LocalFireDepartmentOutlined sx={{ color: (categoryRules?.rules.length ?? 0) === 0 ? theme.palette.athos.custom11 : theme.palette.error.main }} />
                    </StyledIconButton>
                </span>
            </Tooltip>
            <AlertDialog
                loading={isSaving}
                openDialog={showPurgeRulesDialog}
                handleClose={(() => setShowPurgeRulesDialog(false))}
                handleAction={handleDeleteAll}
                isAdmin={true}
                title={translations.personalizationSettings!.crossSellRulesDeleteAllCategoryRulesTitle}
                disagreeText={translations.personalizationSettings!.crossSellRulesDeleteAllCategoryRulesDisagreeText}
                agreeText={translations.personalizationSettings!.crossSellRulesDeleteAllCategoryRulesAgreeText}
                confirmationText={translations.personalizationSettings!.crossSellRulesDeleteAllCategoryRulesConfirmationText}
            />
        </>
    );
};

export default PurgeRulesDialogButton;
