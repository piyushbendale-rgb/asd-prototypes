import React, { useState } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import FormHelperText from '@/components/ui/common/elements/form/FormHelperText';
import { BrandRule, BrandRules } from '@/models/PersonalizationSettingsBrandRules';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import SeedBrandSelector from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/SeedBrandSelector';
import { validationSchema } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/validation-schema';
import { createOrUpdateBrandRulesAction, getBrandRulesAction, setBoostedBrandsFormAction } from '@/store/personalization-settings-brand-rules/action';
import BoostedBrandSelector from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/BoostedBrandSelector';
import { HelperTextBox, SubTitle } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/styles/BoostedBrandRulesForm.style';

export type FormData = BrandRule;

const BoostedBrandRulesForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
    const { brandRules, boostedBrands: { formState, currentSelectedRule } } = useAppSelector((state: RootState) => state.personalizationSettingsBrandRulesState);
    const handleCloseForm = () => appDispatch(setBoostedBrandsFormAction({ type: 'CLOSE_FORM' }));

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            const baseBrandRules: BrandRules = brandRules ?? { version: 2, rules: [] };
            const clonedBrandRules = cloneDeep(baseBrandRules);

            if (currentSelectedRule && currentSelectedRule !== formData.seed) {
                // Seed changed - clear the old seed's boosted values now that they've moved to the new seed.
                // Must run regardless of whether the new seed already has a row (see ruleIndex below).
                const oldSeedIndex = clonedBrandRules.rules.findIndex(rule => rule.seed === currentSelectedRule);
                if (oldSeedIndex !== -1) {
                    const oldRule = clonedBrandRules.rules[oldSeedIndex];
                    if (oldRule.blocked.length === 0) {
                        clonedBrandRules.rules.splice(oldSeedIndex, 1);
                    } else {
                        clonedBrandRules.rules[oldSeedIndex] = {
                            ...clonedBrandRules.rules[oldSeedIndex],
                            boosted: []
                        };
                    }
                }
            }

            const ruleIndex = clonedBrandRules.rules.findIndex(rule => rule.seed === formData.seed);
            if (ruleIndex === -1) { // No boost or blocked rules exist for this seed
                clonedBrandRules.rules.push({
                    seed: formData.seed,
                    boosted: formData.boosted,
                    // This form never edits `blocked` - formData.blocked is stale initialValues from
                    // whatever seed was being edited before, not this (brand-new) seed. It has none yet.
                    blocked: []
                });
            } else {
                clonedBrandRules.rules[ruleIndex] = {
                    seed: formData.seed,
                    boosted: formData.boosted,
                    blocked: clonedBrandRules.rules[ruleIndex].blocked
                };
            }

            await appDispatch(createOrUpdateBrandRulesAction(clonedBrandRules, { boostedActiveId: formData.seed }));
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
            validationSchema={() => validationSchema(translations, brandRules?.rules ?? [], currentSelectedRule)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setBoostedBrandsFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setBoostedBrandsFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.personalizationSettings!.crossSellRulesDiscardRulesBrandChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.personalizationSettings!.crossSellRulesDiscardRulesBrandChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.personalizationSettings!.crossSellRulesDiscardRulesBrandChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.personalizationSettings!.crossSellRulesDiscardRulesBrandChangesDialogDisagreeButtonText}
        >
            {({ touched, errors }) => {
                return (
                    <>
                        <Box data-dialog="body">
                            <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                            {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                            <SubTitle>
                                {translations.personalizationSettings!.crossSellRulesBrandRulesFormSubTitle}
                            </SubTitle>
                            <Box>
                                <SeedBrandSelector />

                                <BoostedBrandSelector />

                                <HelperTextBox>
                                    {touched.seed && errors.seed && <FormHelperText className='Mui-error'>{errors.seed}</FormHelperText>}
                                    {touched.boosted && errors.boosted && <FormHelperText className='Mui-error'>{errors.boosted as string}</FormHelperText>}
                                </HelperTextBox>
                            </Box>
                        </Box>
                        <Box data-dialog="action">
                            <Button
                                disabled={isSaving}
                                variant="outlined"
                                onClick={() => appDispatch(setBoostedBrandsFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }))}
                                data-automationtestid='form-discardbutton'
                            >
                                {translations.personalizationSettings!.crossSellRulesBrandRulesFormCancelButtonLabel}
                            </Button>
                            <SubmitButton
                                isSaving={isSaving}
                                data-automationtestid='form-savebutton'
                            >
                                <Box>
                                    {formState.formType === 'create'
                                        ? translations.personalizationSettings!.crossSellRulesBrandRulesFormCreateRuleButtonLabel
                                        : translations.personalizationSettings!.crossSellRulesBrandRulesFormEditRuleButtonLabel}
                                </Box>
                            </SubmitButton>
                        </Box>
                    </>
                );
            }}
        </DialogForm>
    );
};

export default BoostedBrandRulesForm;
