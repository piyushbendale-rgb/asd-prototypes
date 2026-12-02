import React, { useState } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import FormHelperText from '@/components/ui/common/elements/form/FormHelperText';
import { BrandRule, BrandRules } from '@/models/PersonalizationSettingsBrandRules';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import SeedBrandSelector from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/SeedBrandSelector';
import { validationSchema } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/validation-schema';
import BlockedBrandSelector from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/BlockedBrandSelector';
import { createOrUpdateBrandRulesAction, getBrandRulesAction, setBlockedBrandsFormAction } from '@/store/personalization-settings-brand-rules/action';
import { HelperTextBox } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/styles/BlockedBrandsForm.style';

export type FormData = BrandRule;

const BlockedBrandsForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
    const brandRules = useAppSelector((state: RootState) => state.personalizationSettingsBrandRulesState.brandRules);
    const { formState, currentSelectedRule } = useAppSelector((state: RootState) => state.personalizationSettingsBrandRulesState.blockedBrands);
    const handleCloseForm = () => appDispatch(setBlockedBrandsFormAction({ type: 'CLOSE_FORM' }));

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            const baseBrandRules: BrandRules = brandRules ?? { version: 2, rules: [] };
            const clonedBrandRules = cloneDeep(baseBrandRules);

            if (currentSelectedRule && currentSelectedRule !== formData.seed) {
                // Seed changed - clear the old seed's blocked values now that they've moved to the new seed.
                // Must run regardless of whether the new seed already has a row (see ruleIndex below).
                const oldSeedIndex = clonedBrandRules.rules.findIndex(rule => rule.seed === currentSelectedRule);
                if (oldSeedIndex !== -1) {
                    const oldRule = clonedBrandRules.rules[oldSeedIndex];
                    if (oldRule.boosted.length === 0) {
                        clonedBrandRules.rules.splice(oldSeedIndex, 1);
                    } else {
                        clonedBrandRules.rules[oldSeedIndex] = {
                            ...clonedBrandRules.rules[oldSeedIndex],
                            blocked: []
                        };
                    }
                }
            }

            const ruleIndex = clonedBrandRules.rules.findIndex(rule => rule.seed === formData.seed);
            if (ruleIndex === -1) { // No boost or blocked rules exist for this seed
                clonedBrandRules.rules.push({
                    seed: formData.seed,
                    blocked: formData.blocked,
                    // This form never edits `boosted` - formData.boosted is stale initialValues from
                    // whatever seed was being edited before, not this (brand-new) seed. It has none yet.
                    boosted: []
                });
            } else {
                clonedBrandRules.rules[ruleIndex] = {
                    seed: formData.seed,
                    blocked: formData.blocked,
                    boosted: clonedBrandRules.rules[ruleIndex].boosted
                };
            }

            await appDispatch(createOrUpdateBrandRulesAction(clonedBrandRules, { blockedActiveId: formData.seed }));
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getBrandRulesAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };
    const selectedRule = brandRules?.rules.find(rule => rule.seed === currentSelectedRule);

    const initialValues: FormData = {
        seed: selectedRule?.seed ?? '',
        blocked: [...(selectedRule?.blocked ?? [])],
        boosted: [...(selectedRule?.boosted ?? [])]
    };

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations, brandRules?.rules ?? [], currentSelectedRule || '')}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setBlockedBrandsFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setBlockedBrandsFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.personalizationSettings!.discardGlobalBlockedBrandsChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.personalizationSettings!.discardGlobalBlockedBrandsChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.personalizationSettings!.discardGlobalBlockedBrandsChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.personalizationSettings!.discardGlobalBlockedBrandsChangesDialogDisagreeButtonText}
        >
            {({ touched, errors }) => {
                return (
                    <>
                        {/* Dialog Action */}
                        <Box data-dialog="body">
                            <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                            {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                            <Typography sx={{ fontSize: '14px', padding: '16px 32px' }}>
                                {translations.personalizationSettings!.globalRulesBlockedBrandsFormSubTitle}
                            </Typography>
                            <Box sx={{ padding: '0px 32px' }}>

                                <SeedBrandSelector />

                                <BlockedBrandSelector />

                                <HelperTextBox>
                                    {touched.seed && errors.seed && <FormHelperText className='Mui-error'>{errors.seed}</FormHelperText>}
                                    {touched.blocked && errors.blocked && <FormHelperText className='Mui-error'>{errors.blocked}</FormHelperText>}
                                </HelperTextBox>
                            </Box>
                        </Box>
                        {/* Dialog Action */}
                        <Box data-dialog="action">
                            <Button
                                disabled={isSaving}
                                variant="outlined"
                                onClick={() => appDispatch(setBlockedBrandsFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }))}
                                data-automationtestid='form-discardbutton'
                            >
                                {translations.personalizationSettings!.globalRulesBlockedBrandsFormCancelButtonLabel}
                            </Button>
                            <SubmitButton
                                isSaving={isSaving}
                                data-automationtestid='form-savebutton'
                            >
                                <Box>
                                    {formState.formType === 'create'
                                        ? translations.personalizationSettings!.globalRulesBlockedBrandsFormCreateRuleButtonLabel
                                        : translations.personalizationSettings!.globalRulesBlockedBrandsFormEditRuleButtonLabel}
                                </Box>
                            </SubmitButton>
                        </Box>
                    </>
                );
            }}
        </DialogForm>
    );
};

export default BlockedBrandsForm;
